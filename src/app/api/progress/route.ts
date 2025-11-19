import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "userId is required" },
        { status: 400 }
      )
    }

    const progress = await prisma.userProgress.findMany({
      where: {
        userId,
      },
      include: {
        module: {
          include: {
            course: true,
          },
        },
      },
      orderBy: {
        lastAccessed: "desc",
      },
    })

    return NextResponse.json({ success: true, data: progress })
  } catch (error) {
    console.error("Error fetching progress:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch progress" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, moduleId, completionPercentage, timeSpent } = body

    const progress = await prisma.userProgress.upsert({
      where: {
        userId_moduleId: {
          userId,
          moduleId,
        },
      },
      update: {
        completionPercentage,
        timeSpent: {
          increment: timeSpent || 0,
        },
        lastAccessed: new Date(),
      },
      create: {
        userId,
        moduleId,
        completionPercentage,
        timeSpent: timeSpent || 0,
      },
    })

    return NextResponse.json({ success: true, data: progress })
  } catch (error) {
    console.error("Error updating progress:", error)
    return NextResponse.json(
      { success: false, error: "Failed to update progress" },
      { status: 500 }
    )
  }
}
