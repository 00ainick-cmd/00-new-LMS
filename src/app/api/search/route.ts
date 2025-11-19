import { NextRequest, NextResponse } from 'next/server'

// Mock data for search results - in production, this would query the database
const mockCourses = [
  { id: '1', title: 'JavaScript Fundamentals', description: 'Learn the basics of JavaScript programming', category: 'Programming' },
  { id: '2', title: 'React Mastery', description: 'Advanced React patterns and best practices', category: 'Frontend' },
  { id: '3', title: 'Node.js Backend Development', description: 'Build scalable APIs with Node.js', category: 'Backend' },
  { id: '4', title: 'TypeScript Deep Dive', description: 'Master TypeScript for type-safe applications', category: 'Programming' },
  { id: '5', title: 'CSS Animations', description: 'Create stunning animations with CSS', category: 'Design' },
]

const mockModules = [
  { id: 'm1', title: 'Variables and Data Types', description: 'Understanding JavaScript variables', courseId: '1' },
  { id: 'm2', title: 'Functions and Scope', description: 'Master functions in JavaScript', courseId: '1' },
  { id: 'm3', title: 'React Hooks', description: 'useState, useEffect, and custom hooks', courseId: '2' },
  { id: 'm4', title: 'State Management', description: 'Context API and Redux patterns', courseId: '2' },
  { id: 'm5', title: 'Express.js Routing', description: 'Build REST APIs with Express', courseId: '3' },
]

const mockBadges = [
  { id: 'b1', name: 'First Steps', description: 'Complete your first module' },
  { id: 'b2', name: 'Quick Learner', description: 'Complete 5 modules in one day' },
  { id: 'b3', name: 'Streak Master', description: 'Maintain a 7-day streak' },
  { id: 'b4', name: 'Course Champion', description: 'Complete your first course' },
  { id: 'b5', name: 'Konami Master', description: 'Discover the secret code' },
]

const mockUsers = [
  { id: 'u1', firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
  { id: 'u2', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' },
  { id: 'u3', firstName: 'Bob', lastName: 'Johnson', email: 'bob@example.com' },
]

function calculateRelevance(text: string, query: string): number {
  const lowerText = text.toLowerCase()
  const lowerQuery = query.toLowerCase()

  if (lowerText === lowerQuery) return 100
  if (lowerText.startsWith(lowerQuery)) return 80
  if (lowerText.includes(lowerQuery)) return 60

  const words = lowerQuery.split(' ')
  const matches = words.filter(word => lowerText.includes(word)).length
  return (matches / words.length) * 40
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q') || ''
  const types = searchParams.get('types')?.split(',') || []

  if (!query.trim()) {
    return NextResponse.json({ results: [] })
  }

  const results: Array<{
    id: string
    type: 'course' | 'module' | 'badge' | 'user'
    title: string
    description: string
    url: string
    relevance: number
  }> = []

  // Search courses
  if (types.length === 0 || types.includes('course')) {
    mockCourses.forEach(course => {
      const relevance = Math.max(
        calculateRelevance(course.title, query),
        calculateRelevance(course.description, query) * 0.5
      )
      if (relevance > 20) {
        results.push({
          id: course.id,
          type: 'course',
          title: course.title,
          description: course.description,
          url: `/courses/${course.id}`,
          relevance,
        })
      }
    })
  }

  // Search modules
  if (types.length === 0 || types.includes('module')) {
    mockModules.forEach(module => {
      const relevance = Math.max(
        calculateRelevance(module.title, query),
        calculateRelevance(module.description, query) * 0.5
      )
      if (relevance > 20) {
        results.push({
          id: module.id,
          type: 'module',
          title: module.title,
          description: module.description,
          url: `/courses/${module.courseId}?module=${module.id}`,
          relevance,
        })
      }
    })
  }

  // Search badges
  if (types.length === 0 || types.includes('badge')) {
    mockBadges.forEach(badge => {
      const relevance = Math.max(
        calculateRelevance(badge.name, query),
        calculateRelevance(badge.description, query) * 0.5
      )
      if (relevance > 20) {
        results.push({
          id: badge.id,
          type: 'badge',
          title: badge.name,
          description: badge.description,
          url: `/dashboard/badges?badge=${badge.id}`,
          relevance,
        })
      }
    })
  }

  // Search users (admin only in production)
  if (types.length === 0 || types.includes('user')) {
    mockUsers.forEach(user => {
      const fullName = `${user.firstName} ${user.lastName}`
      const relevance = Math.max(
        calculateRelevance(fullName, query),
        calculateRelevance(user.email, query) * 0.5
      )
      if (relevance > 20) {
        results.push({
          id: user.id,
          type: 'user',
          title: fullName,
          description: user.email,
          url: `/users/${user.id}`,
          relevance,
        })
      }
    })
  }

  // Sort by relevance
  results.sort((a, b) => b.relevance - a.relevance)

  return NextResponse.json({ results: results.slice(0, 20) })
}
