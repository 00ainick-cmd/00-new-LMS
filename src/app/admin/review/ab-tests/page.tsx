'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

// Test Status Badge
function TestStatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string }> = {
    DRAFT: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-600 dark:text-gray-400' },
    RUNNING: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-600 dark:text-green-400' },
    PAUSED: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-600 dark:text-yellow-400' },
    COMPLETED: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400' },
    ARCHIVED: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-400' }
  }

  const { bg, text } = config[status] || config.DRAFT

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${bg} ${text}`}>
      {status === 'RUNNING' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1 animate-pulse"></span>}
      {status}
    </span>
  )
}

// Winner Badge
function WinnerBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded text-xs font-bold">
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      WINNER
    </span>
  )
}

// Progress Bar
function ProgressBar({ current, target, label }: { current: number; target: number; label?: string }) {
  const percentage = Math.min((current / target) * 100, 100)

  return (
    <div>
      {label && (
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted-foreground">{label}</span>
          <span>{current}/{target}</span>
        </div>
      )}
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            percentage >= 100 ? 'bg-green-500' : 'bg-amber-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Variant Card
function VariantCard({ variant, isControl, isWinner }: { variant: any; isControl: boolean; isWinner: boolean }) {
  return (
    <div className={`p-4 rounded-lg border ${
      isWinner
        ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20'
        : isControl
          ? 'border-blue-300 bg-blue-50 dark:bg-blue-900/20'
          : 'border-gray-200 dark:border-gray-700'
    }`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="font-medium">{variant.name}</span>
          {isControl && (
            <span className="text-xs text-blue-600 dark:text-blue-400">(Control)</span>
          )}
        </div>
        {isWinner && <WinnerBadge />}
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-muted-foreground">Sample Size</span>
          <div className="font-medium">{variant.sampleSize || 0}</div>
        </div>
        <div>
          <span className="text-muted-foreground">Completion Rate</span>
          <div className="font-medium">{(variant.completionRate || 0).toFixed(1)}%</div>
        </div>
        <div>
          <span className="text-muted-foreground">Avg Score</span>
          <div className="font-medium">{variant.avgScore?.toFixed(1) || 'N/A'}</div>
        </div>
        <div>
          <span className="text-muted-foreground">Avg Time</span>
          <div className="font-medium">{variant.avgTimeSpent ? `${Math.round(variant.avgTimeSpent / 60)}m` : 'N/A'}</div>
        </div>
      </div>
    </div>
  )
}

// Create Test Modal
function CreateTestModal({ isOpen, onClose, onCreated }: { isOpen: boolean; onClose: () => void; onCreated: () => void }) {
  const [form, setForm] = useState({
    moduleId: '',
    name: '',
    description: '',
    hypothesis: '',
    testType: 'explanation',
    targetMetric: 'completion_rate',
    minSampleSize: 100,
    autoAdopt: true,
    variants: [
      { name: 'Control', description: '', content: {} },
      { name: 'Variant A', description: '', content: {} }
    ]
  })
  const [submitting, setSubmitting] = useState(false)

  const addVariant = () => {
    const letter = String.fromCharCode(65 + form.variants.length - 1) // A, B, C...
    setForm({
      ...form,
      variants: [...form.variants, { name: `Variant ${letter}`, description: '', content: {} }]
    })
  }

  const removeVariant = (index: number) => {
    if (form.variants.length <= 2) return
    setForm({
      ...form,
      variants: form.variants.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch('/api/admin/ab-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      if (response.ok) {
        onCreated()
        onClose()
        setForm({
          moduleId: '',
          name: '',
          description: '',
          hypothesis: '',
          testType: 'explanation',
          targetMetric: 'completion_rate',
          minSampleSize: 100,
          autoAdopt: true,
          variants: [
            { name: 'Control', description: '', content: {} },
            { name: 'Variant A', description: '', content: {} }
          ]
        })
      }
    } catch (error) {
      console.error('Error creating test:', error)
    }

    setSubmitting(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Create A/B Test</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Module ID</label>
            <input
              type="text"
              className="w-full px-3 py-2 bg-background border rounded text-sm"
              value={form.moduleId}
              onChange={(e) => setForm({ ...form, moduleId: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Test Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 bg-background border rounded text-sm"
              placeholder="e.g., Simplified Explanation Test"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Hypothesis</label>
            <textarea
              className="w-full px-3 py-2 bg-background border rounded text-sm"
              rows={2}
              placeholder="e.g., Simplified explanations will improve completion rates by 15%"
              value={form.hypothesis}
              onChange={(e) => setForm({ ...form, hypothesis: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Test Type</label>
              <select
                className="w-full px-3 py-2 bg-background border rounded text-sm"
                value={form.testType}
                onChange={(e) => setForm({ ...form, testType: e.target.value })}
              >
                <option value="explanation">Explanation</option>
                <option value="game_style">Game Style</option>
                <option value="assessment">Assessment</option>
                <option value="difficulty">Difficulty Curve</option>
                <option value="simulation">Simulation</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Target Metric</label>
              <select
                className="w-full px-3 py-2 bg-background border rounded text-sm"
                value={form.targetMetric}
                onChange={(e) => setForm({ ...form, targetMetric: e.target.value })}
              >
                <option value="completion_rate">Completion Rate</option>
                <option value="score">Score</option>
                <option value="time_to_complete">Time to Complete</option>
                <option value="engagement">Engagement</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Min Sample Size</label>
            <input
              type="number"
              className="w-full px-3 py-2 bg-background border rounded text-sm"
              value={form.minSampleSize}
              onChange={(e) => setForm({ ...form, minSampleSize: parseInt(e.target.value) })}
              min={10}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoAdopt"
              checked={form.autoAdopt}
              onChange={(e) => setForm({ ...form, autoAdopt: e.target.checked })}
            />
            <label htmlFor="autoAdopt" className="text-sm">Auto-adopt winning version</label>
          </div>

          {/* Variants */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Variants</label>
              <Button type="button" variant="outline" size="sm" onClick={addVariant}>
                Add Variant
              </Button>
            </div>
            <div className="space-y-3">
              {form.variants.map((variant, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <input
                      type="text"
                      className="px-2 py-1 bg-background border rounded text-sm font-medium"
                      value={variant.name}
                      onChange={(e) => {
                        const newVariants = [...form.variants]
                        newVariants[index].name = e.target.value
                        setForm({ ...form, variants: newVariants })
                      }}
                    />
                    {index > 1 && (
                      <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        className="text-red-500 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    className="w-full px-2 py-1 bg-background border rounded text-sm"
                    placeholder="Description"
                    value={variant.description}
                    onChange={(e) => {
                      const newVariants = [...form.variants]
                      newVariants[index].description = e.target.value
                      setForm({ ...form, variants: newVariants })
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Test'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function ABTestsPage() {
  const [tests, setTests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [filter, setFilter] = useState('')

  useEffect(() => {
    fetchTests()
  }, [filter])

  const fetchTests = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filter) params.set('status', filter)

      const response = await fetch(`/api/admin/ab-tests?${params}`)
      const data = await response.json()

      if (data.success) {
        setTests(data.data)
      }
    } catch (error) {
      console.error('Error fetching tests:', error)
    }
    setLoading(false)
  }

  const handleTestAction = async (testId: string, action: string) => {
    try {
      const response = await fetch('/api/admin/ab-tests', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: testId, action })
      })

      if (response.ok) {
        fetchTests()
      }
    } catch (error) {
      console.error('Error updating test:', error)
    }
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  A/B Testing Framework
                </h1>
                <p className="text-sm text-muted-foreground">Test content variations and auto-adopt winners</p>
              </div>
            </div>
            <Button onClick={() => setShowCreateModal(true)}>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Test
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {['', 'DRAFT', 'RUNNING', 'PAUSED', 'COMPLETED'].map((status) => (
            <Button
              key={status || 'all'}
              variant={filter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(status)}
            >
              {status || 'All'}
            </Button>
          ))}
        </div>

        {/* Tests Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
          </div>
        ) : tests.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-muted-foreground mb-4">No A/B tests found</p>
            <Button onClick={() => setShowCreateModal(true)}>Create Your First Test</Button>
          </div>
        ) : (
          <div className="space-y-6">
            {tests.map((test) => (
              <div key={test.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                {/* Test Header */}
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-lg">{test.name}</h3>
                        <TestStatusBadge status={test.status} />
                      </div>
                      <p className="text-sm text-muted-foreground">{test.module?.title}</p>
                      {test.hypothesis && (
                        <p className="text-sm text-muted-foreground mt-1 italic">"{test.hypothesis}"</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {test.status === 'DRAFT' && (
                        <Button size="sm" onClick={() => handleTestAction(test.id, 'start')}>
                          Start Test
                        </Button>
                      )}
                      {test.status === 'RUNNING' && (
                        <>
                          <Button variant="outline" size="sm" onClick={() => handleTestAction(test.id, 'pause')}>
                            Pause
                          </Button>
                          <Button size="sm" onClick={() => handleTestAction(test.id, 'complete')}>
                            Complete
                          </Button>
                        </>
                      )}
                      {test.status === 'PAUSED' && (
                        <Button size="sm" onClick={() => handleTestAction(test.id, 'start')}>
                          Resume
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Test Meta */}
                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span>Type: {test.testType}</span>
                    <span>Metric: {test.targetMetric.replace('_', ' ')}</span>
                    <span>Confidence: {(test.confidenceLevel * 100).toFixed(0)}%</span>
                    {test.autoAdopt && <span className="text-green-600">Auto-adopt</span>}
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <ProgressBar
                      current={test.totalSampleSize || 0}
                      target={test.minSampleSize}
                      label="Sample Size Progress"
                    />
                  </div>
                </div>

                {/* Variants */}
                <div className="p-4">
                  <h4 className="text-sm font-medium mb-3">Variants</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {test.variants?.map((variant: any) => (
                      <VariantCard
                        key={variant.id}
                        variant={variant}
                        isControl={variant.isControl}
                        isWinner={variant.isWinner || test.winningVariant === variant.id}
                      />
                    ))}
                  </div>
                </div>

                {/* Results Summary (if completed) */}
                {test.status === 'COMPLETED' && test.resultsSummary && (
                  <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-medium mb-2">Results Summary</h4>
                    <div className="flex items-center gap-4">
                      {test.winningVariant && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Winner: </span>
                          <span className="font-bold">
                            {test.variants?.find((v: any) => v.id === test.winningVariant)?.name}
                          </span>
                        </div>
                      )}
                      {test.isStatisticallySignificant && (
                        <span className="text-xs text-green-600">Statistically Significant</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Test Modal */}
      <CreateTestModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreated={fetchTests}
      />
    </div>
  )
}
