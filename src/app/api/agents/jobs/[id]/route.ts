// Agent Job Detail API
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getScheduler } from '@/lib/agents/scheduler'

// GET /api/agents/jobs/[id] - Get job details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const job = await prisma.agentJob.findUnique({
      where: { id },
      include: {
        agentType: true,
        workflow: {
          include: {
            steps: {
              include: { agentType: true },
              orderBy: { orderIndex: 'asc' },
            },
          },
        },
        messages: {
          orderBy: { createdAt: 'asc' },
        },
        artifacts: {
          orderBy: { createdAt: 'desc' },
        },
        costRecords: true,
        childJobs: {
          include: { agentType: true },
        },
      },
    })

    if (!job) {
      return NextResponse.json(
        { success: false, error: 'Job not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: job,
    })
  } catch (error) {
    console.error('Error fetching job:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch job' },
      { status: 500 }
    )
  }
}

// PATCH /api/agents/jobs/[id] - Update job status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { status, progress, output, error } = body

    const scheduler = getScheduler()
    const update = await scheduler.updateJobStatus(id, status, progress, output, error)

    return NextResponse.json({
      success: true,
      data: update,
    })
  } catch (error) {
    console.error('Error updating job:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update job' },
      { status: 500 }
    )
  }
}

// DELETE /api/agents/jobs/[id] - Cancel job
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const scheduler = getScheduler()
    const job = await scheduler.cancelJob(id)

    return NextResponse.json({
      success: true,
      data: job,
    })
  } catch (error) {
    console.error('Error cancelling job:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to cancel job' },
      { status: 500 }
    )
  }
}
