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
      const filters = await prisma.wordFilter.findMany({
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json(filters);
    } catch (error) {
      console.error('Error fetching word filters:', error);
      res.status(500).json({ message: 'Failed to fetch word filters' });
    }
  } else if (req.method === 'POST') {
    try {
      const { word, action, replacement } = req.body;

      const filter = await prisma.wordFilter.create({
        data: {
          word: word.toLowerCase(),
          action,
          replacement,
        },
      });

      // Create audit log
      await prisma.auditLog.create({
        data: {
          action: 'create_word_filter',
          userId: adminId,
          targetId: filter.id,
          targetType: 'word_filter',
          details: `Word: ${word}, Action: ${action}`,
        },
      });

      res.status(201).json(filter);
    } catch (error: any) {
      if (error.code === 'P2002') {
        return res.status(400).json({ message: 'Word already exists' });
      }
      console.error('Error creating word filter:', error);
      res.status(500).json({ message: 'Failed to create word filter' });
    }
  } else if (req.method === 'PUT') {
    try {
      const { id, isActive } = req.body;

      const filter = await prisma.wordFilter.update({
        where: { id },
        data: { isActive },
      });

      res.status(200).json(filter);
    } catch (error) {
      console.error('Error updating word filter:', error);
      res.status(500).json({ message: 'Failed to update word filter' });
    }
  } else if (req.method === 'DELETE') {
    try {
      const { id } = req.body;

      await prisma.wordFilter.delete({
        where: { id },
      });

      res.status(200).json({ message: 'Word filter deleted' });
    } catch (error) {
      console.error('Error deleting word filter:', error);
      res.status(500).json({ message: 'Failed to delete word filter' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
