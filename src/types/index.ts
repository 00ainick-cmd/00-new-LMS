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
  // Continuous Improvement System types
  ContentReview,
  Part145Review,
  StudentFeedback,
  ABTest,
  ContentVariant,
  ABTestResult,
  ReviewTriggerConfig,
  AgentUpdateLog,
  ReviewStatus,
  ReviewTriggerType,
  ReviewPriority,
  FeedbackType,
  ABTestStatus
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
  // Continuous Improvement System
  ContentReview,
  Part145Review,
  StudentFeedback,
  ABTest,
  ContentVariant,
  ABTestResult,
  ReviewTriggerConfig,
  AgentUpdateLog,
}

export {
  UserRole,
  SubscriptionType,
  BadgeCategory,
  ReviewStatus,
  ReviewTriggerType,
  ReviewPriority,
  FeedbackType,
  ABTestStatus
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

// Continuous Improvement System Extended Types
export type ContentReviewWithRelations = ContentReview & {
  module: Module & {
    course: Course
  }
  part145Reviews: Part145ReviewWithReviewer[]
  contentVariants: ContentVariant[]
}

export type Part145ReviewWithReviewer = Part145Review & {
  reviewer: {
    id: string
    firstName: string | null
    lastName: string | null
    email: string
  }
  contentReview: ContentReview
}

export type StudentFeedbackWithRelations = StudentFeedback & {
  module: Module & {
    course: Course
  }
  user: {
    id: string
    firstName: string | null
    lastName: string | null
    email: string
  }
}

export type ABTestWithVariants = ABTest & {
  module: Module & {
    course: Course
  }
  variants: ContentVariantWithStats[]
  results: ABTestResult[]
}

export type ContentVariantWithStats = ContentVariant & {
  sampleSize: number
  completionRate: number
  avgScore: number | null
  avgTimeSpent: number | null
  avgEngagement: number | null
}

// Part 145 Review Criteria
export interface Part145Criteria {
  shopFloorRelevance: number
  technicalAccuracy: number
  practicalApplicability: number
  safetyCompliance: number
  toolAvailability: number
  realWorldScenarios: number
}

// Review Analytics
export interface ReviewAnalytics {
  total: number
  byStatus: {
    pending: number
    inReview: number
    approved: number
    rejected: number
    needsRevision: number
  }
  byPriority: {
    critical: number
    high: number
    medium: number
    low: number
  }
}

// Feedback Analytics
export interface FeedbackAnalytics {
  total: number
  unprocessed: number
  byType: {
    difficulty: number
    confusion: number
    success: number
    skip: number
    general: number
  }
  avgDifficulty: number
  recommendationRate: number
}

// A/B Test Configuration
export interface ABTestConfig {
  testType: string
  targetMetric: string
  minSampleSize: number
  confidenceLevel: number
  autoAdopt: boolean
}

// Trigger Condition Types
export interface TriggerConditions {
  performanceThreshold?: number
  ageInDays?: number
  confusionReports?: number
  difficultyRating?: number
  timeframe?: number
  watchKeywords?: string[]
  autoTrigger?: boolean
  manualCheck?: boolean
}
