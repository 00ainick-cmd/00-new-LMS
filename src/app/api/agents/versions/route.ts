// Content Versions API
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getVersioningSystem } from '@/lib/agents/versioning'

// GET /api/agents/versions - Get content versions
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const contentType = searchParams.get('contentType')
    const contentId = searchParams.get('contentId')
    const status = searchParams.get('status')

    const where: Record<string, unknown> = {}
    if (contentType) where.contentType = contentType
    if (contentId) where.contentId = contentId
    if (status) where.status = status

    const versions = await prisma.contentVersion.findMany({
      where,
      include: {
        artifact: true,
      },
      orderBy: [
        { contentType: 'asc' },
        { contentId: 'asc' },
        { version: 'desc' },
      ],
    })

    return NextResponse.json({
      success: true,
      data: versions,
    })
  } catch (error) {
    console.error('Error fetching versions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch versions' },
      { status: 500 }
    )
  }
}

// POST /api/agents/versions - Create a new version
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { contentType, contentId, artifactId, comment } = body

    if (!contentType || !contentId) {
      return NextResponse.json(
        { success: false, error: 'contentType and contentId are required' },
        { status: 400 }
      )
    }

    const versioning = getVersioningSystem()
    const version = await versioning.createVersion(contentType, contentId, artifactId, comment)

    return NextResponse.json({
      success: true,
      data: version,
    })
  } catch (error) {
    console.error('Error creating version:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create version' },
      { status: 500 }
    )
  }
}
