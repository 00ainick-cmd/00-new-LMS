// Approve Version API
import { NextRequest, NextResponse } from 'next/server'
import { getVersioningSystem } from '@/lib/agents/versioning'
import { ApprovalStatus } from '@prisma/client'

// POST /api/agents/versions/[id]/approve - Approve or reject a version
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { decision, reviewerId, comments } = body

    if (!decision || !reviewerId) {
      return NextResponse.json(
        { success: false, error: 'decision and reviewerId are required' },
        { status: 400 }
      )
    }

    const versioning = getVersioningSystem()
    const version = await versioning.processApproval({
      versionId: id,
      decision: decision as ApprovalStatus,
      reviewerId,
      comments,
      timestamp: new Date(),
    })

    // Auto-deploy if approved and configured
    if (decision === 'APPROVED') {
      await versioning.autoDeployIfReady(id)
    }

    return NextResponse.json({
      success: true,
      data: version,
    })
  } catch (error) {
    console.error('Error processing approval:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process approval' },
      { status: 500 }
    )
  }
}
