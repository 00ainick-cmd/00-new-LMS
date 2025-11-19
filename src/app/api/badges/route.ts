import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (userId) {
      // Get user's badges
      const userBadges = await prisma.userBadge.findMany({
        where: {
          userId,
        },
        include: {
          badge: true,
        },
        orderBy: {
          earnedAt: "desc",
        },
      })

      return NextResponse.json({ success: true, data: userBadges })
    }

    // Get all badges
    const badges = await prisma.badge.findMany({
      include: {
        _count: {
          select: {
            userBadges: true,
          },
        },
      },
      orderBy: {
        pointValue: "desc",
      },
    })

    return NextResponse.json({ success: true, data: badges })
  } catch (error) {
    console.error("Error fetching badges:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch badges" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, badgeId } = body

    // Check if user already has this badge
    const existing = await prisma.userBadge.findUnique({
      where: {
        userId_badgeId: {
          userId,
          badgeId,
        },
      },
    })

    if (existing) {
      return NextResponse.json(
        { success: false, error: "User already has this badge" },
        { status: 400 }
      )
    }

    // Get badge info for points
    const badge = await prisma.badge.findUnique({
      where: { id: badgeId },
    })

    if (!badge) {
      return NextResponse.json(
        { success: false, error: "Badge not found" },
        { status: 404 }
      )
    }

    const userBadge = await prisma.userBadge.create({
      data: {
        userId,
        badgeId,
        pointsEarned: badge.pointValue,
      },
      include: {
        badge: true,
      },
    })

    return NextResponse.json({ success: true, data: userBadge }, { status: 201 })
  } catch (error) {
    console.error("Error awarding badge:", error)
    return NextResponse.json(
      { success: false, error: "Failed to award badge" },
      { status: 500 }
    )
  }
}
