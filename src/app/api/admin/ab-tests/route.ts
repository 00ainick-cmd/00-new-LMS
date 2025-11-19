import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Fetch A/B tests with results
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const moduleId = searchParams.get('moduleId')
    const status = searchParams.get('status')
    const testId = searchParams.get('id')

    const where: any = {}
    if (moduleId) where.moduleId = moduleId
    if (status) where.status = status
    if (testId) where.id = testId

    const tests = await prisma.aBTest.findMany({
      where,
      include: {
        module: {
          include: {
            course: true
          }
        },
        variants: {
          include: {
            _count: {
              select: {
                results: true
              }
            }
          }
        },
        results: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Calculate statistics for each test
    const testsWithStats = tests.map(test => {
      const variantStats = test.variants.map(variant => {
        const variantResults = test.results.filter(r => r.variantId === variant.id)
        const completedResults = variantResults.filter(r => r.completed)

        return {
          ...variant,
          sampleSize: variantResults.length,
          completionRate: variantResults.length > 0
            ? (completedResults.length / variantResults.length) * 100
            : 0,
          avgScore: completedResults.length > 0
            ? completedResults.reduce((sum, r) => sum + (r.score || 0), 0) / completedResults.length
            : null,
          avgTimeSpent: completedResults.length > 0
            ? completedResults.reduce((sum, r) => sum + (r.timeSpent || 0), 0) / completedResults.length
            : null,
          avgEngagement: completedResults.length > 0
            ? completedResults.reduce((sum, r) => sum + (r.engagementScore || 0), 0) / completedResults.length
            : null
        }
      })

      return {
        ...test,
        variants: variantStats,
        totalSampleSize: test.results.length,
        isStatisticallySignificant: test.results.length >= test.minSampleSize
      }
    })

    return NextResponse.json({
      success: true,
      data: testsWithStats
    })
  } catch (error) {
    console.error('Error fetching A/B tests:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch A/B tests' },
      { status: 500 }
    )
  }
}

// POST - Create a new A/B test with variants
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      moduleId,
      name,
      description,
      hypothesis,
      testType,
      targetMetric,
      minSampleSize,
      confidenceLevel,
      autoAdopt,
      variants
    } = body

    if (!moduleId || !name || !testType || !targetMetric) {
      return NextResponse.json(
        { success: false, error: 'moduleId, name, testType, and targetMetric are required' },
        { status: 400 }
      )
    }

    if (!variants || variants.length < 2) {
      return NextResponse.json(
        { success: false, error: 'At least 2 variants are required' },
        { status: 400 }
      )
    }

    // Create test with variants
    const test = await prisma.aBTest.create({
      data: {
        moduleId,
        name,
        description,
        hypothesis,
        testType,
        targetMetric,
        minSampleSize: minSampleSize || 100,
        confidenceLevel: confidenceLevel || 0.95,
        autoAdopt: autoAdopt !== false,
        variants: {
          create: variants.map((variant: any, index: number) => ({
            name: variant.name,
            description: variant.description,
            variantType: variant.variantType || testType,
            content: variant.content,
            isControl: index === 0 // First variant is control
          }))
        }
      },
      include: {
        module: true,
        variants: true
      }
    })

    return NextResponse.json({
      success: true,
      data: test
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating A/B test:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create A/B test' },
      { status: 500 }
    )
  }
}

// PATCH - Update A/B test (start, pause, complete, etc.)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, action, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Test ID is required' },
        { status: 400 }
      )
    }

    let data: any = { ...updateData }

    // Handle special actions
    if (action === 'start') {
      data.status = 'RUNNING'
      data.startedAt = new Date()
    } else if (action === 'pause') {
      data.status = 'PAUSED'
    } else if (action === 'complete') {
      data.status = 'COMPLETED'
      data.endedAt = new Date()

      // Calculate winner
      const test = await prisma.aBTest.findUnique({
        where: { id },
        include: {
          variants: true,
          results: true
        }
      })

      if (test) {
        const variantMetrics = test.variants.map(variant => {
          const results = test.results.filter(r => r.variantId === variant.id && r.completed)
          let metric = 0

          switch (test.targetMetric) {
            case 'completion_rate':
              metric = results.length / (test.results.filter(r => r.variantId === variant.id).length || 1)
              break
            case 'score':
              metric = results.reduce((sum, r) => sum + (r.score || 0), 0) / (results.length || 1)
              break
            case 'time_to_complete':
              // Lower is better for time
              metric = results.length > 0
                ? -results.reduce((sum, r) => sum + (r.timeSpent || 0), 0) / results.length
                : 0
              break
            case 'engagement':
              metric = results.reduce((sum, r) => sum + (r.engagementScore || 0), 0) / (results.length || 1)
              break
          }

          return { variantId: variant.id, metric, sampleSize: results.length }
        })

        // Find winner (highest metric)
        const winner = variantMetrics.reduce((best, current) =>
          current.metric > best.metric ? current : best
        )

        data.winningVariant = winner.variantId
        data.resultsSummary = variantMetrics

        // Update winning variant
        await prisma.contentVariant.update({
          where: { id: winner.variantId },
          data: { isWinner: true }
        })

        // Auto-adopt if enabled
        if (test.autoAdopt && winner.variantId) {
          // Here you would apply the winning variant's content
          // This depends on how content is structured in your system
        }
      }
    }

    const test = await prisma.aBTest.update({
      where: { id },
      data,
      include: {
        module: true,
        variants: true,
        results: true
      }
    })

    return NextResponse.json({
      success: true,
      data: test
    })
  } catch (error) {
    console.error('Error updating A/B test:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update A/B test' },
      { status: 500 }
    )
  }
}

// DELETE - Archive an A/B test
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Test ID is required' },
        { status: 400 }
      )
    }

    await prisma.aBTest.update({
      where: { id },
      data: { status: 'ARCHIVED' }
    })

    return NextResponse.json({
      success: true,
      message: 'Test archived successfully'
    })
  } catch (error) {
    console.error('Error archiving A/B test:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to archive A/B test' },
      { status: 500 }
    )
  }
}
