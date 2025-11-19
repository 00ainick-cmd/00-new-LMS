// Agent Jobs API
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getScheduler } from '@/lib/agents/scheduler'
import { AgentJobStatus, AgentPriority } from '@prisma/client'

// GET /api/agents/jobs - Get jobs with filtering
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status') as AgentJobStatus | null
    const priority = searchParams.get('priority') as AgentPriority | null
    const agentTypeId = searchParams.get('agentTypeId')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: Record<string, unknown> = {}
    if (status) where.status = status
    if (priority) where.priority = priority
    if (agentTypeId) where.agentTypeId = agentTypeId

    const [jobs, total] = await Promise.all([
      prisma.agentJob.findMany({
        where,
        include: {
          agentType: true,
          workflow: true,
          _count: {
            select: {
              messages: true,
              artifacts: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      prisma.agentJob.count({ where }),
    ])

    return NextResponse.json({
      success: true,
      data: jobs,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + jobs.length < total,
      },
    })
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch jobs' },
      { status: 500 }
    )
  }
}

// POST /api/agents/jobs - Create a new job
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { agentTypeId, workflowId, priority, input, scheduledFor, parentJobId, metadata } = body

    if (!agentTypeId) {
      return NextResponse.json(
        { success: false, error: 'agentTypeId is required' },
        { status: 400 }
      )
    }

    const scheduler = getScheduler()
    const job = await scheduler.createJob({
      agentTypeId,
      workflowId,
      priority,
      input: input || {},
      scheduledFor: scheduledFor ? new Date(scheduledFor) : undefined,
      parentJobId,
      metadata,
    })

    return NextResponse.json({
      success: true,
      data: job,
    })
  } catch (error) {
    console.error('Error creating job:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create job' },
      { status: 500 }
    )
  }
}
