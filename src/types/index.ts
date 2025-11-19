import {
  User,
  Company,
  Course,
  Module,
  UserProgress,
  Badge,
  UserBadge,
  Assessment,
  UserAssessment,
  UserRole,
  SubscriptionType,
  BadgeCategory,
  AssessmentFormat,
  GameStyle,
  DifficultyLevel,
  QuestionStatus,
  QuestionPool,
  QuestionBankItem,
  QuestionPerformance,
  StudentAnalytics,
  GenerationJob,
  LessonPlan
} from "@prisma/client"

// Re-export Prisma types
export type {
  User,
  Company,
  Course,
  Module,
  UserProgress,
  Badge,
  UserBadge,
  Assessment,
  UserAssessment,
  QuestionPool,
  QuestionBankItem,
  QuestionPerformance,
  StudentAnalytics,
  GenerationJob,
  LessonPlan,
}

export {
  UserRole,
  SubscriptionType,
  BadgeCategory,
  AssessmentFormat,
  GameStyle,
  DifficultyLevel,
  QuestionStatus
}

// Extended types with relations
export type UserWithCompany = User & {
  company: Company | null
}

export type CourseWithModules = Course & {
  modules: Module[]
}

export type ModuleWithProgress = Module & {
  progress: UserProgress[]
}

export type UserWithProgress = User & {
  progress: UserProgress[]
  badges: UserBadge[]
  assessments: UserAssessment[]
}

export type BadgeWithCount = Badge & {
  _count: {
    userBadges: number
  }
}

// Assessment question types
export interface QuestionBase {
  id: string
  question: string
  points: number
}

export interface MultipleChoiceQuestion extends QuestionBase {
  type: "multiple_choice"
  options: string[]
  correctAnswer: string
}

export interface TrueFalseQuestion extends QuestionBase {
  type: "true_false"
  correctAnswer: boolean
}

// Extended question types for Smart Assessment System
export interface ShortAnswerQuestion extends QuestionBase {
  type: "short_answer"
  correctAnswer: string
  keywords?: string[]
  caseSensitive?: boolean
}

export interface ScenarioQuestion extends QuestionBase {
  type: "scenario"
  scenario: string
  options: string[]
  correctAnswer: string
  explanation: string
}

export interface TroubleshootingQuestion extends QuestionBase {
  type: "troubleshooting"
  scenario: string
  symptoms: string[]
  options: string[]
  correctAnswer: string
  steps: string[]
  timeBonus?: number
}

export interface JeopardyQuestion extends QuestionBase {
  type: "jeopardy"
  category: string
  answer: string // Jeopardy shows answer, player gives question
  correctQuestion: string
}

export interface ArcadeQuestion extends QuestionBase {
  type: "arcade"
  challenge: string
  options: string[]
  correctAnswer: string
  gameStyle: GameStyle
  timeLimit: number // seconds
}

export type AssessmentQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | ShortAnswerQuestion
  | ScenarioQuestion
  | TroubleshootingQuestion
  | JeopardyQuestion
  | ArcadeQuestion

// Jeopardy board structure
export interface JeopardyCategory {
  name: string
  questions: JeopardyQuestion[]
}

export interface JeopardyBoard {
  categories: JeopardyCategory[]
  pointValues: number[]
}

// Arcade game challenge structure
export interface ArcadeChallenge {
  id: string
  title: string
  gameStyle: GameStyle
  questions: ArcadeQuestion[]
  lives: number
  timeLimit: number
  powerUps?: string[]
}

// Learning objective
export interface LearningObjective {
  id: string
  description: string
  bloomLevel: "remember" | "understand" | "apply" | "analyze" | "evaluate" | "create"
  keywords: string[]
}

// Key vocabulary term
export interface VocabularyTerm {
  term: string
  definition: string
  context?: string
}

// Generation configuration
export interface GenerationConfig {
  moduleId?: string
  lessonPlanId?: string
  format: AssessmentFormat
  gameStyle: GameStyle
  questionCount: number
  difficulty: DifficultyLevel
  objectives?: LearningObjective[]
  vocabulary?: VocabularyTerm[]
  questionTypes: string[]
  includeExplanations: boolean
  timeLimit?: number
}

// Generation result
export interface GenerationResult {
  assessment: {
    title: string
    description: string
    questions: AssessmentQuestion[]
    format: AssessmentFormat
    gameStyle: GameStyle
    jeopardyBoard?: JeopardyBoard
    arcadeChallenges?: ArcadeChallenge[]
  }
  metadata: {
    questionsGenerated: number
    objectivesCovered: string[]
    vocabularyUsed: string[]
    estimatedDuration: number
  }
}

// Game style recommendation
export interface GameStyleRecommendation {
  style: GameStyle
  confidence: number
  reason: string
  topicMatch: string
}

// Student performance analytics
export interface PerformanceAnalysis {
  userId: string
  moduleId: string
  overallScore: number
  strengths: {
    objective: string
    score: number
  }[]
  weaknesses: {
    objective: string
    score: number
    recommendedAction: string
  }[]
  difficultyRecommendation: DifficultyLevel
  suggestedTopics: string[]
  timeAnalysis: {
    averageTimePerQuestion: number
    fastestTopic: string
    slowestTopic: string
  }
}

// Remedial content request
export interface RemedialContentRequest {
  userId: string
  moduleId: string
  weakAreas: string[]
  currentDifficulty: DifficultyLevel
  questionCount: number
}

// Question bank statistics
export interface QuestionBankStats {
  poolId: string
  totalQuestions: number
  byDifficulty: Record<DifficultyLevel, number>
  byStatus: Record<QuestionStatus, number>
  averageCorrectRate: number
  questionsNeedingRetirement: number
  questionsNeedingGeneration: number
}

// Lesson plan analysis result
export interface LessonPlanAnalysis {
  title: string
  objectives: LearningObjective[]
  vocabulary: VocabularyTerm[]
  suggestedQuestionTypes: string[]
  suggestedDifficulty: DifficultyLevel
  estimatedQuestionCount: number
  topicCategories: string[]
  gameStyleRecommendations: GameStyleRecommendation[]
}

// Extended types with relations
export type AssessmentWithQuestions = Assessment & {
  questions: AssessmentQuestion[]
  questionPool?: QuestionPool | null
}

export type QuestionPoolWithQuestions = QuestionPool & {
  questions: QuestionBankItem[]
  module: Module
}

export type GenerationJobWithRelations = GenerationJob & {
  module?: Module | null
  lessonPlan?: LessonPlan | null
}

export type StudentAnalyticsWithRelations = StudentAnalytics & {
  user: User
  module: Module
}

// API response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

// Dashboard stats
export interface DashboardStats {
  totalCourses: number
  completedModules: number
  totalModules: number
  totalPoints: number
  streakDays: number
}

// Assessment generation dashboard stats
export interface AssessmentDashboardStats {
  totalAssessments: number
  totalQuestionPools: number
  totalQuestionsGenerated: number
  activeGenerationJobs: number
  averageQuestionPerformance: number
}

// Module selection item
export interface ModuleSelectionItem {
  id: string
  title: string
  courseTitle: string
  hasObjectives: boolean
  hasVocabulary: boolean
  existingAssessments: number
  existingQuestionPools: number
}
