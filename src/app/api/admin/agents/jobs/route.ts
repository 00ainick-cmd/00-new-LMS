import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-auth';

// GET /api/admin/agents/jobs - Get job queue with filtering
export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const agentId = searchParams.get('agentId');
    const limit = parseInt(searchParams.get('limit') || '50');

    const where: {
      status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
      agentId?: string;
    } = {};

    if (status) {
      where.status = status as typeof where.status;
    }
    if (agentId) {
      where.agentId = agentId;
    }

    const jobs = await prisma.agentJob.findMany({
      where,
      include: {
        agent: true,
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        },
        content: true
      },
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' }
      ],
      take: limit
    });

    // Get queue stats
    const stats = await prisma.agentJob.groupBy({
      by: ['status'],
      _count: true
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayCount = await prisma.agentJob.count({
      where: {
        createdAt: {
          gte: today
        }
      }
    });

    const queueStats = {
      pending: 0,
      processing: 0,
      completed: 0,
      failed: 0,
      totalToday: todayCount
    };

    stats.forEach(stat => {
      const key = stat.status.toLowerCase() as keyof typeof queueStats;
      if (key in queueStats && key !== 'totalToday') {
        queueStats[key] = stat._count;
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        jobs,
        stats: queueStats
      }
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}
