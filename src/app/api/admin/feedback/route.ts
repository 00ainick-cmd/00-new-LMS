import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch student feedback with analytics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const moduleId = searchParams.get('moduleId')
    const userId = searchParams.get('userId')
    const feedbackType = searchParams.get('feedbackType')
    const processed = searchParams.get('processed')

    const where: any = {}
    if (moduleId) where.moduleId = moduleId
    if (userId) where.userId = userId
    if (feedbackType) where.feedbackType = feedbackType
    if (processed !== null) where.processed = processed === 'true'

    const feedback = await prisma.studentFeedback.findMany({
      where,
      include: {
        module: {
          include: {
            course: true
          }
        },
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Calculate analytics
    const analytics = {
      total: feedback.length,
      unprocessed: feedback.filter(f => !f.processed).length,
      byType: {
        difficulty: feedback.filter(f => f.feedbackType === 'DIFFICULTY').length,
        confusion: feedback.filter(f => f.feedbackType === 'CONFUSION').length,
        success: feedback.filter(f => f.feedbackType === 'SUCCESS').length,
        skip: feedback.filter(f => f.feedbackType === 'SKIP').length,
        general: feedback.filter(f => f.feedbackType === 'GENERAL').length
      },
      avgDifficulty: feedback
        .filter(f => f.difficultyRating)
        .reduce((sum, f) => sum + (f.difficultyRating || 0), 0) /
        (feedback.filter(f => f.difficultyRating).length || 1),
      recommendationRate: feedback.filter(f => f.wouldRecommend).length /
        (feedback.filter(f => f.wouldRecommend !== null).length || 1) * 100
    }

    return NextResponse.json({
      success: true,
      data: feedback,
      analytics
    })
  } catch (error) {
    console.error('Error fetching student feedback:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch student feedback' },
      { status: 500 }
    )
  }
}

// POST - Submit new student feedback
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      moduleId,
      userId,
      feedbackType,
      difficultyRating,
      confusionPoints,
      successStory,
      timeToComplete,
      expectedTime,
      skippedSections,
      comments,
      suggestions,
      wouldRecommend
    } = body

    if (!moduleId || !userId || !feedbackType) {
      return NextResponse.json(
        { success: false, error: 'moduleId, userId, and feedbackType are required' },
        { status: 400 }
      )
    }

    const feedback = await prisma.studentFeedback.create({
      data: {
        moduleId,
        userId,
        feedbackType,
        difficultyRating,
        confusionPoints,
        successStory,
        timeToComplete,
        expectedTime,
        skippedSections,
        comments,
        suggestions,
        wouldRecommend
      },
      include: {
        module: true,
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    })

    // Check if we need to trigger a review based on feedback patterns
    const recentFeedback = await prisma.studentFeedback.findMany({
      where: {
        moduleId,
        createdAt: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
        }
      }
    })

    // Auto-trigger review if too many confusion reports or low difficulty ratings
    const confusionCount = recentFeedback.filter(f => f.feedbackType === 'CONFUSION').length
    const avgDifficulty = recentFeedback
      .filter(f => f.difficultyRating)
      .reduce((sum, f) => sum + (f.difficultyRating || 0), 0) /
      (recentFeedback.filter(f => f.difficultyRating).length || 1)

    if (confusionCount >= 5 || avgDifficulty >= 4) {
      // Check if a review already exists
      const existingReview = await prisma.contentReview.findFirst({
        where: {
          moduleId,
          status: { in: ['PENDING', 'IN_REVIEW'] }
        }
      })

      if (!existingReview) {
        await prisma.contentReview.create({
          data: {
            moduleId,
            triggerType: 'STUDENT_FEEDBACK',
            triggerReason: confusionCount >= 5
              ? `High confusion rate: ${confusionCount} reports in 30 days`
              : `High difficulty rating: ${avgDifficulty.toFixed(1)}/5`,
            priority: confusionCount >= 10 || avgDifficulty >= 4.5 ? 'HIGH' : 'MEDIUM',
            performanceData: {
              confusionCount,
              avgDifficulty,
              feedbackCount: recentFeedback.length
            }
          }
        })
      }
    }

    return NextResponse.json({
      success: true,
      data: feedback
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating student feedback:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create student feedback' },
      { status: 500 }
    )
  }
}

// PATCH - Process/update feedback
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, processed, actionTaken, ...otherUpdates } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Feedback ID is required' },
        { status: 400 }
      )
    }

    const updateData: any = { ...otherUpdates }

    if (processed !== undefined) {
      updateData.processed = processed
      if (processed) {
        updateData.processedAt = new Date()
      }
    }

    if (actionTaken) {
      updateData.actionTaken = actionTaken
    }

    const feedback = await prisma.studentFeedback.update({
      where: { id },
      data: updateData,
      include: {
        module: true,
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: feedback
    })
  } catch (error) {
    console.error('Error updating student feedback:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update student feedback' },
      { status: 500 }
    )
  }
}
