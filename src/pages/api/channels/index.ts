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

  if (req.method === 'GET') {
    try {
      // Get channels user is a member of
      const memberChannels = await prisma.channelMember.findMany({
        where: { userId },
        include: {
          channel: true,
        },
      });

      // Get unread counts
      const channels = await Promise.all(
        memberChannels.map(async (membership) => {
          const unreadCount = await prisma.message.count({
            where: {
              channelId: membership.channelId,
              createdAt: { gt: membership.lastReadAt },
              isDeleted: false,
            },
          });

          return {
            ...membership.channel,
            unreadCount,
          };
        })
      );

      res.status(200).json(channels);
    } catch (error) {
      console.error('Error fetching channels:', error);
      res.status(500).json({ message: 'Failed to fetch channels' });
    }
  } else if (req.method === 'POST') {
    // Create new channel (admin/mod only)
    const role = (session.user as any).role;
    if (!['admin', 'moderator'].includes(role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    try {
      const { name, description, topic, isPrivate } = req.body;

      const channel = await prisma.channel.create({
        data: {
          name: name.toLowerCase().replace(/\s+/g, '-'),
          description,
          topic,
          isPrivate: isPrivate || false,
        },
      });

      // Add creator as member
      await prisma.channelMember.create({
        data: {
          userId,
          channelId: channel.id,
        },
      });

      res.status(201).json(channel);
    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(400).json({ message: 'Channel name already exists' });
      }
      console.error('Error creating channel:', error);
      res.status(500).json({ message: 'Failed to create channel' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
