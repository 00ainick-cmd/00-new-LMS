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
      const channels = await prisma.channel.findMany({
        include: {
          _count: {
            select: {
              messages: true,
              members: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json(channels);
    } catch (error) {
      console.error('Error fetching channels:', error);
      res.status(500).json({ message: 'Failed to fetch channels' });
    }
  } else if (req.method === 'POST') {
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

      // Add admin as member
      await prisma.channelMember.create({
        data: {
          userId: adminId,
          channelId: channel.id,
        },
      });

      // Create audit log
      await prisma.auditLog.create({
        data: {
          action: 'create_channel',
          userId: adminId,
          targetId: channel.id,
          targetType: 'channel',
          details: `Channel: ${name}`,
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
  } else if (req.method === 'PUT') {
    try {
      const { channelId, isArchived } = req.body;

      const channel = await prisma.channel.update({
        where: { id: channelId },
        data: { isArchived },
      });

      // Create audit log
      await prisma.auditLog.create({
        data: {
          action: isArchived ? 'archive_channel' : 'unarchive_channel',
          userId: adminId,
          targetId: channelId,
          targetType: 'channel',
        },
      });

      res.status(200).json(channel);
    } catch (error) {
      console.error('Error updating channel:', error);
      res.status(500).json({ message: 'Failed to update channel' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
