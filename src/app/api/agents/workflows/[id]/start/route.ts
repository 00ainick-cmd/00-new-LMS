// Start Workflow API
import { NextRequest, NextResponse } from 'next/server'
import { getScheduler } from '@/lib/agents/scheduler'

// POST /api/agents/workflows/[id]/start - Start a workflow
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const scheduler = getScheduler()
    const executionId = await scheduler.startWorkflow(id)

    return NextResponse.json({
      success: true,
      data: { executionId },
    })
  } catch (error) {
    console.error('Error starting workflow:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to start workflow' },
      { status: 500 }
    )
  }
}
