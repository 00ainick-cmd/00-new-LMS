import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch content reviews with filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')
    const triggerType = searchParams.get('triggerType')
    const moduleId = searchParams.get('moduleId')
    const assignedTo = searchParams.get('assignedTo')

    const where: any = {}
    if (status) where.status = status
    if (priority) where.priority = priority
    if (triggerType) where.triggerType = triggerType
    if (moduleId) where.moduleId = moduleId
    if (assignedTo) where.assignedTo = assignedTo

    const reviews = await prisma.contentReview.findMany({
      where,
      include: {
        module: {
          include: {
            course: true
          }
        },
        part145Reviews: {
          include: {
            reviewer: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true
              }
            }
          }
        },
        contentVariants: true,
        _count: {
          select: {
            part145Reviews: true,
            contentVariants: true
          }
        }
      },
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' }
      ]
    })

    // Calculate analytics
    const analytics = {
      total: reviews.length,
      byStatus: {
        pending: reviews.filter(r => r.status === 'PENDING').length,
        inReview: reviews.filter(r => r.status === 'IN_REVIEW').length,
        approved: reviews.filter(r => r.status === 'APPROVED').length,
        rejected: reviews.filter(r => r.status === 'REJECTED').length,
        needsRevision: reviews.filter(r => r.status === 'NEEDS_REVISION').length
      },
      byPriority: {
        critical: reviews.filter(r => r.priority === 'CRITICAL').length,
        high: reviews.filter(r => r.priority === 'HIGH').length,
        medium: reviews.filter(r => r.priority === 'MEDIUM').length,
        low: reviews.filter(r => r.priority === 'LOW').length
      }
    }

    return NextResponse.json({
      success: true,
      data: reviews,
      analytics
    })
  } catch (error) {
    console.error('Error fetching content reviews:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch content reviews' },
      { status: 500 }
    )
  }
}

// POST - Create a new content review
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      moduleId,
      triggerType,
      triggerReason,
      priority,
      assignedTo,
      submittedBy,
      dueDate,
      performanceData,
      aiSuggestions
    } = body

    if (!moduleId || !triggerType) {
      return NextResponse.json(
        { success: false, error: 'moduleId and triggerType are required' },
        { status: 400 }
      )
    }

    // Check if module exists
    const module = await prisma.module.findUnique({
      where: { id: moduleId }
    })

    if (!module) {
      return NextResponse.json(
        { success: false, error: 'Module not found' },
        { status: 404 }
      )
    }

    const review = await prisma.contentReview.create({
      data: {
        moduleId,
        triggerType,
        triggerReason,
        priority: priority || 'MEDIUM',
        assignedTo,
        submittedBy,
        dueDate: dueDate ? new Date(dueDate) : null,
        performanceData,
        aiSuggestions
      },
      include: {
        module: {
          include: {
            course: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: review
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating content review:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create content review' },
      { status: 500 }
    )
  }
}

// PATCH - Update a content review
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Review ID is required' },
        { status: 400 }
      )
    }

    // Handle date fields
    if (updateData.dueDate) {
      updateData.dueDate = new Date(updateData.dueDate)
    }
    if (updateData.completedAt) {
      updateData.completedAt = new Date(updateData.completedAt)
    }

    const review = await prisma.contentReview.update({
      where: { id },
      data: updateData,
      include: {
        module: {
          include: {
            course: true
          }
        },
        part145Reviews: true,
        contentVariants: true
      }
    })

    return NextResponse.json({
      success: true,
      data: review
    })
  } catch (error) {
    console.error('Error updating content review:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update content review' },
      { status: 500 }
    )
  }
}
