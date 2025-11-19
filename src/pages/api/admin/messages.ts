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

  const adminId = (session.user as any).id;

  if (req.method === 'DELETE') {
    try {
      const { messageIds } = req.body;

      if (!Array.isArray(messageIds) || messageIds.length === 0) {
        return res.status(400).json({ message: 'Invalid message IDs' });
      }

      // Soft delete messages
      await prisma.message.updateMany({
        where: {
          id: { in: messageIds },
        },
        data: {
          isDeleted: true,
        },
      });

      // Create audit log
      await prisma.auditLog.create({
        data: {
          action: 'bulk_delete_messages',
          userId: adminId,
          details: `Deleted ${messageIds.length} messages`,
        },
      });

      res.status(200).json({ message: 'Messages deleted', count: messageIds.length });
    } catch (error) {
      console.error('Error deleting messages:', error);
      res.status(500).json({ message: 'Failed to delete messages' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
