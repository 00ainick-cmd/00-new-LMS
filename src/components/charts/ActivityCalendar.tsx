'use client'

import { useState } from 'react'
import { ActivityDay } from '@/types/analytics'

interface ActivityCalendarProps {
  data: ActivityDay[]
  currentStreak: number
  longestStreak: number
}

export default function ActivityCalendar({
  data,
  currentStreak,
  longestStreak
}: ActivityCalendarProps) {
  const [hoveredDay, setHoveredDay] = useState<ActivityDay | null>(null)

  // Get last 365 days of data
  const last365Days = data.slice(-365)

  // Group by weeks for GitHub-style layout
  const weeks: ActivityDay[][] = []
  let currentWeek: ActivityDay[] = []

  last365Days.forEach((day, index) => {
    const date = new Date(day.date)
    const dayOfWeek = date.getDay()

    if (index === 0) {
      // Pad the first week
      for (let i = 0; i < dayOfWeek; i++) {
        currentWeek.push({
          date: '',
          studyMinutes: 0,
          loggedIn: false,
          assessmentAttempts: 0,
          badgesEarned: [],
        })
      }
    }

    currentWeek.push(day)

    if (dayOfWeek === 6 || index === last365Days.length - 1) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  })

  const getIntensityColor = (minutes: number) => {
    if (minutes === 0) return 'bg-arcade-darker'
    if (minutes < 30) return 'bg-neon-green/20'
    if (minutes < 60) return 'bg-neon-green/40'
    if (minutes < 120) return 'bg-neon-green/60'
    return 'bg-neon-green/80'
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="arcade-card p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-arcade text-sm neon-text-cyan">ACTIVITY CALENDAR</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl fire-animation">🔥</span>
            <div>
              <p className="text-xs text-gray-400">Current</p>
              <p className="neon-text-orange font-bold">{currentStreak} days</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-400">Longest</p>
            <p className="text-yellow-400 font-bold">{longestStreak} days</p>
          </div>
        </div>
      </div>

      {/* Month labels */}
      <div className="flex mb-1 text-xs text-gray-500 pl-8">
        {months.map((month, i) => (
          <div key={month} className="flex-1 text-center">
            {i % 2 === 0 ? month : ''}
          </div>
        ))}
      </div>

      <div className="flex">
        {/* Day labels */}
        <div className="flex flex-col text-xs text-gray-500 mr-2">
          {days.map((day, i) => (
            <div key={day} className="h-3 mb-0.5 leading-3">
              {i % 2 === 1 ? day.charAt(0) : ''}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="flex-1 overflow-x-auto">
          <div className="flex gap-0.5">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-0.5">
                {week.map((day, dayIndex) => (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    className={`w-3 h-3 rounded-sm cursor-pointer transition-all duration-200 ${
                      day.date ? getIntensityColor(day.studyMinutes) : 'bg-transparent'
                    } ${day.badgesEarned?.length > 0 ? 'ring-1 ring-yellow-400' : ''}`}
                    onMouseEnter={() => day.date && setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {hoveredDay && (
        <div className="mt-4 p-3 bg-arcade-darker rounded border border-arcade-border">
          <p className="text-sm font-bold text-white">
            {new Date(hoveredDay.date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <p className="text-neon-green">Study: {hoveredDay.studyMinutes} min</p>
            <p className="text-neon-cyan">Assessments: {hoveredDay.assessmentAttempts}</p>
            {hoveredDay.badgesEarned?.length > 0 && (
              <p className="text-yellow-400 col-span-2">
                🏆 {hoveredDay.badgesEarned.join(', ')}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-xs text-gray-400">
        <span>Less</span>
        <div className="w-3 h-3 rounded-sm bg-arcade-darker" />
        <div className="w-3 h-3 rounded-sm bg-neon-green/20" />
        <div className="w-3 h-3 rounded-sm bg-neon-green/40" />
        <div className="w-3 h-3 rounded-sm bg-neon-green/60" />
        <div className="w-3 h-3 rounded-sm bg-neon-green/80" />
        <span>More</span>
      </div>
    </div>
  )
}
