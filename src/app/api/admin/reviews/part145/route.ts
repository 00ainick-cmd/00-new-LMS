import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch Part 145 reviews
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const contentReviewId = searchParams.get('contentReviewId')
    const reviewerId = searchParams.get('reviewerId')
    const certified = searchParams.get('certified')

    const where: any = {}
    if (contentReviewId) where.contentReviewId = contentReviewId
    if (reviewerId) where.reviewerId = reviewerId
    if (certified !== null) where.certified = certified === 'true'

    const reviews = await prisma.part145Review.findMany({
      where,
      include: {
        contentReview: {
          include: {
            module: {
              include: {
                course: true
              }
            }
          }
        },
        reviewer: {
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

    return NextResponse.json({
      success: true,
      data: reviews
    })
  } catch (error) {
    console.error('Error fetching Part 145 reviews:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch Part 145 reviews' },
      { status: 500 }
    )
  }
}

// POST - Create a new Part 145 review
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      contentReviewId,
      reviewerId,
      shopFloorRelevance,
      technicalAccuracy,
      practicalApplicability,
      safetyCompliance,
      toolAvailability,
      realWorldScenarios,
      findings,
      recommendations,
      requiredActions,
      comments
    } = body

    if (!contentReviewId || !reviewerId) {
      return NextResponse.json(
        { success: false, error: 'contentReviewId and reviewerId are required' },
        { status: 400 }
      )
    }

    // Calculate overall score (average of all criteria)
    const scores = [
      shopFloorRelevance || 0,
      technicalAccuracy || 0,
      practicalApplicability || 0,
      safetyCompliance || 0,
      toolAvailability || 0,
      realWorldScenarios || 0
    ]
    const overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)

    // Determine certification (all scores must be >= 4 for certification)
    const certified = scores.every(score => score >= 4)

    const review = await prisma.part145Review.create({
      data: {
        contentReviewId,
        reviewerId,
        shopFloorRelevance: shopFloorRelevance || 0,
        technicalAccuracy: technicalAccuracy || 0,
        practicalApplicability: practicalApplicability || 0,
        safetyCompliance: safetyCompliance || 0,
        toolAvailability: toolAvailability || 0,
        realWorldScenarios: realWorldScenarios || 0,
        overallScore,
        certified,
        certificationDate: certified ? new Date() : null,
        findings,
        recommendations,
        requiredActions,
        comments
      },
      include: {
        contentReview: {
          include: {
            module: true
          }
        },
        reviewer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    })

    // Update content review status based on certification
    if (certified) {
      await prisma.contentReview.update({
        where: { id: contentReviewId },
        data: {
          status: 'APPROVED',
          completedAt: new Date()
        }
      })
    } else if (requiredActions && requiredActions.length > 0) {
      await prisma.contentReview.update({
        where: { id: contentReviewId },
        data: { status: 'NEEDS_REVISION' }
      })
    }

    return NextResponse.json({
      success: true,
      data: review
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating Part 145 review:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create Part 145 review' },
      { status: 500 }
    )
  }
}

// PATCH - Update a Part 145 review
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

    // Recalculate overall score if any criteria changed
    if (
      updateData.shopFloorRelevance !== undefined ||
      updateData.technicalAccuracy !== undefined ||
      updateData.practicalApplicability !== undefined ||
      updateData.safetyCompliance !== undefined ||
      updateData.toolAvailability !== undefined ||
      updateData.realWorldScenarios !== undefined
    ) {
      const currentReview = await prisma.part145Review.findUnique({
        where: { id }
      })

      if (currentReview) {
        const scores = [
          updateData.shopFloorRelevance ?? currentReview.shopFloorRelevance,
          updateData.technicalAccuracy ?? currentReview.technicalAccuracy,
          updateData.practicalApplicability ?? currentReview.practicalApplicability,
          updateData.safetyCompliance ?? currentReview.safetyCompliance,
          updateData.toolAvailability ?? currentReview.toolAvailability,
          updateData.realWorldScenarios ?? currentReview.realWorldScenarios
        ]

        updateData.overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        updateData.certified = scores.every(score => score >= 4)

        if (updateData.certified && !currentReview.certified) {
          updateData.certificationDate = new Date()
        }
      }
    }

    const review = await prisma.part145Review.update({
      where: { id },
      data: updateData,
      include: {
        contentReview: true,
        reviewer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: review
    })
  } catch (error) {
    console.error('Error updating Part 145 review:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update Part 145 review' },
      { status: 500 }
    )
  }
}
