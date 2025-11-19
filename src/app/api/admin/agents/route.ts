import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-auth';

// GET /api/admin/agents - Get all agents with stats
export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const agents = await prisma.agent.findMany({
      include: {
        _count: {
          select: {
            jobs: true,
            workflowSteps: true
          }
        }
      },
      orderBy: [
        { category: 'asc' },
        { name: 'asc' }
      ]
    });

    // Get job stats for each agent
    const agentsWithStats = await Promise.all(
      agents.map(async (agent) => {
        const jobStats = await prisma.agentJob.groupBy({
          by: ['status'],
          where: { agentId: agent.id },
          _count: true
        });

        const stats = {
          pending: 0,
          processing: 0,
          completed: 0,
          failed: 0
        };

        jobStats.forEach(stat => {
          const status = stat.status.toLowerCase() as keyof typeof stats;
          if (status in stats) {
            stats[status] = stat._count;
          }
        });

        return {
          ...agent,
          stats
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: agentsWithStats
    });
  } catch (error) {
    console.error('Error fetching agents:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch agents' },
      { status: 500 }
    );
  }
}

// POST /api/admin/agents - Create a new agent (for initial setup)
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { name, slug, description, category, icon, color, endpoint, parameters, outputs } = body;

    const agent = await prisma.agent.create({
      data: {
        name,
        slug,
        description,
        category,
        icon: icon || 'bot',
        color: color || '#3B82F6',
        endpoint,
        parameters: parameters || {},
        outputs: outputs || {}
      }
    });

    return NextResponse.json({
      success: true,
      data: agent
    });
  } catch (error) {
    console.error('Error creating agent:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create agent' },
      { status: 500 }
    );
  }
}
