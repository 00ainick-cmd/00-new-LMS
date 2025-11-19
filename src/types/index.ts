export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'STUDENT' | 'ADMIN'
  points: number
  createdAt: Date
}

export interface Course {
  id: string
  title: string
  description: string
  category: string
  imageUrl?: string
  modules: Module[]
  isPublished: boolean
  createdAt: Date
}

export interface Module {
  id: string
  courseId: string
  title: string
  description: string
  content: string
  orderIndex: number
  estimatedMinutes: number
  isPublished: boolean
}

export interface Badge {
  id: string
  name: string
  description: string
  iconClass: string
  pointValue: number
  category: 'COMPLETION' | 'STREAK' | 'ACHIEVEMENT' | 'SPECIAL'
  requirement: string
}

export interface UserBadge {
  id: string
  userId: string
  badgeId: string
  badge: Badge
  earnedAt: Date
}

export interface UserProgress {
  id: string
  userId: string
  moduleId: string
  completionPercentage: number
  lastAccessed: Date
  timeSpent: number
}

export interface SearchResult {
  id: string
  type: 'course' | 'module' | 'badge' | 'user'
  title: string
  description: string
  url: string
  relevance: number
  highlight?: string
}

export interface SearchFilters {
  type?: string[]
  category?: string
  dateFrom?: Date
  dateTo?: Date
}

export interface SupportTicket {
  id: string
  userId: string
  subject: string
  description: string
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  createdAt: Date
  updatedAt: Date
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
  orderIndex: number
}

export interface OnboardingStep {
  target: string
  title: string
  content: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
}

export interface KeyboardShortcut {
  keys: string[]
  description: string
  action: string
}

export interface DashboardStats {
  coursesCompleted: number
  modulesCompleted: number
  totalPoints: number
  currentStreak: number
  badgesEarned: number
  hoursLearned: number
}
