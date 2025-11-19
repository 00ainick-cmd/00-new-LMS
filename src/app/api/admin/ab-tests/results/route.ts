import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// POST - Record a test result
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      abTestId,
      variantId,
      userId,
      completed,
      score,
      timeSpent,
      engagementScore,
      metadata
    } = body

    if (!abTestId || !variantId || !userId) {
      return NextResponse.json(
        { success: false, error: 'abTestId, variantId, and userId are required' },
        { status: 400 }
      )
    }

    // Use upsert to update existing result or create new one
    const result = await prisma.aBTestResult.upsert({
      where: {
        abTestId_userId: { abTestId, userId }
      },
      update: {
        completed,
        score,
        timeSpent,
        engagementScore,
        metadata
      },
      create: {
        abTestId,
        variantId,
        userId,
        completed: completed || false,
        score,
        timeSpent,
        engagementScore,
        metadata
      }
    })

    // Update variant metrics
    const allResults = await prisma.aBTestResult.findMany({
      where: { variantId }
    })

    const completedResults = allResults.filter(r => r.completed)
    await prisma.contentVariant.update({
      where: { id: variantId },
      data: {
        impressions: allResults.length,
        completions: completedResults.length,
        avgScore: completedResults.length > 0
          ? completedResults.reduce((sum, r) => sum + (r.score || 0), 0) / completedResults.length
          : null,
        avgTimeSpent: completedResults.length > 0
          ? completedResults.reduce((sum, r) => sum + (r.timeSpent || 0), 0) / completedResults.length
          : null,
        engagementScore: completedResults.length > 0
          ? completedResults.reduce((sum, r) => sum + (r.engagementScore || 0), 0) / completedResults.length
          : null
      }
    })

    return NextResponse.json({
      success: true,
      data: result
    }, { status: 201 })
  } catch (error) {
    console.error('Error recording A/B test result:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to record A/B test result' },
      { status: 500 }
    )
  }
}

// GET - Get variant assignment for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const abTestId = searchParams.get('abTestId')
    const userId = searchParams.get('userId')

    if (!abTestId || !userId) {
      return NextResponse.json(
        { success: false, error: 'abTestId and userId are required' },
        { status: 400 }
      )
    }

    // Check if user already has an assignment
    const existingResult = await prisma.aBTestResult.findUnique({
      where: {
        abTestId_userId: { abTestId, userId }
      },
      include: {
        variant: true
      }
    })

    if (existingResult) {
      return NextResponse.json({
        success: true,
        data: {
          variantId: existingResult.variantId,
          variant: existingResult.variant
        }
      })
    }

    // Assign a variant randomly
    const test = await prisma.aBTest.findUnique({
      where: { id: abTestId },
      include: {
        variants: {
          where: { isActive: true }
        }
      }
    })

    if (!test || test.status !== 'RUNNING') {
      return NextResponse.json(
        { success: false, error: 'Test not found or not running' },
        { status: 404 }
      )
    }

    // Simple random assignment
    const randomIndex = Math.floor(Math.random() * test.variants.length)
    const assignedVariant = test.variants[randomIndex]

    // Create initial result record
    await prisma.aBTestResult.create({
      data: {
        abTestId,
        variantId: assignedVariant.id,
        userId,
        completed: false
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        variantId: assignedVariant.id,
        variant: assignedVariant
      }
    })
  } catch (error) {
    console.error('Error getting variant assignment:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to get variant assignment' },
      { status: 500 }
    )
  }
}
