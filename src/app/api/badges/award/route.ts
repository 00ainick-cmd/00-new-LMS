import { NextRequest, NextResponse } from 'next/server'

// This would interact with the database in production
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, badgeId, badgeName } = body

    if (!userId || !badgeId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // In production, this would:
    // 1. Check if user already has the badge
    // 2. Create UserBadge record
    // 3. Update user's points
    // 4. Return the badge details

    const userBadge = {
      id: `ub-${Date.now()}`,
      userId,
      badgeId,
      earnedAt: new Date(),
      pointsEarned: 50, // Would come from badge.pointValue
    }

    return NextResponse.json({
      success: true,
      userBadge,
      message: `Congratulations! You earned the ${badgeName || 'new'} badge!`
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to award badge' },
      { status: 500 }
    )
  }
}
