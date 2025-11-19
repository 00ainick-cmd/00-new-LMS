import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-auth';

// GET /api/admin/agents/workflows - Get all workflows
export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const { searchParams } = new URL(request.url);
    const templatesOnly = searchParams.get('templates') === 'true';

    const workflows = await prisma.agentWorkflow.findMany({
      where: templatesOnly ? { isTemplate: true } : undefined,
      include: {
        steps: {
          include: {
            agent: true
          },
          orderBy: {
            stepOrder: 'asc'
          }
        },
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        },
        _count: {
          select: {
            runs: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({
      success: true,
      data: workflows
    });
  } catch (error) {
    console.error('Error fetching workflows:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch workflows' },
      { status: 500 }
    );
  }
}

// POST /api/admin/agents/workflows - Create a new workflow
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { name, description, isTemplate, steps } = body;

    if (!name || !steps || steps.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Name and steps are required' },
        { status: 400 }
      );
    }

    const workflow = await prisma.agentWorkflow.create({
      data: {
        name,
        description,
        isTemplate: isTemplate || false,
        createdById: auth.user!.id,
        steps: {
          create: steps.map((step: { agentId: string; name: string; inputMapping?: object; configuration?: object }, index: number) => ({
            agentId: step.agentId,
            stepOrder: index,
            name: step.name,
            inputMapping: step.inputMapping || {},
            configuration: step.configuration || {}
          }))
        }
      },
      include: {
        steps: {
          include: {
            agent: true
          },
          orderBy: {
            stepOrder: 'asc'
          }
        },
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: workflow
    });
  } catch (error) {
    console.error('Error creating workflow:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create workflow' },
      { status: 500 }
    );
  }
}
