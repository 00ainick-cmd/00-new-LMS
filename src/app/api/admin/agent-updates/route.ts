import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch agent update logs
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const moduleId = searchParams.get('moduleId')
    const updateType = searchParams.get('updateType')
    const accepted = searchParams.get('accepted')

    const where: any = {}
    if (moduleId) where.moduleId = moduleId
    if (updateType) where.updateType = updateType
    if (accepted !== null) where.accepted = accepted === 'true'

    const updates = await prisma.agentUpdateLog.findMany({
      where,
      include: {
        module: {
          include: {
            course: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({
      success: true,
      data: updates
    })
  } catch (error) {
    console.error('Error fetching agent updates:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch agent updates' },
      { status: 500 }
    )
  }
}

// POST - Create a new agent update
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      moduleId,
      contentReviewId,
      updateType,
      targetSection,
      originalContent,
      generatedContent,
      promptUsed,
      modelUsed
    } = body

    if (!moduleId || !updateType || !generatedContent) {
      return NextResponse.json(
        { success: false, error: 'moduleId, updateType, and generatedContent are required' },
        { status: 400 }
      )
    }

    const update = await prisma.agentUpdateLog.create({
      data: {
        moduleId,
        contentReviewId,
        updateType,
        targetSection,
        originalContent,
        generatedContent,
        promptUsed,
        modelUsed
      },
      include: {
        module: true
      }
    })

    return NextResponse.json({
      success: true,
      data: update
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating agent update:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create agent update' },
      { status: 500 }
    )
  }
}

// PATCH - Accept or reject an agent update
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, accepted, acceptedBy, feedback } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Update ID is required' },
        { status: 400 }
      )
    }

    const updateData: any = {}

    if (accepted !== undefined) {
      updateData.accepted = accepted
      if (accepted) {
        updateData.acceptedAt = new Date()
        updateData.acceptedBy = acceptedBy
      }
    }

    if (feedback) {
      updateData.feedback = feedback
    }

    const update = await prisma.agentUpdateLog.update({
      where: { id },
      data: updateData,
      include: {
        module: true
      }
    })

    return NextResponse.json({
      success: true,
      data: update
    })
  } catch (error) {
    console.error('Error updating agent update log:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update agent update log' },
      { status: 500 }
    )
  }
}
