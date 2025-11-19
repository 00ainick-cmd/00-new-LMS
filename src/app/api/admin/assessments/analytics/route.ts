import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { PerformanceAnalysis } from "@/types"
import { DifficultyLevel } from "@prisma/client"

// GET - Fetch student analytics and performance data
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const moduleId = searchParams.get("moduleId")
    const type = searchParams.get("type") || "overview"

    switch (type) {
      case "student": {
        if (!userId) {
          return NextResponse.json(
            { success: false, error: "User ID is required" },
            { status: 400 }
          )
        }

        const analytics = await prisma.studentAnalytics.findMany({
          where: { userId },
          include: {
            module: {
              select: {
                title: true,
                course: {
                  select: { title: true },
                },
              },
            },
          },
          orderBy: { lastAnalyzed: "desc" },
        })

        return NextResponse.json({
          success: true,
          data: analytics,
        })
      }

      case "module": {
        if (!moduleId) {
          return NextResponse.json(
            { success: false, error: "Module ID is required" },
            { status: 400 }
          )
        }

        const analytics = await prisma.studentAnalytics.findMany({
          where: { moduleId },
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
          orderBy: { overallScore: "desc" },
        })

        // Calculate module-level statistics
        const totalStudents = analytics.length
        const avgScore =
          totalStudents > 0
            ? analytics.reduce((sum, a) => sum + a.overallScore, 0) / totalStudents
            : 0

        const difficultyDistribution = analytics.reduce(
          (acc, a) => {
            acc[a.difficultyLevel]++
            return acc
          },
          { BEGINNER: 0, INTERMEDIATE: 0, ADVANCED: 0, EXPERT: 0 }
        )

        return NextResponse.json({
          success: true,
          data: {
            analytics,
            summary: {
              totalStudents,
              averageScore: Math.round(avgScore),
              difficultyDistribution,
            },
          },
        })
      }

      case "overview":
      default: {
        // Get overall system analytics
        const [
          totalAssessments,
          totalQuestionPools,
          totalQuestions,
          activeJobs,
          recentAnalytics,
        ] = await Promise.all([
          prisma.assessment.count(),
          prisma.questionPool.count(),
          prisma.questionBankItem.count(),
          prisma.generationJob.count({ where: { status: "processing" } }),
          prisma.studentAnalytics.findMany({
            take: 10,
            orderBy: { lastAnalyzed: "desc" },
            include: {
              user: {
                select: { firstName: true, lastName: true },
              },
              module: {
                select: { title: true },
              },
            },
          }),
        ])

        // Calculate average question performance
        const questionStats = await prisma.questionBankItem.aggregate({
          _avg: {
            correctCount: true,
            usageCount: true,
          },
        })

        const avgPerformance =
          questionStats._avg.usageCount && questionStats._avg.usageCount > 0
            ? ((questionStats._avg.correctCount || 0) / questionStats._avg.usageCount) * 100
            : 0

        return NextResponse.json({
          success: true,
          data: {
            totalAssessments,
            totalQuestionPools,
            totalQuestionsGenerated: totalQuestions,
            activeGenerationJobs: activeJobs,
            averageQuestionPerformance: Math.round(avgPerformance),
            recentAnalytics,
          },
        })
      }
    }
  } catch (error) {
    console.error("Error fetching analytics:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch analytics" },
      { status: 500 }
    )
  }
}

// POST - Analyze student performance and generate recommendations
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, moduleId, assessmentResults } = body

    if (!userId || !moduleId) {
      return NextResponse.json(
        { success: false, error: "User ID and Module ID are required" },
        { status: 400 }
      )
    }

    // Analyze performance
    const analysis = await analyzePerformance(userId, moduleId, assessmentResults)

    // Update or create student analytics
    await prisma.studentAnalytics.upsert({
      where: {
        userId_moduleId: { userId, moduleId },
      },
      update: {
        overallScore: analysis.overallScore,
        strengthAreas: analysis.strengths.map(s => s.objective),
        weaknessAreas: analysis.weaknesses.map(w => w.objective),
        recommendedTopics: analysis.suggestedTopics,
        difficultyLevel: analysis.difficultyRecommendation,
        questionsAttempted: { increment: assessmentResults?.length || 0 },
        questionsCorrect: {
          increment: assessmentResults?.filter((r: any) => r.correct).length || 0,
        },
        averageTimePerQ: analysis.timeAnalysis.averageTimePerQuestion,
        lastAnalyzed: new Date(),
      },
      create: {
        userId,
        moduleId,
        overallScore: analysis.overallScore,
        strengthAreas: analysis.strengths.map(s => s.objective),
        weaknessAreas: analysis.weaknesses.map(w => w.objective),
        recommendedTopics: analysis.suggestedTopics,
        difficultyLevel: analysis.difficultyRecommendation,
        questionsAttempted: assessmentResults?.length || 0,
        questionsCorrect: assessmentResults?.filter((r: any) => r.correct).length || 0,
        averageTimePerQ: analysis.timeAnalysis.averageTimePerQuestion,
      },
    })

    return NextResponse.json({
      success: true,
      data: analysis,
    })
  } catch (error) {
    console.error("Error analyzing performance:", error)
    return NextResponse.json(
      { success: false, error: "Failed to analyze performance" },
      { status: 500 }
    )
  }
}

// Performance Analysis Engine
async function analyzePerformance(
  userId: string,
  moduleId: string,
  results: any[]
): Promise<PerformanceAnalysis> {
  // Get existing analytics if available
  const existingAnalytics = await prisma.studentAnalytics.findUnique({
    where: { userId_moduleId: { userId, moduleId } },
  })

  // Get question performance history
  const performanceHistory = await prisma.questionPerformance.findMany({
    where: { userId },
    include: {
      question: {
        select: {
          objectives: true,
          difficulty: true,
        },
      },
    },
  })

  // Analyze results
  const totalQuestions = results?.length || 0
  const correctAnswers = results?.filter((r: any) => r.correct).length || 0
  const overallScore = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0

  // Identify strengths and weaknesses by objective
  const objectiveScores: Record<string, { correct: number; total: number }> = {}

  results?.forEach((result: any) => {
    const objective = result.objective || "general"
    if (!objectiveScores[objective]) {
      objectiveScores[objective] = { correct: 0, total: 0 }
    }
    objectiveScores[objective].total++
    if (result.correct) {
      objectiveScores[objective].correct++
    }
  })

  const strengths: { objective: string; score: number }[] = []
  const weaknesses: { objective: string; score: number; recommendedAction: string }[] = []

  Object.entries(objectiveScores).forEach(([objective, scores]) => {
    const score = Math.round((scores.correct / scores.total) * 100)
    if (score >= 70) {
      strengths.push({ objective, score })
    } else {
      weaknesses.push({
        objective,
        score,
        recommendedAction: getRecommendedAction(score),
      })
    }
  })

  // Sort strengths and weaknesses
  strengths.sort((a, b) => b.score - a.score)
  weaknesses.sort((a, b) => a.score - b.score)

  // Determine difficulty recommendation
  let difficultyRecommendation: DifficultyLevel
  if (overallScore >= 90) {
    difficultyRecommendation = DifficultyLevel.EXPERT
  } else if (overallScore >= 75) {
    difficultyRecommendation = DifficultyLevel.ADVANCED
  } else if (overallScore >= 50) {
    difficultyRecommendation = DifficultyLevel.INTERMEDIATE
  } else {
    difficultyRecommendation = DifficultyLevel.BEGINNER
  }

  // Generate suggested topics for remediation
  const suggestedTopics = weaknesses.slice(0, 3).map(w => w.objective)

  // Time analysis
  const times = results?.map((r: any) => r.timeSpent || 0) || []
  const avgTime = times.length > 0 ? Math.round(times.reduce((a: number, b: number) => a + b, 0) / times.length) : 0

  // Find fastest and slowest topics
  const topicTimes: Record<string, number[]> = {}
  results?.forEach((result: any) => {
    const topic = result.objective || "general"
    if (!topicTimes[topic]) {
      topicTimes[topic] = []
    }
    topicTimes[topic].push(result.timeSpent || 0)
  })

  let fastestTopic = "N/A"
  let slowestTopic = "N/A"
  let fastestTime = Infinity
  let slowestTime = 0

  Object.entries(topicTimes).forEach(([topic, times]) => {
    const avgTopicTime = times.reduce((a, b) => a + b, 0) / times.length
    if (avgTopicTime < fastestTime) {
      fastestTime = avgTopicTime
      fastestTopic = topic
    }
    if (avgTopicTime > slowestTime) {
      slowestTime = avgTopicTime
      slowestTopic = topic
    }
  })

  return {
    userId,
    moduleId,
    overallScore,
    strengths,
    weaknesses,
    difficultyRecommendation,
    suggestedTopics,
    timeAnalysis: {
      averageTimePerQuestion: avgTime,
      fastestTopic,
      slowestTopic,
    },
  }
}

function getRecommendedAction(score: number): string {
  if (score < 30) {
    return "Review fundamental concepts and complete basic practice exercises"
  } else if (score < 50) {
    return "Study the topic again and attempt guided practice problems"
  } else if (score < 70) {
    return "Review specific areas of confusion and practice similar questions"
  }
  return "Continue practice to reinforce understanding"
}
