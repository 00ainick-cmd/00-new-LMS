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

  const userId = (session.user as any).id;

  if (req.method === 'POST') {
    try {
      const { messageId, reason } = req.body;

      // Check if already flagged by this user
      const existing = await prisma.messageFlag.findFirst({
        where: {
          messageId,
          userId,
        },
      });

      if (existing) {
        return res.status(400).json({ message: 'Already flagged this message' });
      }

      const flag = await prisma.messageFlag.create({
        data: {
          messageId,
          userId,
          reason: reason || 'No reason provided',
        },
      });

      // Create audit log
      await prisma.auditLog.create({
        data: {
          action: 'flag_message',
          userId,
          targetId: messageId,
          targetType: 'message',
          details: reason,
        },
      });

      res.status(201).json(flag);
    } catch (error) {
      console.error('Error flagging message:', error);
      res.status(500).json({ message: 'Failed to flag message' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
