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

  if (req.method === 'GET') {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          username: true,
          displayName: true,
          email: true,
          role: true,
          status: true,
          isMuted: true,
          mutedUntil: true,
          isBanned: true,
          bannedUntil: true,
          banReason: true,
          createdAt: true,
          lastSeen: true,
          _count: {
            select: { messages: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Failed to fetch users' });
    }
  } else if (req.method === 'PUT') {
    try {
      const { userId, action, duration, reason } = req.body;

      let updateData: any = {};
      let logAction = '';

      switch (action) {
        case 'mute':
          updateData = {
            isMuted: true,
            mutedUntil: duration
              ? new Date(Date.now() + duration * 60 * 1000)
              : null,
          };
          logAction = 'mute_user';
          break;

        case 'unmute':
          updateData = {
            isMuted: false,
            mutedUntil: null,
          };
          logAction = 'unmute_user';
          break;

        case 'ban':
          updateData = {
            isBanned: true,
            bannedUntil: duration
              ? new Date(Date.now() + duration * 60 * 1000)
              : null,
            banReason: reason,
          };
          logAction = 'ban_user';
          break;

        case 'unban':
          updateData = {
            isBanned: false,
            bannedUntil: null,
            banReason: null,
          };
          logAction = 'unban_user';
          break;

        case 'promote':
          updateData = { role: 'moderator' };
          logAction = 'promote_user';
          break;

        case 'demote':
          updateData = { role: 'user' };
          logAction = 'demote_user';
          break;

        default:
          return res.status(400).json({ message: 'Invalid action' });
      }

      const user = await prisma.user.update({
        where: { id: userId },
        data: updateData,
      });

      // Create audit log
      await prisma.auditLog.create({
        data: {
          action: logAction,
          userId: adminId,
          targetId: userId,
          targetType: 'user',
          details: reason || `Duration: ${duration} minutes`,
        },
      });

      res.status(200).json(user);
    } catch (error) {
      console.error('Error updating user:', error);
      res.status(500).json({ message: 'Failed to update user' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
