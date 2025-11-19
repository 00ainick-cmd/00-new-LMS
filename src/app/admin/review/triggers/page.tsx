'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

// Default trigger configurations
const defaultTriggers = [
  {
    id: '1',
    name: 'New Content Submission',
    triggerType: 'NEW_CONTENT',
    isActive: true,
    priority: 'HIGH',
    conditions: { autoTrigger: true },
    description: 'Automatically flag new content for review before publication'
  },
  {
    id: '2',
    name: 'Low Performance Alert',
    triggerType: 'LOW_PERFORMANCE',
    isActive: true,
    priority: 'HIGH',
    conditions: { completionRateThreshold: 60, scoreThreshold: 65 },
    description: 'Trigger when module completion rate < 60% or avg score < 65%'
  },
  {
    id: '3',
    name: 'Content Age Review',
    triggerType: 'CONTENT_AGE',
    isActive: true,
    priority: 'MEDIUM',
    conditions: { ageInDays: 180 },
    description: 'Flag content older than 6 months for freshness review'
  },
  {
    id: '4',
    name: 'Regulation Update',
    triggerType: 'REGULATION_CHANGE',
    isActive: true,
    priority: 'CRITICAL',
    conditions: { manualCheck: true },
    description: 'Alert when FAA/EASA regulations are updated'
  },
  {
    id: '5',
    name: 'Industry Advisory',
    triggerType: 'INDUSTRY_UPDATE',
    isActive: true,
    priority: 'HIGH',
    conditions: { watchKeywords: ['service bulletin', 'airworthiness directive', 'safety alert'] },
    description: 'Monitor for new ADs, service bulletins, and safety alerts'
  },
  {
    id: '6',
    name: 'Student Feedback Threshold',
    triggerType: 'STUDENT_FEEDBACK',
    isActive: true,
    priority: 'MEDIUM',
    conditions: { confusionReports: 5, difficultyRating: 4, timeframe: 30 },
    description: 'Trigger after 5 confusion reports or avg difficulty > 4 in 30 days'
  }
]

// Trigger Type Icon
function TriggerIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    NEW_CONTENT: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    LOW_PERFORMANCE: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    ),
    CONTENT_AGE: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    REGULATION_CHANGE: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    INDUSTRY_UPDATE: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    STUDENT_FEEDBACK: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    )
  }

  return <span className="text-amber-600">{icons[type] || icons.NEW_CONTENT}</span>
}

// Priority Badge
function PriorityBadge({ priority }: { priority: string }) {
  const config: Record<string, string> = {
    CRITICAL: 'bg-red-100 text-red-700 border-red-300',
    HIGH: 'bg-orange-100 text-orange-700 border-orange-300',
    MEDIUM: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    LOW: 'bg-gray-100 text-gray-600 border-gray-300'
  }

  return (
    <span className={`px-2 py-0.5 rounded border text-xs font-medium ${config[priority] || config.MEDIUM}`}>
      {priority}
    </span>
  )
}

export default function TriggersPage() {
  const [triggers, setTriggers] = useState(defaultTriggers)

  const toggleTrigger = (id: string) => {
    setTriggers(triggers.map(t =>
      t.id === id ? { ...t, isActive: !t.isActive } : t
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin/review" className="text-muted-foreground hover:text-foreground">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Review Trigger Configuration
                </h1>
                <p className="text-sm text-muted-foreground">Configure automated review triggers</p>
              </div>
            </div>
            <Button>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Trigger
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Info Banner */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 mb-8">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="font-medium text-amber-800 dark:text-amber-200">Automated Review Triggers</h3>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                These triggers automatically create content reviews when specific conditions are met.
                Critical and high-priority triggers will notify administrators immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Triggers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {triggers.map((trigger) => (
            <div
              key={trigger.id}
              className={`bg-white dark:bg-gray-800 rounded-lg border p-4 transition-all ${
                trigger.isActive
                  ? 'border-gray-200 dark:border-gray-700'
                  : 'border-gray-200 dark:border-gray-700 opacity-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                    <TriggerIcon type={trigger.triggerType} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{trigger.name}</h3>
                      <PriorityBadge priority={trigger.priority} />
                    </div>
                    <p className="text-sm text-muted-foreground">{trigger.description}</p>

                    {/* Conditions */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {Object.entries(trigger.conditions).map(([key, value]) => (
                        <span
                          key={key}
                          className="inline-flex items-center px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs"
                        >
                          {key}: {Array.isArray(value) ? value.length : String(value)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Toggle */}
                <button
                  onClick={() => toggleTrigger(trigger.id)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    trigger.isActive ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      trigger.isActive ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Save Changes */}
        <div className="mt-8 flex justify-end gap-3">
          <Button variant="outline">Reset to Defaults</Button>
          <Button>Save Configuration</Button>
        </div>
      </div>
    </div>
  )
}
