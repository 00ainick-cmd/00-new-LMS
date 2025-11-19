import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getFromCache, setInCache } from '@/lib/redis';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Try to get from cache first
    const cacheKey = `content:id:${id}`;
    const cached = await getFromCache(cacheKey);
    if (cached) {
      return NextResponse.json(cached);
    }

    // Fetch from database
    const content = await prisma.trainingContent.findUnique({
      where: { id },
    });

    if (!content) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }

    // Cache the result
    await setInCache(cacheKey, content, 3600);

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();

    // Update content (mainly for reordering)
    const content = await prisma.trainingContent.update({
      where: { id },
      data: {
        order: body.order !== undefined ? body.order : undefined,
      },
    });

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error updating content:', error);
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    );
  }
}
