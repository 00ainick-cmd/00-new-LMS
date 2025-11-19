'use client'

import { TopicStrength } from '@/types/analytics'

interface StrengthsWeaknessesProps {
  data: TopicStrength[]
  suggestions: string[]
}

export default function StrengthsWeaknesses({ data, suggestions }: StrengthsWeaknessesProps) {
  const strengths = data.filter(d => d.status === 'strength')
  const weaknesses = data.filter(d => d.status === 'weakness')
  const average = data.filter(d => d.status === 'average')

  const getBarColor = (status: string) => {
    switch (status) {
      case 'strength': return 'bg-neon-green'
      case 'weakness': return 'bg-neon-red'
      default: return 'bg-neon-yellow'
    }
  }

  const getGlowClass = (status: string) => {
    switch (status) {
      case 'strength': return 'shadow-[0_0_10px_rgba(57,255,20,0.5)]'
      case 'weakness': return 'shadow-[0_0_10px_rgba(255,0,64,0.5)]'
      default: return 'shadow-[0_0_10px_rgba(255,255,0,0.3)]'
    }
  }

  return (
    <div className="arcade-card p-6">
      <h3 className="font-arcade text-sm neon-text-pink mb-6">TOPIC ANALYSIS</h3>

      <div className="space-y-6">
        {/* Strengths */}
        <div>
          <h4 className="text-sm text-neon-green mb-3 flex items-center gap-2">
            <span className="text-lg">💪</span> STRENGTHS
          </h4>
          <div className="space-y-2">
            {strengths.map(topic => (
              <div key={topic.topic} className="flex items-center gap-3">
                <span className="text-xs text-gray-300 w-40 truncate">{topic.topic}</span>
                <div className="flex-1 h-4 bg-arcade-darker rounded overflow-hidden">
                  <div
                    className={`h-full ${getBarColor(topic.status)} ${getGlowClass(topic.status)} transition-all duration-500`}
                    style={{ width: `${topic.score}%` }}
                  />
                </div>
                <span className="text-xs text-neon-green w-12 text-right">{topic.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Average */}
        <div>
          <h4 className="text-sm text-neon-yellow mb-3 flex items-center gap-2">
            <span className="text-lg">📊</span> DEVELOPING
          </h4>
          <div className="space-y-2">
            {average.map(topic => (
              <div key={topic.topic} className="flex items-center gap-3">
                <span className="text-xs text-gray-300 w-40 truncate">{topic.topic}</span>
                <div className="flex-1 h-4 bg-arcade-darker rounded overflow-hidden">
                  <div
                    className={`h-full ${getBarColor(topic.status)} ${getGlowClass(topic.status)} transition-all duration-500`}
                    style={{ width: `${topic.score}%` }}
                  />
                </div>
                <span className="text-xs text-neon-yellow w-12 text-right">{topic.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weaknesses */}
        <div>
          <h4 className="text-sm text-neon-red mb-3 flex items-center gap-2">
            <span className="text-lg">🎯</span> FOCUS AREAS
          </h4>
          <div className="space-y-2">
            {weaknesses.map(topic => (
              <div key={topic.topic} className="flex items-center gap-3">
                <span className="text-xs text-gray-300 w-40 truncate">{topic.topic}</span>
                <div className="flex-1 h-4 bg-arcade-darker rounded overflow-hidden">
                  <div
                    className={`h-full ${getBarColor(topic.status)} ${getGlowClass(topic.status)} transition-all duration-500`}
                    style={{ width: `${topic.score}%` }}
                  />
                </div>
                <span className="text-xs text-neon-red w-12 text-right">{topic.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Improvement Suggestions */}
      <div className="mt-6 pt-6 border-t border-arcade-border">
        <h4 className="text-sm text-neon-cyan mb-3 flex items-center gap-2">
          <span className="text-lg">💡</span> POWER-UPS
        </h4>
        <ul className="space-y-2">
          {suggestions.slice(0, 3).map((suggestion, i) => (
            <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
              <span className="text-neon-cyan">▸</span>
              {suggestion}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
