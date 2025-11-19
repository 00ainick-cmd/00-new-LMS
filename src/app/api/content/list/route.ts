import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const content = await prisma.trainingContent.findMany({
      select: {
        id: true,
        category: true,
        module: true,
        title: true,
        description: true,
        order: true,
        syncedAt: true,
        updatedAt: true,
      },
      orderBy: [{ category: 'asc' }, { order: 'asc' }],
    });

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error fetching content list:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}
