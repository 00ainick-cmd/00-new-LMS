'use client'

import { PersonalRecord } from '@/types/analytics'

interface PersonalRecordsProps {
  records: PersonalRecord[]
  level: number
  xp: number
  xpToNextLevel: number
}

export default function PersonalRecords({
  records,
  level,
  xp,
  xpToNextLevel
}: PersonalRecordsProps) {
  const xpProgress = (xp / xpToNextLevel) * 100

  return (
    <div className="arcade-card p-6">
      <h3 className="font-arcade text-sm neon-text-yellow mb-4">PERSONAL RECORDS</h3>

      {/* Level Progress */}
      <div className="mb-6 p-4 bg-arcade-darker rounded-lg border border-arcade-border">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            <span className="font-arcade text-xs text-neon-yellow">LEVEL {level}</span>
          </div>
          <span className="text-xs text-gray-400">{xp} / {xpToNextLevel} XP</span>
        </div>
        <div className="w-full h-3 bg-arcade-card rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-neon-pink to-neon-cyan transition-all duration-500"
            style={{ width: `${xpProgress}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1 text-right">
          {xpToNextLevel - xp} XP to Level {level + 1}
        </p>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-2 gap-3">
        {records.map((record, index) => (
          <div
            key={index}
            className="p-3 bg-arcade-darker rounded border border-arcade-border hover:border-neon-yellow transition-colors"
          >
            <div className="text-2xl mb-2">{record.icon}</div>
            <p className="text-xs text-gray-400">{record.title}</p>
            <p className="text-lg font-bold neon-text-yellow">{record.value}</p>
            <p className="text-xs text-gray-500 mt-1">
              {new Date(record.date).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
