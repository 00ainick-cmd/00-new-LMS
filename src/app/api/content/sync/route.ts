import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { fetchAllContent } from '@/lib/github';
import { invalidateCache, setInCache } from '@/lib/redis';

export async function POST() {
  let syncLogId: string | null = null;

  try {
    // Create sync log entry
    const syncLog = await prisma.syncLog.create({
      data: {
        status: 'in_progress',
        message: 'Starting content sync from GitHub',
      },
    });
    syncLogId = syncLog.id;

    // Fetch all content from GitHub
    const contents = await fetchAllContent();

    let filesAdded = 0;
    let filesUpdated = 0;
    let filesDeleted = 0;

    // Get existing content for comparison
    const existingContent = await prisma.trainingContent.findMany({
      select: { githubPath: true, sha: true },
    });
    const existingMap = new Map(
      existingContent.map(c => [c.githubPath, c.sha])
    );

    // Track which paths we've seen
    const seenPaths = new Set<string>();

    // Upsert content
    for (const content of contents) {
      seenPaths.add(content.githubPath);
      const existingSha = existingMap.get(content.githubPath);

      if (!existingSha) {
        // New content
        await prisma.trainingContent.create({
          data: {
            category: content.category,
            module: content.module,
            title: content.title,
            description: content.description,
            content: content.content,
            order: content.order,
            githubPath: content.githubPath,
            sha: content.sha,
            syncedAt: new Date(),
          },
        });
        filesAdded++;
      } else if (existingSha !== content.sha) {
        // Updated content
        await prisma.trainingContent.update({
          where: { githubPath: content.githubPath },
          data: {
            title: content.title,
            description: content.description,
            content: content.content,
            order: content.order,
            sha: content.sha,
            syncedAt: new Date(),
          },
        });
        filesUpdated++;
      }

      // Cache individual content
      await setInCache(
        `content:${content.category}:${content.module}`,
        content,
        3600
      );
    }

    // Delete content that no longer exists in GitHub
    for (const [path] of existingMap) {
      if (!seenPaths.has(path)) {
        await prisma.trainingContent.delete({
          where: { githubPath: path },
        });
        filesDeleted++;
      }
    }

    // Invalidate category caches
    await invalidateCache('content:categories:*');
    await invalidateCache('content:list:*');

    // Update sync log
    await prisma.syncLog.update({
      where: { id: syncLogId },
      data: {
        status: 'success',
        message: `Sync completed: ${filesAdded} added, ${filesUpdated} updated, ${filesDeleted} deleted`,
        filesAdded,
        filesUpdated,
        filesDeleted,
        completedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Content synced successfully',
      stats: {
        filesAdded,
        filesUpdated,
        filesDeleted,
        total: contents.length,
      },
    });
  } catch (error) {
    console.error('Sync error:', error);

    // Update sync log with error
    if (syncLogId) {
      await prisma.syncLog.update({
        where: { id: syncLogId },
        data: {
          status: 'error',
          message: error instanceof Error ? error.message : 'Unknown error',
          completedAt: new Date(),
        },
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Sync failed',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Get latest sync status
    const latestSync = await prisma.syncLog.findFirst({
      orderBy: { startedAt: 'desc' },
    });

    // Get content count
    const contentCount = await prisma.trainingContent.count();

    // Get categories
    const categories = await prisma.trainingContent.groupBy({
      by: ['category'],
      _count: { _all: true },
    });

    return NextResponse.json({
      lastSync: latestSync,
      contentCount,
      categories: categories.map(c => ({
        name: c.category,
        count: c._count._all,
      })),
    });
  } catch (error) {
    console.error('Error fetching sync status:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sync status' },
      { status: 500 }
    );
  }
}
