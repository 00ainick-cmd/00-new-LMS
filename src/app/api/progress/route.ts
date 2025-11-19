import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// For demo purposes, we'll use a hardcoded user ID
// In production, this should come from authentication
const DEMO_USER_ID = 'demo-user-001';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { contentId, scrollPosition, readingTime, completed } = body;

    // Upsert user progress
    const progress = await prisma.userProgress.upsert({
      where: {
        userId_contentId: {
          userId: DEMO_USER_ID,
          contentId,
        },
      },
      update: {
        scrollPosition: scrollPosition ?? undefined,
        readingTime: readingTime ?? undefined,
        completed: completed ?? undefined,
        completedAt: completed ? new Date() : undefined,
        lastAccessedAt: new Date(),
      },
      create: {
        userId: DEMO_USER_ID,
        contentId,
        scrollPosition: scrollPosition ?? 0,
        readingTime: readingTime ?? 0,
        completed: completed ?? false,
        completedAt: completed ? new Date() : undefined,
      },
    });

    return NextResponse.json(progress);
  } catch (error) {
    console.error('Error updating progress:', error);
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const contentId = searchParams.get('contentId');

    if (contentId) {
      // Get progress for specific content
      const progress = await prisma.userProgress.findUnique({
        where: {
          userId_contentId: {
            userId: DEMO_USER_ID,
            contentId,
          },
        },
      });

      return NextResponse.json(progress || { scrollPosition: 0, readingTime: 0, completed: false });
    }

    // Get all progress for user
    const allProgress = await prisma.userProgress.findMany({
      where: { userId: DEMO_USER_ID },
      include: { content: { select: { title: true, category: true, module: true } } },
    });

    return NextResponse.json(allProgress);
  } catch (error) {
    console.error('Error fetching progress:', error);
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    );
  }
}
