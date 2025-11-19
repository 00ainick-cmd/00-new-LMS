"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { QuestionBankStats, DifficultyLevel, QuestionStatus } from "@/types"

interface QuestionPool {
  id: string
  name: string
  description: string | null
  moduleId: string
  totalQuestions: number
  module: {
    title: string
    course: {
      title: string
    }
  }
  _count: {
    questions: number
  }
}

interface QuestionBankManagerProps {
  moduleId?: string
}

export function QuestionBankManager({ moduleId }: QuestionBankManagerProps) {
  const [pools, setPools] = useState<QuestionPool[]>([])
  const [selectedPool, setSelectedPool] = useState<string | null>(null)
  const [poolStats, setPoolStats] = useState<QuestionBankStats | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newPoolName, setNewPoolName] = useState("")
  const [newPoolDescription, setNewPoolDescription] = useState("")

  useEffect(() => {
    fetchPools()
  }, [moduleId])

  useEffect(() => {
    if (selectedPool) {
      fetchPoolStats(selectedPool)
    }
  }, [selectedPool])

  const fetchPools = async () => {
    try {
      const url = moduleId
        ? `/api/admin/assessments/question-bank?moduleId=${moduleId}`
        : "/api/admin/assessments/question-bank"
      const response = await fetch(url)
      const data = await response.json()
      if (data.success) {
        setPools(data.data)
      }
    } catch (error) {
      console.error("Error fetching pools:", error)
    }
  }

  const fetchPoolStats = async (poolId: string) => {
    try {
      const response = await fetch(`/api/admin/assessments/question-bank?poolId=${poolId}`)
      const data = await response.json()
      if (data.success) {
        setPoolStats(data.data.stats)
      }
    } catch (error) {
      console.error("Error fetching pool stats:", error)
    }
  }

  const createPool = async () => {
    if (!newPoolName.trim() || !moduleId) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/admin/assessments/question-bank", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_pool",
          moduleId,
          name: newPoolName,
          description: newPoolDescription,
        }),
      })
      const data = await response.json()
      if (data.success) {
        setShowCreateModal(false)
        setNewPoolName("")
        setNewPoolDescription("")
        fetchPools()
      }
    } catch (error) {
      console.error("Error creating pool:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const scheduleMonthlyGeneration = async (poolId: string) => {
    try {
      const response = await fetch("/api/admin/assessments/question-bank", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate_monthly",
          poolId,
          count: 20,
        }),
      })
      const data = await response.json()
      if (data.success) {
        alert(`Monthly generation scheduled: ${data.data.questionsToGenerate} questions`)
      }
    } catch (error) {
      console.error("Error scheduling generation:", error)
    }
  }

  const difficultyColors: Record<string, string> = {
    BEGINNER: "bg-green-100 text-green-800",
    INTERMEDIATE: "bg-yellow-100 text-yellow-800",
    ADVANCED: "bg-orange-100 text-orange-800",
    EXPERT: "bg-red-100 text-red-800",
  }

  const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-500",
    RETIRED: "bg-gray-500",
    PENDING_REVIEW: "bg-yellow-500",
  }

  return (
    <div className="bg-white border-2 border-gray-300 rounded shadow-md">
      <div className="bg-gray-800 text-white py-3 px-4 font-mono flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">📚</span>
          <span className="font-bold">ADAPTIVE QUESTION BANK</span>
        </div>
        {moduleId && (
          <Button
            onClick={() => setShowCreateModal(true)}
            className="bg-green-600 hover:bg-green-700 font-mono text-xs py-1 px-3"
          >
            + NEW POOL
          </Button>
        )}
      </div>

      <div className="p-4">
        {pools.length === 0 ? (
          <div className="text-center py-8 text-gray-500 font-mono">
            <div className="text-3xl mb-2">📭</div>
            <p>No question pools found</p>
            {moduleId && (
              <Button
                onClick={() => setShowCreateModal(true)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 font-mono text-xs"
              >
                Create First Pool
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Pool List */}
            <div className="grid gap-3">
              {pools.map((pool) => (
                <div
                  key={pool.id}
                  onClick={() => setSelectedPool(pool.id === selectedPool ? null : pool.id)}
                  className={`border-2 rounded p-3 cursor-pointer transition-all ${
                    selectedPool === pool.id
                      ? "border-yellow-500 bg-yellow-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-mono font-bold text-sm">{pool.name}</h4>
                      <p className="text-xs text-gray-500 font-mono">
                        {pool.module.course.title} - {pool.module.title}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold font-mono">{pool._count.questions}</div>
                      <div className="text-xs text-gray-500">questions</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pool Statistics */}
            {selectedPool && poolStats && (
              <div className="border-2 border-gray-200 rounded p-4 bg-gray-50">
                <h4 className="font-mono font-bold text-sm mb-3 flex items-center gap-2">
                  <span>📊</span> POOL STATISTICS
                </h4>

                {/* Difficulty Distribution */}
                <div className="mb-4">
                  <h5 className="text-xs font-mono text-gray-600 mb-2">BY DIFFICULTY</h5>
                  <div className="flex gap-2">
                    {Object.entries(poolStats.byDifficulty).map(([level, count]) => (
                      <div
                        key={level}
                        className={`flex-1 text-center py-2 rounded text-xs font-mono ${difficultyColors[level]}`}
                      >
                        <div className="font-bold">{count}</div>
                        <div className="text-[10px]">{level}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status Distribution */}
                <div className="mb-4">
                  <h5 className="text-xs font-mono text-gray-600 mb-2">BY STATUS</h5>
                  <div className="flex gap-2">
                    {Object.entries(poolStats.byStatus).map(([status, count]) => (
                      <div key={status} className="flex items-center gap-2 text-xs font-mono">
                        <div className={`w-3 h-3 rounded-full ${statusColors[status]}`} />
                        <span>{status}: {count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-white p-2 rounded border text-center">
                    <div className="text-lg font-bold font-mono">
                      {Math.round(poolStats.averageCorrectRate)}%
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono">Avg Correct</div>
                  </div>
                  <div className="bg-white p-2 rounded border text-center">
                    <div className="text-lg font-bold font-mono text-orange-600">
                      {poolStats.questionsNeedingRetirement}
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono">Need Retirement</div>
                  </div>
                  <div className="bg-white p-2 rounded border text-center">
                    <div className="text-lg font-bold font-mono text-blue-600">
                      {poolStats.questionsNeedingGeneration}
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono">Need Generation</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => scheduleMonthlyGeneration(selectedPool)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 font-mono text-xs"
                  >
                    🔄 GENERATE NEW
                  </Button>
                  <Button className="flex-1 bg-orange-600 hover:bg-orange-700 font-mono text-xs">
                    🗑️ RETIRE OLD
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create Pool Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="bg-gray-800 text-white py-3 px-4 font-mono font-bold rounded-t-lg">
              Create Question Pool
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-mono font-bold text-gray-700 mb-1">
                  Pool Name
                </label>
                <input
                  type="text"
                  value={newPoolName}
                  onChange={(e) => setNewPoolName(e.target.value)}
                  placeholder="e.g., JavaScript Fundamentals"
                  className="w-full border-2 border-gray-300 rounded p-2 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-mono font-bold text-gray-700 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  value={newPoolDescription}
                  onChange={(e) => setNewPoolDescription(e.target.value)}
                  placeholder="Brief description of this question pool..."
                  rows={3}
                  className="w-full border-2 border-gray-300 rounded p-2 font-mono text-sm"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 font-mono"
                >
                  Cancel
                </Button>
                <Button
                  onClick={createPool}
                  disabled={!newPoolName.trim() || isLoading}
                  className="flex-1 bg-green-600 hover:bg-green-700 font-mono"
                >
                  {isLoading ? "Creating..." : "Create Pool"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
