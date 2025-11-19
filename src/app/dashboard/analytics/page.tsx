'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { mockAnalytics } from '@/data/mockAnalytics'
import { triggerCelebration, showBonusPoints } from '@/utils/celebrations'

// Dynamic imports for chart components (client-side only)
const ProgressChart = dynamic(() => import('@/components/charts/ProgressChart'), { ssr: false })
const CategoryPieChart = dynamic(() => import('@/components/charts/CategoryPieChart'), { ssr: false })
const ModuleTimeChart = dynamic(() => import('@/components/charts/ModuleTimeChart'), { ssr: false })
const AssessmentTrendChart = dynamic(() => import('@/components/charts/AssessmentTrendChart'), { ssr: false })
const ActivityCalendar = dynamic(() => import('@/components/charts/ActivityCalendar'), { ssr: false })
const StrengthsWeaknesses = dynamic(() => import('@/components/metrics/StrengthsWeaknesses'), { ssr: false })
const PersonalRecords = dynamic(() => import('@/components/metrics/PersonalRecords'), { ssr: false })
const GoalsTracker = dynamic(() => import('@/components/goals/GoalsTracker'), { ssr: false })

export default function AnalyticsDashboard() {
  const [data] = useState(mockAnalytics)
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    // Welcome celebration on first load
    const hasVisited = sessionStorage.getItem('analytics-visited')
    if (!hasVisited) {
      setTimeout(() => {
        triggerCelebration('streak')
        showBonusPoints(10)
        sessionStorage.setItem('analytics-visited', 'true')
      }, 1000)
    }
    setShowWelcome(false)
  }, [])

  const handleGoalComplete = (goalId: string) => {
    showBonusPoints(100)
  }

  return (
    <div className="min-h-screen bg-arcade-dark p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-arcade text-xl md:text-2xl neon-text-pink mb-2">
              ANALYTICS HQ
            </h1>
            <p className="text-gray-400">
              Welcome back, <span className="neon-text-cyan">{data.studentName}</span>!
            </p>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-3">
            <div className="arcade-card px-4 py-2 flex items-center gap-2">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-xs text-gray-400">Level</p>
                <p className="text-sm font-bold neon-text-yellow">{data.level}</p>
              </div>
            </div>
            <div className="arcade-card px-4 py-2 flex items-center gap-2">
              <span className="text-xl fire-animation">🔥</span>
              <div>
                <p className="text-xs text-gray-400">Streak</p>
                <p className="text-sm font-bold neon-text-orange">{data.currentStreak} days</p>
              </div>
            </div>
            <div className="arcade-card px-4 py-2 flex items-center gap-2">
              <span className="text-xl">⏱️</span>
              <div>
                <p className="text-xs text-gray-400">Total Hours</p>
                <p className="text-sm font-bold neon-text-cyan">{data.totalStudyHours}h</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Row 1: Progress & Category */}
        <div className="lg:col-span-2">
          <ProgressChart
            data={data.progressData}
            predictedCompletion={data.predictedCompletion}
          />
        </div>
        <div>
          <CategoryPieChart data={data.categoryProgress} />
        </div>

        {/* Row 2: Time & Assessment */}
        <div>
          <ModuleTimeChart data={data.moduleTime} />
        </div>
        <div className="lg:col-span-2">
          <AssessmentTrendChart
            data={data.assessmentScores}
            cohortAverage={data.cohortAverage}
            studentAverage={data.studentAverage}
          />
        </div>

        {/* Row 3: Activity Calendar (full width) */}
        <div className="lg:col-span-2 xl:col-span-3">
          <ActivityCalendar
            data={data.activityCalendar}
            currentStreak={data.currentStreak}
            longestStreak={data.longestStreak}
          />
        </div>

        {/* Row 4: Strengths, Records, Goals */}
        <div>
          <StrengthsWeaknesses
            data={data.topicStrengths}
            suggestions={data.improvementSuggestions}
          />
        </div>
        <div>
          <PersonalRecords
            records={data.personalRecords}
            level={data.level}
            xp={data.xp}
            xpToNextLevel={data.xpToNextLevel}
          />
        </div>
        <div>
          <GoalsTracker
            goals={data.goals}
            onGoalComplete={handleGoalComplete}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 text-center">
        <p className="text-xs text-gray-500">
          Keep grinding! Every day brings you closer to your goals. 🎮
        </p>
        <button
          onClick={() => {
            triggerCelebration('achievement')
            showBonusPoints(50)
          }}
          className="mt-4 arcade-button text-xs"
        >
          🎉 Test Celebration
        </button>
      </footer>
    </div>
  )
}
