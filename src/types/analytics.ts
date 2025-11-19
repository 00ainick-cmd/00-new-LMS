export interface ProgressData {
  date: string
  progress: number
  velocity: number
}

export interface CategoryProgress {
  category: string
  completed: number
  total: number
  color: string
}

export interface ModuleTime {
  module: string
  hours: number
  color: string
}

export interface AssessmentScore {
  date: string
  score: number
  topic: string
}

export interface TopicStrength {
  topic: string
  score: number
  status: 'strength' | 'weakness' | 'average'
}

export interface ActivityDay {
  date: string
  studyMinutes: number
  loggedIn: boolean
  assessmentAttempts: number
  badgesEarned: string[]
}

export interface Goal {
  id: string
  title: string
  target: number
  current: number
  unit: string
  deadline: string
  type: 'weekly' | 'milestone' | 'caet'
}

export interface PersonalRecord {
  title: string
  value: string
  date: string
  icon: string
}

export interface StudentAnalytics {
  studentName: string
  level: number
  xp: number
  xpToNextLevel: number
  currentStreak: number
  longestStreak: number
  totalStudyHours: number
  progressData: ProgressData[]
  categoryProgress: CategoryProgress[]
  moduleTime: ModuleTime[]
  assessmentScores: AssessmentScore[]
  topicStrengths: TopicStrength[]
  activityCalendar: ActivityDay[]
  goals: Goal[]
  personalRecords: PersonalRecord[]
  cohortAverage: number
  studentAverage: number
  predictedCompletion: string
  improvementSuggestions: string[]
}
