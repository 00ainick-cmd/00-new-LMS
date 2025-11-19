import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      include: {
        company: true,
        _count: {
          select: {
            badges: true,
            progress: true,
            assessments: true,
          },
        },
      },
    })

    // Remove password hashes from response
    const safeUsers = users.map(({ passwordHash, ...user }) => user)

    return NextResponse.json({ success: true, data: safeUsers })
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch users" },
      { status: 500 }
    )
  }
}
