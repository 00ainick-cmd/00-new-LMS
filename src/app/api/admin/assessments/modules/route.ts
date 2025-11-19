import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { ModuleSelectionItem } from "@/types"

// GET - Fetch all modules with assessment metadata for selection
export async function GET() {
  try {
    const modules = await prisma.module.findMany({
      where: {
        isPublished: true,
      },
      include: {
        course: {
          select: {
            title: true,
          },
        },
        assessments: {
          select: {
            id: true,
          },
        },
        questionPools: {
          select: {
            id: true,
          },
        },
      },
      orderBy: [
        { course: { orderIndex: "asc" } },
        { orderIndex: "asc" },
      ],
    })

    const moduleSelectionItems: ModuleSelectionItem[] = modules.map((module) => ({
      id: module.id,
      title: module.title,
      courseTitle: module.course.title,
      hasObjectives: false, // Will be populated from assessment data
      hasVocabulary: false, // Will be populated from assessment data
      existingAssessments: module.assessments.length,
      existingQuestionPools: module.questionPools.length,
    }))

    return NextResponse.json({
      success: true,
      data: moduleSelectionItems,
    })
  } catch (error) {
    console.error("Error fetching modules:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch modules" },
      { status: 500 }
    )
  }
}
