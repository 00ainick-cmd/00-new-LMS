import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import {
  GenerationConfig,
  GenerationResult,
  AssessmentQuestion,
  LearningObjective,
  VocabularyTerm,
  JeopardyBoard,
  ArcadeChallenge,
  GameStyleRecommendation,
} from "@/types"
import { AssessmentFormat, GameStyle, DifficultyLevel } from "@prisma/client"

// Aligned Quiz Generator Agent
class AlignedQuizGenerator {
  private config: GenerationConfig

  constructor(config: GenerationConfig) {
    this.config = config
  }

  // Main generation method
  async generate(): Promise<GenerationResult> {
    const questions = await this.generateQuestions()

    let jeopardyBoard: JeopardyBoard | undefined
    let arcadeChallenges: ArcadeChallenge[] | undefined

    if (this.config.format === AssessmentFormat.JEOPARDY_GAME) {
      jeopardyBoard = this.createJeopardyBoard(questions)
    }

    if (this.config.format === AssessmentFormat.ARCADE_CHALLENGE) {
      arcadeChallenges = this.createArcadeChallenges(questions)
    }

    return {
      assessment: {
        title: this.generateTitle(),
        description: this.generateDescription(),
        questions,
        format: this.config.format,
        gameStyle: this.config.gameStyle,
        jeopardyBoard,
        arcadeChallenges,
      },
      metadata: {
        questionsGenerated: questions.length,
        objectivesCovered: this.config.objectives?.map(o => o.id) || [],
        vocabularyUsed: this.config.vocabulary?.map(v => v.term) || [],
        estimatedDuration: this.calculateDuration(questions),
      },
    }
  }

  private generateTitle(): string {
    const formatNames: Record<AssessmentFormat, string> = {
      TRADITIONAL_QUIZ: "Knowledge Check",
      JEOPARDY_GAME: "Jeopardy Challenge",
      ARCADE_CHALLENGE: "Arcade Challenge",
      SCENARIO_PROBLEM: "Scenario Analysis",
      TIMED_TROUBLESHOOT: "Troubleshooting Challenge",
    }
    return `${formatNames[this.config.format]} - ${this.config.difficulty}`
  }

  private generateDescription(): string {
    return `AI-generated ${this.config.format.toLowerCase().replace(/_/g, " ")} with ${this.config.questionCount} questions at ${this.config.difficulty.toLowerCase()} difficulty.`
  }

  private async generateQuestions(): Promise<AssessmentQuestion[]> {
    const questions: AssessmentQuestion[] = []
    const objectives = this.config.objectives || []
    const vocabulary = this.config.vocabulary || []
    const types = this.config.questionTypes

    for (let i = 0; i < this.config.questionCount; i++) {
      const questionType = types[i % types.length]
      const objective = objectives[i % Math.max(objectives.length, 1)]
      const vocab = vocabulary[i % Math.max(vocabulary.length, 1)]

      const question = this.createQuestion(questionType, objective, vocab, i)
      questions.push(question)
    }

    return questions
  }

  private createQuestion(
    type: string,
    objective?: LearningObjective,
    vocab?: VocabularyTerm,
    index: number = 0
  ): AssessmentQuestion {
    const id = `q_${Date.now()}_${index}`
    const points = this.getPointsForDifficulty()

    switch (type) {
      case "multiple_choice":
        return {
          id,
          type: "multiple_choice",
          question: this.generateMCQuestion(objective, vocab),
          options: this.generateOptions(vocab),
          correctAnswer: "A",
          points,
        }

      case "true_false":
        return {
          id,
          type: "true_false",
          question: this.generateTFQuestion(objective, vocab),
          correctAnswer: Math.random() > 0.5,
          points,
        }

      case "short_answer":
        return {
          id,
          type: "short_answer",
          question: this.generateShortAnswerQuestion(objective, vocab),
          correctAnswer: vocab?.term || "correct answer",
          keywords: vocab ? [vocab.term] : [],
          points,
        }

      case "scenario":
        return {
          id,
          type: "scenario",
          question: "Analyze the following scenario:",
          scenario: this.generateScenario(objective),
          options: this.generateOptions(vocab),
          correctAnswer: "A",
          explanation: "This demonstrates the correct application of the concept.",
          points: points * 2,
        }

      case "troubleshooting":
        return {
          id,
          type: "troubleshooting",
          question: "Identify the root cause:",
          scenario: this.generateTroubleshootingScenario(),
          symptoms: ["Symptom 1", "Symptom 2", "Symptom 3"],
          options: ["Root Cause A", "Root Cause B", "Root Cause C", "Root Cause D"],
          correctAnswer: "Root Cause A",
          steps: ["Step 1: Identify", "Step 2: Analyze", "Step 3: Resolve"],
          points: points * 2,
          timeBonus: 10,
        }

      case "jeopardy":
        return {
          id,
          type: "jeopardy",
          question: vocab?.definition || "This is the answer displayed to players",
          category: objective?.description || "General Knowledge",
          answer: vocab?.definition || "The answer is displayed here",
          correctQuestion: `What is ${vocab?.term || "the correct term"}?`,
          points,
        }

      case "arcade":
        return {
          id,
          type: "arcade",
          question: this.generateMCQuestion(objective, vocab),
          challenge: `Quick Challenge ${index + 1}`,
          options: this.generateOptions(vocab),
          correctAnswer: "A",
          gameStyle: this.config.gameStyle,
          timeLimit: this.getTimeLimitForDifficulty(),
          points,
        }

      default:
        return {
          id,
          type: "multiple_choice",
          question: this.generateMCQuestion(objective, vocab),
          options: this.generateOptions(vocab),
          correctAnswer: "A",
          points,
        }
    }
  }

  private generateMCQuestion(objective?: LearningObjective, vocab?: VocabularyTerm): string {
    if (vocab) {
      return `Which of the following best describes "${vocab.term}"?`
    }
    if (objective) {
      return `Based on the learning objective "${objective.description}", which answer is correct?`
    }
    return "Select the correct answer from the options below:"
  }

  private generateTFQuestion(objective?: LearningObjective, vocab?: VocabularyTerm): string {
    if (vocab) {
      return `True or False: ${vocab.definition}`
    }
    if (objective) {
      return `True or False: The following statement relates to "${objective.description}"`
    }
    return "True or False: This statement is correct."
  }

  private generateShortAnswerQuestion(objective?: LearningObjective, vocab?: VocabularyTerm): string {
    if (vocab) {
      return `Define the term: ${vocab.term}`
    }
    if (objective) {
      return `Briefly explain how to achieve: ${objective.description}`
    }
    return "Provide a brief answer to the following:"
  }

  private generateScenario(objective?: LearningObjective): string {
    if (objective) {
      return `You are working on a task that requires you to ${objective.description.toLowerCase()}. Consider the following situation and determine the best course of action.`
    }
    return "You encounter a situation that requires careful analysis. Review the details and select the best response."
  }

  private generateTroubleshootingScenario(): string {
    return "A system is experiencing unexpected behavior. Users report intermittent issues that seem to follow a pattern. Your task is to identify the root cause and propose a solution."
  }

  private generateOptions(vocab?: VocabularyTerm): string[] {
    if (vocab) {
      return [
        vocab.definition,
        `Not ${vocab.term}`,
        "An unrelated concept",
        "None of the above",
      ]
    }
    return ["Option A", "Option B", "Option C", "Option D"]
  }

  private getPointsForDifficulty(): number {
    const pointMap: Record<DifficultyLevel, number> = {
      BEGINNER: 5,
      INTERMEDIATE: 10,
      ADVANCED: 15,
      EXPERT: 20,
    }
    return pointMap[this.config.difficulty]
  }

  private getTimeLimitForDifficulty(): number {
    const timeMap: Record<DifficultyLevel, number> = {
      BEGINNER: 30,
      INTERMEDIATE: 20,
      ADVANCED: 15,
      EXPERT: 10,
    }
    return timeMap[this.config.difficulty]
  }

  private createJeopardyBoard(questions: AssessmentQuestion[]): JeopardyBoard {
    const jeopardyQuestions = questions.filter(q => q.type === "jeopardy") as any[]
    const categories = new Map<string, any[]>()

    jeopardyQuestions.forEach(q => {
      const cat = q.category || "General"
      if (!categories.has(cat)) {
        categories.set(cat, [])
      }
      categories.get(cat)!.push(q)
    })

    return {
      categories: Array.from(categories.entries()).map(([name, questions]) => ({
        name,
        questions,
      })),
      pointValues: [100, 200, 300, 400, 500],
    }
  }

  private createArcadeChallenges(questions: AssessmentQuestion[]): ArcadeChallenge[] {
    const arcadeQuestions = questions.filter(q => q.type === "arcade") as any[]
    const chunkSize = 5
    const challenges: ArcadeChallenge[] = []

    for (let i = 0; i < arcadeQuestions.length; i += chunkSize) {
      challenges.push({
        id: `challenge_${i}`,
        title: `Level ${Math.floor(i / chunkSize) + 1}`,
        gameStyle: this.config.gameStyle,
        questions: arcadeQuestions.slice(i, i + chunkSize),
        lives: 3,
        timeLimit: 120,
        powerUps: ["Extra Time", "Skip Question", "50/50"],
      })
    }

    return challenges
  }

  private calculateDuration(questions: AssessmentQuestion[]): number {
    // Estimate 1-2 minutes per question based on type
    let totalMinutes = 0
    questions.forEach(q => {
      switch (q.type) {
        case "multiple_choice":
        case "true_false":
          totalMinutes += 1
          break
        case "short_answer":
          totalMinutes += 2
          break
        case "scenario":
        case "troubleshooting":
          totalMinutes += 3
          break
        default:
          totalMinutes += 1.5
      }
    })
    return Math.ceil(totalMinutes)
  }
}

// CAET Strategic Game Selector
class GameStyleSelector {
  static recommend(
    objectives: LearningObjective[],
    vocabulary: VocabularyTerm[]
  ): GameStyleRecommendation[] {
    const recommendations: GameStyleRecommendation[] = []

    // Analyze objectives and vocabulary for topic patterns
    const allText = [
      ...objectives.map(o => o.description.toLowerCase()),
      ...vocabulary.map(v => `${v.term} ${v.definition}`.toLowerCase()),
    ].join(" ")

    // Pac-Man for navigation topics
    if (allText.match(/navigat|path|route|direct|map|location|find|search/)) {
      recommendations.push({
        style: GameStyle.PACMAN,
        confidence: 0.85,
        reason: "Content involves navigation and pathfinding concepts",
        topicMatch: "Navigation & Pathfinding",
      })
    }

    // Tetris for systematic procedures
    if (allText.match(/step|procedur|sequence|order|stack|layer|build|assembl/)) {
      recommendations.push({
        style: GameStyle.TETRIS,
        confidence: 0.8,
        reason: "Content involves sequential procedures and building concepts",
        topicMatch: "Systematic Procedures",
      })
    }

    // Street Fighter for troubleshooting
    if (allText.match(/troubleshoot|debug|fix|error|problem|diagnos|resolv/)) {
      recommendations.push({
        style: GameStyle.STREET_FIGHTER,
        confidence: 0.9,
        reason: "Content involves troubleshooting and problem-solving duels",
        topicMatch: "Troubleshooting & Debugging",
      })
    }

    // Mario for progressive learning
    if (allText.match(/level|progress|advance|master|skill|learn|develop/)) {
      recommendations.push({
        style: GameStyle.MARIO,
        confidence: 0.75,
        reason: "Content follows a progressive learning path",
        topicMatch: "Progressive Learning",
      })
    }

    // Sonic for time-critical operations
    if (allText.match(/time|speed|fast|quick|urgent|deadline|efficien/)) {
      recommendations.push({
        style: GameStyle.SONIC,
        confidence: 0.85,
        reason: "Content involves time-critical operations",
        topicMatch: "Time-Critical Operations",
      })
    }

    // Sort by confidence
    recommendations.sort((a, b) => b.confidence - a.confidence)

    // If no matches, return NONE
    if (recommendations.length === 0) {
      recommendations.push({
        style: GameStyle.NONE,
        confidence: 1,
        reason: "No specific game style match found",
        topicMatch: "General Knowledge",
      })
    }

    return recommendations
  }
}

// POST - Generate assessment
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const config: GenerationConfig = body

    // Validate required fields
    if (!config.format || !config.questionCount || !config.difficulty) {
      return NextResponse.json(
        { success: false, error: "Missing required generation parameters" },
        { status: 400 }
      )
    }

    // Get game style recommendations if not specified
    let gameStyle = config.gameStyle
    let gameStyleRecommendations: GameStyleRecommendation[] = []

    if (!gameStyle || gameStyle === GameStyle.NONE) {
      gameStyleRecommendations = GameStyleSelector.recommend(
        config.objectives || [],
        config.vocabulary || []
      )
      gameStyle = gameStyleRecommendations[0]?.style || GameStyle.NONE
    }

    // Create generation job
    const job = await prisma.generationJob.create({
      data: {
        moduleId: config.moduleId,
        lessonPlanId: config.lessonPlanId,
        status: "processing",
        format: config.format,
        gameStyle,
        config: config as any,
        startedAt: new Date(),
      },
    })

    // Generate assessment
    const generator = new AlignedQuizGenerator({
      ...config,
      gameStyle,
    })

    const result = await generator.generate()

    // Update job with result
    await prisma.generationJob.update({
      where: { id: job.id },
      data: {
        status: "completed",
        result: result as any,
        questionsGenerated: result.metadata.questionsGenerated,
        completedAt: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      data: {
        jobId: job.id,
        result,
        gameStyleRecommendations,
      },
    })
  } catch (error) {
    console.error("Error generating assessment:", error)
    return NextResponse.json(
      { success: false, error: "Failed to generate assessment" },
      { status: 500 }
    )
  }
}

// GET - Fetch generation jobs
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const moduleId = searchParams.get("moduleId")
    const status = searchParams.get("status")

    const where: any = {}
    if (moduleId) where.moduleId = moduleId
    if (status) where.status = status

    const jobs = await prisma.generationJob.findMany({
      where,
      include: {
        module: {
          select: {
            title: true,
            course: {
              select: {
                title: true,
              },
            },
          },
        },
        lessonPlan: {
          select: {
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    })

    return NextResponse.json({
      success: true,
      data: jobs,
    })
  } catch (error) {
    console.error("Error fetching generation jobs:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch generation jobs" },
      { status: 500 }
    )
  }
}
