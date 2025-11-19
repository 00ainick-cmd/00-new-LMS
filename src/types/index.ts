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
  Simulation,
  SimulationVariation,
  UserRole,
  SubscriptionType,
  BadgeCategory,
  SimulationStatus,
  VisualStyle,
  DifficultyLevel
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
  Simulation,
  SimulationVariation,
}

export { UserRole, SubscriptionType, BadgeCategory, SimulationStatus, VisualStyle, DifficultyLevel }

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

export type AssessmentQuestion = MultipleChoiceQuestion | TrueFalseQuestion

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

// Simulation types
export type SimulationWithRelations = Simulation & {
  createdBy: Pick<User, "id" | "firstName" | "lastName" | "email"> | null
  module: Pick<Module, "id" | "title"> | null
  variations: SimulationVariation[]
}

export interface FaultScenario {
  id: string
  name: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
}

export interface ScoringMechanism {
  maxScore: number
  faultIdentification: number
  correctProcedure: number
  timeBonus: number
}

export interface SimulationMetadata {
  deployedAt: string
  cdnRegion: string
  version: string
  fileSize: {
    html: number
    js: number
    css: number
    total: number
  }
}

export interface SimulationTestResult {
  name: string
  status: "pass" | "fail" | "warning"
  message: string
}
