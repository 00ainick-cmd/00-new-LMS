// Agent Workflows API
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getScheduler } from '@/lib/agents/scheduler'

// GET /api/agents/workflows - Get all workflows
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const active = searchParams.get('active')

    const workflows = await prisma.agentWorkflow.findMany({
      where: active !== null ? { isActive: active === 'true' } : undefined,
      include: {
        steps: {
          include: { agentType: true },
          orderBy: { orderIndex: 'asc' },
        },
        _count: {
          select: {
            jobs: true,
            executions: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    })

    return NextResponse.json({
      success: true,
      data: workflows,
    })
  } catch (error) {
    console.error('Error fetching workflows:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch workflows' },
      { status: 500 }
    )
  }
}

// POST /api/agents/workflows - Create a new workflow
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, schedule, trigger, config, steps } = body

    if (!name || !steps || steps.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Name and steps are required' },
        { status: 400 }
      )
    }

    // Create workflow with steps
    const workflow = await prisma.agentWorkflow.create({
      data: {
        name,
        description,
        schedule,
        trigger,
        config,
        steps: {
          create: steps.map((step: {
            agentTypeId: string
            name: string
            orderIndex: number
            config?: Record<string, unknown>
            conditions?: Record<string, unknown>
            timeout?: number
            retryPolicy?: Record<string, unknown>
          }) => ({
            agentTypeId: step.agentTypeId,
            name: step.name,
            orderIndex: step.orderIndex,
            config: step.config,
            conditions: step.conditions,
            timeout: step.timeout || 300,
            retryPolicy: step.retryPolicy,
          })),
        },
      },
      include: {
        steps: {
          include: { agentType: true },
          orderBy: { orderIndex: 'asc' },
        },
      },
    })

    return NextResponse.json({
      success: true,
      data: workflow,
    })
  } catch (error) {
    console.error('Error creating workflow:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create workflow' },
      { status: 500 }
    )
  }
}
