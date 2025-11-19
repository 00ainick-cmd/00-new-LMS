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
  BadgeCategory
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
}

export { UserRole, SubscriptionType, BadgeCategory }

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

// Re-export agent types
export * from './agents'
