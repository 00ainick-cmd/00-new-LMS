'use client'

import { useState, useEffect } from 'react'
import { Goal } from '@/types/analytics'
import { triggerCelebration } from '@/utils/celebrations'

interface GoalsTrackerProps {
  goals: Goal[]
  onGoalComplete?: (goalId: string) => void
}

const motivationalMessages = [
  "You're crushing it! Keep going! 🚀",
  "Every hour counts. You've got this! 💪",
  "Level up your skills one step at a time! ⭐",
  "Progress, not perfection! 🎯",
  "The grind never stops! 🔥",
  "Almost there! Final push! ⚡",
  "Champions train every day! 🏆",
]

export default function GoalsTracker({ goals, onGoalComplete }: GoalsTrackerProps) {
  const [message, setMessage] = useState(motivationalMessages[0])

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)])
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  const getTimeRemaining = (deadline: string) => {
    const now = new Date()
    const end = new Date(deadline)
    const diff = end.getTime() - now.getTime()

    if (diff <= 0) return 'Expired'

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

    if (days > 0) return `${days}d ${hours}h`
    return `${hours}h`
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return 'from-neon-green to-neon-cyan'
    if (progress >= 75) return 'from-neon-cyan to-neon-blue'
    if (progress >= 50) return 'from-neon-yellow to-neon-orange'
    return 'from-neon-pink to-neon-purple'
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'weekly': return '📅'
      case 'milestone': return '🏁'
      case 'caet': return '🎓'
      default: return '🎯'
    }
  }

  const handleGoalClick = (goal: Goal) => {
    const progress = (goal.current / goal.target) * 100
    if (progress >= 100) {
      triggerCelebration('goalComplete')
      onGoalComplete?.(goal.id)
    }
  }

  return (
    <div className="arcade-card p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-arcade text-sm neon-text-purple">GOALS & MILESTONES</h3>
        <span className="text-lg animate-bounce">🎯</span>
      </div>

      {/* Motivational Message */}
      <div className="mb-4 p-3 bg-gradient-to-r from-neon-pink/10 to-neon-cyan/10 rounded border border-neon-pink/30">
        <p className="text-sm text-center text-gray-200 animate-pulse">{message}</p>
      </div>

      {/* Goals List */}
      <div className="space-y-4">
        {goals.map(goal => {
          const progress = Math.min(100, (goal.current / goal.target) * 100)
          const isComplete = progress >= 100

          return (
            <div
              key={goal.id}
              onClick={() => handleGoalClick(goal)}
              className={`p-4 bg-arcade-darker rounded-lg border transition-all duration-300 cursor-pointer ${
                isComplete
                  ? 'border-neon-green shadow-[0_0_20px_rgba(57,255,20,0.3)]'
                  : 'border-arcade-border hover:border-neon-pink'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getTypeIcon(goal.type)}</span>
                  <span className="text-sm font-medium text-white">{goal.title}</span>
                </div>
                <div className="text-right">
                  <span className={`text-xs ${isComplete ? 'neon-text-green' : 'text-neon-orange'}`}>
                    {getTimeRemaining(goal.deadline)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-3 bg-arcade-card rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getProgressColor(progress)} transition-all duration-500`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {goal.current}/{goal.target} {goal.unit}
                </span>
              </div>

              {isComplete && (
                <div className="mt-2 text-xs text-neon-green text-center font-arcade">
                  ✓ COMPLETED! Click to celebrate!
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* CAET Progress */}
      {goals.find(g => g.type === 'caet') && (
        <div className="mt-6 pt-4 border-t border-arcade-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400">CAET Certification Progress</span>
            <span className="text-xs text-neon-purple">
              {goals.find(g => g.type === 'caet')?.current}%
            </span>
          </div>
          <div className="relative">
            <div className="h-6 bg-arcade-darker rounded-lg overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan animate-pulse"
                style={{ width: `${goals.find(g => g.type === 'caet')?.current}%` }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-arcade text-white drop-shadow-lg">
                🎓 CAET
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
