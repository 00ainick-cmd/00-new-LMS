// Agent Metrics API
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getScheduler } from '@/lib/agents/scheduler'

// GET /api/agents/metrics - Get agent metrics and dashboard stats
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const period = searchParams.get('period') || 'day'
    const agentTypeId = searchParams.get('agentTypeId')

    const now = new Date()
    let startDate: Date

    switch (period) {
      case 'hour':
        startDate = new Date(now.getTime() - 60 * 60 * 1000)
        break
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case 'month':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        break
      default: // day
        startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000)
    }

    // Get overall stats
    const [
      totalJobs,
      activeJobs,
      queuedJobs,
      completedJobs,
      failedJobs,
      metrics,
      costRecords,
    ] = await Promise.all([
      prisma.agentJob.count(),
      prisma.agentJob.count({ where: { status: 'RUNNING' } }),
      prisma.agentJob.count({ where: { status: 'QUEUED' } }),
      prisma.agentJob.count({
        where: {
          status: 'COMPLETED',
          completedAt: { gte: startDate },
        },
      }),
      prisma.agentJob.count({
        where: {
          status: 'FAILED',
          completedAt: { gte: startDate },
        },
      }),
      prisma.agentMetric.findMany({
        where: {
          date: { gte: startDate },
          ...(agentTypeId && { agentTypeId }),
        },
        include: { agentType: true },
        orderBy: { date: 'desc' },
      }),
      prisma.agentCostRecord.aggregate({
        where: { createdAt: { gte: startDate } },
        _sum: { cost: true, inputTokens: true, outputTokens: true },
      }),
    ])

    // Calculate derived stats
    const totalProcessed = completedJobs + failedJobs
    const successRate = totalProcessed > 0 ? completedJobs / totalProcessed : 0

    // Get queue depth by priority
    const scheduler = getScheduler()
    const queueDepth = await scheduler.getQueueStats()

    // Aggregate metrics by agent type
    const agentStats = new Map<string, {
      totalJobs: number
      successCount: number
      avgDuration: number
      totalCost: number
    }>()

    for (const metric of metrics) {
      const existing = agentStats.get(metric.agentTypeId) || {
        totalJobs: 0,
        successCount: 0,
        avgDuration: 0,
        totalCost: 0,
      }
      existing.totalJobs += metric.totalJobs
      existing.successCount += metric.successCount
      existing.totalCost += metric.totalCost
      existing.avgDuration = (existing.avgDuration + metric.avgDuration) / 2
      agentStats.set(metric.agentTypeId, existing)
    }

    // Get recent jobs
    const recentJobs = await prisma.agentJob.findMany({
      where: { createdAt: { gte: startDate } },
      include: { agentType: true },
      orderBy: { createdAt: 'desc' },
      take: 20,
    })

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalJobs,
          activeJobs,
          queuedJobs,
          completedToday: completedJobs,
          failedToday: failedJobs,
          successRate,
          totalCost: costRecords._sum.cost || 0,
          totalTokens: (costRecords._sum.inputTokens || 0) + (costRecords._sum.outputTokens || 0),
        },
        queueDepth,
        agentStats: Array.from(agentStats.entries()).map(([agentTypeId, stats]) => ({
          agentTypeId,
          ...stats,
          successRate: stats.totalJobs > 0 ? stats.successCount / stats.totalJobs : 0,
        })),
        metrics,
        recentJobs,
      },
    })
  } catch (error) {
    console.error('Error fetching metrics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch metrics' },
      { status: 500 }
    )
  }
}
