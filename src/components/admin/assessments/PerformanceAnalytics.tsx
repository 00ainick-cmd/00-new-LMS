"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { PerformanceAnalysis, DifficultyLevel } from "@/types"

interface StudentAnalytics {
  id: string
  userId: string
  moduleId: string
  overallScore: number
  strengthAreas: string[]
  weaknessAreas: string[]
  recommendedTopics: string[]
  difficultyLevel: DifficultyLevel
  questionsAttempted: number
  questionsCorrect: number
  averageTimePerQ: number | null
  lastAnalyzed: string
  user?: {
    firstName: string | null
    lastName: string | null
    email: string
  }
  module?: {
    title: string
    course?: {
      title: string
    }
  }
}

interface PerformanceAnalyticsProps {
  userId?: string
  moduleId?: string
}

export function PerformanceAnalytics({ userId, moduleId }: PerformanceAnalyticsProps) {
  const [analytics, setAnalytics] = useState<StudentAnalytics[]>([])
  const [selectedStudent, setSelectedStudent] = useState<StudentAnalytics | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showRemedialModal, setShowRemedialModal] = useState(false)

  useEffect(() => {
    fetchAnalytics()
  }, [userId, moduleId])

  const fetchAnalytics = async () => {
    setIsLoading(true)
    try {
      let url = "/api/admin/assessments/analytics?"
      if (userId) {
        url += `type=student&userId=${userId}`
      } else if (moduleId) {
        url += `type=module&moduleId=${moduleId}`
      } else {
        url += "type=overview"
      }

      const response = await fetch(url)
      const data = await response.json()
      if (data.success) {
        if (userId || moduleId) {
          setAnalytics(data.data.analytics || data.data)
        }
      }
    } catch (error) {
      console.error("Error fetching analytics:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const requestRemedialContent = async () => {
    if (!selectedStudent) return

    try {
      // This would trigger the AI to generate remedial content
      alert(`Generating remedial content for ${selectedStudent.weaknessAreas.join(", ")}`)
      setShowRemedialModal(false)
    } catch (error) {
      console.error("Error requesting remedial content:", error)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    if (score >= 50) return "text-orange-600"
    return "text-red-600"
  }

  const getScoreBg = (score: number) => {
    if (score >= 90) return "bg-green-100"
    if (score >= 70) return "bg-yellow-100"
    if (score >= 50) return "bg-orange-100"
    return "bg-red-100"
  }

  const getDifficultyIcon = (level: DifficultyLevel) => {
    const icons: Record<DifficultyLevel, string> = {
      BEGINNER: "🌱",
      INTERMEDIATE: "🌿",
      ADVANCED: "🌳",
      EXPERT: "🏆",
    }
    return icons[level]
  }

  return (
    <div className="bg-white border-2 border-gray-300 rounded shadow-md">
      <div className="bg-gray-800 text-white py-3 px-4 font-mono flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">📊</span>
          <span className="font-bold">PERFORMANCE ANALYTICS</span>
        </div>
        <div className="text-xs text-gray-400">
          {analytics.length} records
        </div>
      </div>

      <div className="p-4">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full mx-auto mb-2" />
            <p className="text-sm font-mono text-gray-500">Loading analytics...</p>
          </div>
        ) : analytics.length === 0 ? (
          <div className="text-center py-8 text-gray-500 font-mono">
            <div className="text-3xl mb-2">📈</div>
            <p>No analytics data available</p>
            <p className="text-xs mt-1">Students need to complete assessments first</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Analytics List */}
            <div className="space-y-3">
              {analytics.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedStudent(selectedStudent?.id === item.id ? null : item)}
                  className={`border-2 rounded p-3 cursor-pointer transition-all ${
                    selectedStudent?.id === item.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {item.user && (
                        <div className="text-sm font-mono">
                          <span className="font-bold">
                            {item.user.firstName || item.user.email.split("@")[0]}
                          </span>
                          {item.user.lastName && <span> {item.user.lastName}</span>}
                        </div>
                      )}
                      {item.module && (
                        <span className="text-xs text-gray-500 font-mono">
                          | {item.module.title}
                        </span>
                      )}
                    </div>
                    <div className={`text-2xl font-bold font-mono ${getScoreColor(item.overallScore)}`}>
                      {item.overallScore}%
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-gray-200 rounded overflow-hidden mb-2">
                    <div
                      className={`h-full ${getScoreBg(item.overallScore).replace("bg-", "bg-")}${
                        item.overallScore >= 90 ? " bg-green-500" :
                        item.overallScore >= 70 ? " bg-yellow-500" :
                        item.overallScore >= 50 ? " bg-orange-500" : " bg-red-500"
                      }`}
                      style={{ width: `${item.overallScore}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-gray-500">
                    <span>
                      {item.questionsCorrect}/{item.questionsAttempted} correct
                    </span>
                    <span className="flex items-center gap-1">
                      {getDifficultyIcon(item.difficultyLevel)}
                      {item.difficultyLevel}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed View */}
            {selectedStudent && (
              <div className="border-2 border-gray-200 rounded p-4 bg-gray-50">
                <h4 className="font-mono font-bold text-sm mb-3 flex items-center gap-2">
                  <span>🔍</span> DETAILED ANALYSIS
                </h4>

                {/* Strengths */}
                {selectedStudent.strengthAreas.length > 0 && (
                  <div className="mb-4">
                    <h5 className="text-xs font-mono text-green-700 font-bold mb-2">
                      💪 STRENGTHS
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {(selectedStudent.strengthAreas as string[]).map((area, i) => (
                        <span
                          key={i}
                          className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs font-mono"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Weaknesses */}
                {selectedStudent.weaknessAreas.length > 0 && (
                  <div className="mb-4">
                    <h5 className="text-xs font-mono text-red-700 font-bold mb-2">
                      ⚠️ AREAS FOR IMPROVEMENT
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {(selectedStudent.weaknessAreas as string[]).map((area, i) => (
                        <span
                          key={i}
                          className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-xs font-mono"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                {selectedStudent.recommendedTopics.length > 0 && (
                  <div className="mb-4">
                    <h5 className="text-xs font-mono text-blue-700 font-bold mb-2">
                      📚 RECOMMENDED TOPICS
                    </h5>
                    <ul className="space-y-1">
                      {(selectedStudent.recommendedTopics as string[]).map((topic, i) => (
                        <li key={i} className="text-xs font-mono flex items-center gap-2">
                          <span className="text-blue-500">→</span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Time Analysis */}
                {selectedStudent.averageTimePerQ && (
                  <div className="mb-4">
                    <h5 className="text-xs font-mono text-gray-700 font-bold mb-2">
                      ⏱️ TIME ANALYSIS
                    </h5>
                    <p className="text-xs font-mono text-gray-600">
                      Average time per question: {selectedStudent.averageTimePerQ} seconds
                    </p>
                  </div>
                )}

                {/* Difficulty Recommendation */}
                <div className="mb-4 p-3 bg-white rounded border">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-mono text-gray-700 font-bold">
                        RECOMMENDED DIFFICULTY
                      </h5>
                      <p className="text-sm font-mono font-bold flex items-center gap-2 mt-1">
                        {getDifficultyIcon(selectedStudent.difficultyLevel)}
                        {selectedStudent.difficultyLevel}
                      </p>
                    </div>
                    <Button
                      onClick={() => setShowRemedialModal(true)}
                      className="bg-purple-600 hover:bg-purple-700 font-mono text-xs"
                    >
                      🎯 Generate Remedial
                    </Button>
                  </div>
                </div>

                {/* Last Analyzed */}
                <div className="text-xs text-gray-500 font-mono text-right">
                  Last analyzed: {new Date(selectedStudent.lastAnalyzed).toLocaleString()}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Remedial Content Modal */}
      {showRemedialModal && selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="bg-purple-600 text-white py-3 px-4 font-mono font-bold rounded-t-lg">
              Generate Remedial Content
            </div>
            <div className="p-4 space-y-4">
              <p className="text-sm font-mono text-gray-600">
                The AI agent will generate targeted practice questions for the following weak areas:
              </p>
              <div className="flex flex-wrap gap-1">
                {(selectedStudent.weaknessAreas as string[]).map((area, i) => (
                  <span
                    key={i}
                    className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-mono"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="bg-gray-50 p-3 rounded text-xs font-mono">
                <p className="font-bold mb-1">This will:</p>
                <ul className="space-y-1 text-gray-600">
                  <li>• Identify specific problem areas</li>
                  <li>• Generate 10-20 targeted questions</li>
                  <li>• Adjust difficulty dynamically</li>
                  <li>• Create practice exercises</li>
                </ul>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => setShowRemedialModal(false)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 font-mono"
                >
                  Cancel
                </Button>
                <Button
                  onClick={requestRemedialContent}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 font-mono"
                >
                  🚀 Generate
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
