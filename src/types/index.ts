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
  Agent,
  AgentWorkflow,
  WorkflowStep,
  WorkflowRun,
  AgentJob,
  GeneratedContent,
  AgentCategory,
  AgentStatus,
  JobStatus,
  WorkflowStatus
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
  Agent,
  AgentWorkflow,
  WorkflowStep,
  WorkflowRun,
  AgentJob,
  GeneratedContent,
}

export {
  UserRole,
  SubscriptionType,
  BadgeCategory,
  AgentCategory,
  AgentStatus,
  JobStatus,
  WorkflowStatus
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

// Agent system types
export type AgentWithJobs = Agent & {
  jobs: AgentJob[]
  _count: {
    jobs: number
  }
}

export type WorkflowWithSteps = AgentWorkflow & {
  steps: (WorkflowStep & {
    agent: Agent
  })[]
  createdBy: {
    id: string
    firstName: string | null
    lastName: string | null
    email: string
  }
}

export type JobWithDetails = AgentJob & {
  agent: Agent
  createdBy: {
    id: string
    firstName: string | null
    lastName: string | null
  }
  content: GeneratedContent[]
}

export type WorkflowRunWithJobs = WorkflowRun & {
  workflow: AgentWorkflow
  jobs: (AgentJob & {
    agent: Agent
  })[]
}

// Agent input/output schemas
export interface LessonPlanInput {
  topic: string
  gradeLevel?: string
  duration?: number
  objectives?: string[]
  standards?: string[]
}

export interface NEETSModuleInput {
  chapter: string
  section?: string
  technicalLevel?: 'beginner' | 'intermediate' | 'advanced'
  includeExamples?: boolean
}

export interface QuizGeneratorInput {
  lessonPlanId?: string
  content?: string
  questionCount?: number
  difficulty?: 'easy' | 'medium' | 'hard'
  questionTypes?: ('multiple_choice' | 'true_false' | 'short_answer')[]
}

export interface MaterialGeneratorInput {
  type: 'worksheet' | 'scenario' | 'lab_sheet'
  topic: string
  objectives?: string[]
  difficulty?: string
  includeAnswerKey?: boolean
}

export interface Part145ReviewInput {
  content: string
  contentType: string
  checkItems?: string[]
}

export interface SimulationDesignerInput {
  topic: string
  simulationType: 'interactive' | 'demonstration' | 'practice'
  complexity?: 'basic' | 'intermediate' | 'advanced'
  components?: string[]
}

export interface GameSelectorInput {
  moduleId?: string
  contentType: string
  targetAudience?: string
  learningObjectives?: string[]
}

export interface BrandMirrorInput {
  content: string
  contentType: string
  applyFormatting?: boolean
  checkTone?: boolean
}

export interface CalendarSchedulerInput {
  courseId?: string
  startDate: string
  endDate?: string
  sessionsPerWeek?: number
  sessionDuration?: number
}

// Agent response types
export interface AgentResponse<T = unknown> {
  success: boolean
  jobId: string
  status: JobStatus
  data?: T
  error?: string
  progress?: number
}

export interface QueueStats {
  pending: number
  processing: number
  completed: number
  failed: number
  totalToday: number
}
