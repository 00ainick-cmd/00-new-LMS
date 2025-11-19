import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { QuestionBankStats } from "@/types"
import { DifficultyLevel, QuestionStatus } from "@prisma/client"

// GET - Fetch question pools and statistics
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const moduleId = searchParams.get("moduleId")
    const poolId = searchParams.get("poolId")

    if (poolId) {
      // Get specific pool with questions
      const pool = await prisma.questionPool.findUnique({
        where: { id: poolId },
        include: {
          questions: {
            orderBy: { createdAt: "desc" },
          },
          module: {
            select: {
              title: true,
              course: {
                select: { title: true },
              },
            },
          },
        },
      })

      if (!pool) {
        return NextResponse.json(
          { success: false, error: "Question pool not found" },
          { status: 404 }
        )
      }

      // Calculate statistics
      const stats = calculatePoolStats(pool)

      return NextResponse.json({
        success: true,
        data: { pool, stats },
      })
    }

    // Get all pools for a module or all pools
    const where: any = {}
    if (moduleId) where.moduleId = moduleId

    const pools = await prisma.questionPool.findMany({
      where,
      include: {
        module: {
          select: {
            title: true,
            course: {
              select: { title: true },
            },
          },
        },
        _count: {
          select: { questions: true },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({
      success: true,
      data: pools,
    })
  } catch (error) {
    console.error("Error fetching question bank:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch question bank" },
      { status: 500 }
    )
  }
}

// POST - Create question pool or add questions to pool
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { action } = body

    switch (action) {
      case "create_pool": {
        const { moduleId, name, description } = body

        if (!moduleId || !name) {
          return NextResponse.json(
            { success: false, error: "Module ID and name are required" },
            { status: 400 }
          )
        }

        const pool = await prisma.questionPool.create({
          data: {
            moduleId,
            name,
            description,
          },
        })

        return NextResponse.json({
          success: true,
          data: pool,
        })
      }

      case "add_questions": {
        const { poolId, questions } = body

        if (!poolId || !questions || !Array.isArray(questions)) {
          return NextResponse.json(
            { success: false, error: "Pool ID and questions array are required" },
            { status: 400 }
          )
        }

        const createdQuestions = await prisma.questionBankItem.createMany({
          data: questions.map((q: any) => ({
            poolId,
            questionData: q.questionData,
            difficulty: q.difficulty || DifficultyLevel.INTERMEDIATE,
            objectives: q.objectives || [],
            tags: q.tags || [],
          })),
        })

        // Update pool question count
        await prisma.questionPool.update({
          where: { id: poolId },
          data: {
            totalQuestions: {
              increment: questions.length,
            },
          },
        })

        return NextResponse.json({
          success: true,
          data: { count: createdQuestions.count },
        })
      }

      case "retire_questions": {
        const { questionIds } = body

        if (!questionIds || !Array.isArray(questionIds)) {
          return NextResponse.json(
            { success: false, error: "Question IDs array is required" },
            { status: 400 }
          )
        }

        await prisma.questionBankItem.updateMany({
          where: { id: { in: questionIds } },
          data: {
            status: QuestionStatus.RETIRED,
            retiredAt: new Date(),
          },
        })

        return NextResponse.json({
          success: true,
          data: { retired: questionIds.length },
        })
      }

      case "update_performance": {
        const { questionId, correct, timeSpent } = body

        if (!questionId) {
          return NextResponse.json(
            { success: false, error: "Question ID is required" },
            { status: 400 }
          )
        }

        const question = await prisma.questionBankItem.findUnique({
          where: { id: questionId },
        })

        if (!question) {
          return NextResponse.json(
            { success: false, error: "Question not found" },
            { status: 404 }
          )
        }

        const newUsageCount = question.usageCount + 1
        const newCorrectCount = question.correctCount + (correct ? 1 : 0)
        const newIncorrectCount = question.incorrectCount + (correct ? 0 : 1)
        const currentAvgTime = question.averageTime || 0
        const newAvgTime = Math.round(
          (currentAvgTime * question.usageCount + timeSpent) / newUsageCount
        )

        await prisma.questionBankItem.update({
          where: { id: questionId },
          data: {
            usageCount: newUsageCount,
            correctCount: newCorrectCount,
            incorrectCount: newIncorrectCount,
            averageTime: newAvgTime,
            lastUsed: new Date(),
          },
        })

        // Check if question should be retired (>50 uses and <30% correct rate)
        const correctRate = newCorrectCount / newUsageCount
        if (newUsageCount > 50 && correctRate < 0.3) {
          await prisma.questionBankItem.update({
            where: { id: questionId },
            data: {
              status: QuestionStatus.PENDING_REVIEW,
            },
          })
        }

        return NextResponse.json({
          success: true,
          data: { updated: true },
        })
      }

      case "generate_monthly": {
        const { poolId, count } = body

        // This would typically call the AI generator to create new questions
        // For now, we'll return a placeholder response
        return NextResponse.json({
          success: true,
          data: {
            message: `Monthly generation scheduled for pool ${poolId}`,
            questionsToGenerate: count || 20,
          },
        })
      }

      default:
        return NextResponse.json(
          { success: false, error: "Invalid action" },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error("Error managing question bank:", error)
    return NextResponse.json(
      { success: false, error: "Failed to manage question bank" },
      { status: 500 }
    )
  }
}

// Helper function to calculate pool statistics
function calculatePoolStats(pool: any): QuestionBankStats {
  const questions = pool.questions || []

  const byDifficulty: Record<DifficultyLevel, number> = {
    BEGINNER: 0,
    INTERMEDIATE: 0,
    ADVANCED: 0,
    EXPERT: 0,
  }

  const byStatus: Record<QuestionStatus, number> = {
    ACTIVE: 0,
    RETIRED: 0,
    PENDING_REVIEW: 0,
  }

  let totalCorrect = 0
  let totalAttempts = 0
  let needsRetirement = 0
  let needsGeneration = 0

  questions.forEach((q: any) => {
    byDifficulty[q.difficulty as DifficultyLevel]++
    byStatus[q.status as QuestionStatus]++

    totalCorrect += q.correctCount
    totalAttempts += q.usageCount

    // Check for retirement (overused)
    if (q.usageCount > 100) {
      needsRetirement++
    }
  })

  // Check if we need more questions
  const targetQuestions = 100
  if (byStatus.ACTIVE < targetQuestions) {
    needsGeneration = targetQuestions - byStatus.ACTIVE
  }

  return {
    poolId: pool.id,
    totalQuestions: questions.length,
    byDifficulty,
    byStatus,
    averageCorrectRate: totalAttempts > 0 ? (totalCorrect / totalAttempts) * 100 : 0,
    questionsNeedingRetirement: needsRetirement,
    questionsNeedingGeneration: needsGeneration,
  }
}
