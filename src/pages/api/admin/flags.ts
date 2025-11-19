import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);

  if (!session?.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const role = (session.user as any).role;
  if (!['admin', 'moderator'].includes(role)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  if (req.method === 'GET') {
    try {
      const { status = 'pending' } = req.query;

      const flags = await prisma.messageFlag.findMany({
        where: {
          status: status as string,
        },
        include: {
          message: {
            include: {
              user: {
                select: {
                  id: true,
                  username: true,
                  displayName: true,
                },
              },
              channel: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
          user: {
            select: {
              id: true,
              username: true,
              displayName: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json(flags);
    } catch (error) {
      console.error('Error fetching flags:', error);
      res.status(500).json({ message: 'Failed to fetch flags' });
    }
  } else if (req.method === 'PUT') {
    try {
      const { flagId, status, notes } = req.body;
      const userId = (session.user as any).id;

      const flag = await prisma.messageFlag.update({
        where: { id: flagId },
        data: {
          status,
          notes,
          reviewedAt: new Date(),
        },
      });

      // Create audit log
      await prisma.auditLog.create({
        data: {
          action: 'review_flag',
          userId,
          targetId: flagId,
          targetType: 'flag',
          details: `Status: ${status}, Notes: ${notes}`,
        },
      });

      res.status(200).json(flag);
    } catch (error) {
      console.error('Error updating flag:', error);
      res.status(500).json({ message: 'Failed to update flag' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
