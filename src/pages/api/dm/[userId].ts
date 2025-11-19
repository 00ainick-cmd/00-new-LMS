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

  const { userId: otherUserId } = req.query;
  const currentUserId = (session.user as any).id;

  if (req.method === 'GET') {
    try {
      const messages = await prisma.directMessage.findMany({
        where: {
          OR: [
            {
              senderId: currentUserId,
              receiverId: otherUserId as string,
            },
            {
              senderId: otherUserId as string,
              receiverId: currentUserId,
            },
          ],
          isDeleted: false,
        },
        include: {
          sender: {
            select: {
              id: true,
              username: true,
              displayName: true,
              avatar: true,
            },
          },
        },
        orderBy: { createdAt: 'asc' },
        take: 100,
      });

      res.status(200).json(messages);
    } catch (error) {
      console.error('Error fetching DMs:', error);
      res.status(500).json({ message: 'Failed to fetch messages' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
