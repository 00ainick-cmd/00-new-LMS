// Deploy Version API
import { NextRequest, NextResponse } from 'next/server'
import { getVersioningSystem } from '@/lib/agents/versioning'

// POST /api/agents/versions/[id]/deploy - Deploy a version
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const versioning = getVersioningSystem()
    const version = await versioning.deploy(id)

    return NextResponse.json({
      success: true,
      data: version,
    })
  } catch (error) {
    console.error('Error deploying version:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to deploy version' },
      { status: 500 }
    )
  }
}
