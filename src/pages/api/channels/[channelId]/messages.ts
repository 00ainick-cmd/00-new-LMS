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

  const { channelId } = req.query;
  const userId = (session.user as any).id;

  if (req.method === 'GET') {
    try {
      const { cursor, limit = '50', parentId } = req.query;

      // Build query
      const where: any = {
        channelId: channelId as string,
        isDeleted: false,
      };

      if (parentId) {
        where.parentId = parentId as string;
      } else {
        where.parentId = null;
      }

      const messages = await prisma.message.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar: true,
            },
          },
          reactions: {
            include: {
              user: {
                select: { id: true },
              },
            },
          },
          attachments: true,
          _count: {
            select: { replies: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: parseInt(limit as string),
        ...(cursor && {
          cursor: { id: cursor as string },
          skip: 1,
        }),
      });

      // Group reactions
      const formattedMessages = messages.map((msg) => {
        const reactionMap = new Map<
          string,
          { emoji: string; count: number; users: string[] }
        >();

        msg.reactions.forEach((reaction) => {
          const existing = reactionMap.get(reaction.emoji);
          if (existing) {
            existing.count++;
            existing.users.push(reaction.user.id);
          } else {
            reactionMap.set(reaction.emoji, {
              emoji: reaction.emoji,
              count: 1,
              users: [reaction.user.id],
            });
          }
        });

        return {
          ...msg,
          reactions: Array.from(reactionMap.values()),
          replyCount: msg._count.replies,
        };
      });

      // Update last read
      await prisma.channelMember.updateMany({
        where: {
          userId,
          channelId: channelId as string,
        },
        data: {
          lastReadAt: new Date(),
        },
      });

      res.status(200).json(formattedMessages.reverse());
    } catch (error) {
      console.error('Error fetching messages:', error);
      res.status(500).json({ message: 'Failed to fetch messages' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
