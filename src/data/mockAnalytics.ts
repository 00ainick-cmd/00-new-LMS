import { StudentAnalytics } from '@/types/analytics'

// Generate dates for the past 90 days
const generateDates = (days: number) => {
  const dates = []
  for (let i = days; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    dates.push(date.toISOString().split('T')[0])
  }
  return dates
}

// Generate progress data with velocity
const generateProgressData = () => {
  const dates = generateDates(30)
  let progress = 35
  return dates.map((date, i) => {
    const velocity = Math.random() * 3 + 0.5
    progress = Math.min(100, progress + velocity)
    return {
      date,
      progress: Math.round(progress * 10) / 10,
      velocity: Math.round(velocity * 10) / 10
    }
  })
}

// Generate activity calendar data
const generateActivityCalendar = () => {
  const dates = generateDates(365)
  return dates.map(date => ({
    date,
    studyMinutes: Math.floor(Math.random() * 180),
    loggedIn: Math.random() > 0.3,
    assessmentAttempts: Math.floor(Math.random() * 3),
    badgesEarned: Math.random() > 0.9 ? ['Achievement Unlocked'] : []
  }))
}

export const mockAnalytics: StudentAnalytics = {
  studentName: 'Player One',
  level: 12,
  xp: 2450,
  xpToNextLevel: 3000,
  currentStreak: 7,
  longestStreak: 23,
  totalStudyHours: 156,

  progressData: generateProgressData(),

  categoryProgress: [
    { category: 'JavaScript', completed: 85, total: 100, color: '#ffff00' },
    { category: 'React', completed: 72, total: 100, color: '#00ffff' },
    { category: 'Node.js', completed: 45, total: 100, color: '#39ff14' },
    { category: 'TypeScript', completed: 68, total: 100, color: '#ff00ff' },
    { category: 'Testing', completed: 30, total: 100, color: '#ff6600' },
    { category: 'DevOps', completed: 20, total: 100, color: '#bf00ff' },
  ],

  moduleTime: [
    { module: 'Core JS', hours: 45, color: '#ff00ff' },
    { module: 'React Basics', hours: 32, color: '#00ffff' },
    { module: 'Advanced React', hours: 28, color: '#39ff14' },
    { module: 'Node APIs', hours: 22, color: '#ffff00' },
    { module: 'TypeScript', hours: 18, color: '#ff6600' },
    { module: 'Testing', hours: 11, color: '#bf00ff' },
  ],

  assessmentScores: [
    { date: '2024-01-15', score: 72, topic: 'JavaScript Basics' },
    { date: '2024-01-22', score: 78, topic: 'Functions & Scope' },
    { date: '2024-01-29', score: 85, topic: 'Arrays & Objects' },
    { date: '2024-02-05', score: 82, topic: 'Async Programming' },
    { date: '2024-02-12', score: 88, topic: 'React Components' },
    { date: '2024-02-19', score: 91, topic: 'React Hooks' },
    { date: '2024-02-26', score: 87, topic: 'State Management' },
    { date: '2024-03-04', score: 94, topic: 'API Integration' },
  ],

  topicStrengths: [
    { topic: 'React Hooks', score: 94, status: 'strength' },
    { topic: 'API Integration', score: 91, status: 'strength' },
    { topic: 'State Management', score: 87, status: 'strength' },
    { topic: 'Component Design', score: 85, status: 'average' },
    { topic: 'Async/Await', score: 82, status: 'average' },
    { topic: 'Testing', score: 65, status: 'weakness' },
    { topic: 'TypeScript Generics', score: 58, status: 'weakness' },
    { topic: 'Performance Optimization', score: 52, status: 'weakness' },
  ],

  activityCalendar: generateActivityCalendar(),

  goals: [
    {
      id: '1',
      title: 'Weekly Study Hours',
      target: 15,
      current: 11,
      unit: 'hours',
      deadline: '2024-03-10',
      type: 'weekly'
    },
    {
      id: '2',
      title: 'Complete React Module',
      target: 100,
      current: 72,
      unit: '%',
      deadline: '2024-03-31',
      type: 'milestone'
    },
    {
      id: '3',
      title: 'CAET Certification',
      target: 100,
      current: 58,
      unit: '%',
      deadline: '2024-06-30',
      type: 'caet'
    },
    {
      id: '4',
      title: 'Complete 5 Assessments',
      target: 5,
      current: 3,
      unit: 'assessments',
      deadline: '2024-03-15',
      type: 'weekly'
    },
  ],

  personalRecords: [
    { title: 'Highest Score', value: '98%', date: '2024-02-28', icon: '🏆' },
    { title: 'Longest Streak', value: '23 days', date: '2024-02-15', icon: '🔥' },
    { title: 'Most XP in Day', value: '450 XP', date: '2024-03-01', icon: '⚡' },
    { title: 'Fastest Module', value: '2.5 hrs', date: '2024-02-20', icon: '🚀' },
  ],

  cohortAverage: 74,
  studentAverage: 85,
  predictedCompletion: '2024-05-15',

  improvementSuggestions: [
    'Focus on Testing fundamentals - try the "Jest Basics" module',
    'Practice TypeScript Generics with the advanced exercises',
    'Review Performance Optimization patterns in React',
    'Consider joining the study group for peer learning',
    'Take breaks every 45 minutes for better retention',
  ],
}
