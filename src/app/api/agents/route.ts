// Agent Orchestra API - Main endpoint
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getScheduler } from '@/lib/agents/scheduler'

// GET /api/agents - Get all agent types and stats
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const includeStats = searchParams.get('stats') === 'true'

    const agentTypes = await prisma.agentType.findMany({
      where: { isActive: true },
      include: includeStats ? {
        _count: {
          select: { jobs: true },
        },
        metrics: {
          orderBy: { date: 'desc' },
          take: 1,
        },
      } : undefined,
      orderBy: { name: 'asc' },
    })

    return NextResponse.json({
      success: true,
      data: agentTypes,
    })
  } catch (error) {
    console.error('Error fetching agents:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch agents' },
      { status: 500 }
    )
  }
}

// POST /api/agents - Create a new agent type
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, category, capabilities, defaultConfig, costPerRun, avgDuration } = body

    if (!name || !category) {
      return NextResponse.json(
        { success: false, error: 'Name and category are required' },
        { status: 400 }
      )
    }

    const agentType = await prisma.agentType.create({
      data: {
        name,
        description,
        category,
        capabilities: capabilities || [],
        defaultConfig: defaultConfig || {},
        costPerRun: costPerRun || 0,
        avgDuration: avgDuration || 60,
      },
    })

    return NextResponse.json({
      success: true,
      data: agentType,
    })
  } catch (error) {
    console.error('Error creating agent:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create agent' },
      { status: 500 }
    )
  }
}
