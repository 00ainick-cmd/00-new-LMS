'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

// Quality Control Badge Component
function QCBadge({ status, certified }: { status: string; certified?: boolean }) {
  if (certified) {
    return (
      <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 border-2 border-green-600 rounded text-green-700 dark:text-green-400 font-bold text-xs uppercase tracking-wider transform -rotate-2">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        CERTIFIED
      </div>
    )
  }

  const statusConfig: Record<string, { bg: string; border: string; text: string; label: string }> = {
    PENDING: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', border: 'border-yellow-600', text: 'text-yellow-700 dark:text-yellow-400', label: 'AWAITING REVIEW' },
    IN_REVIEW: { bg: 'bg-blue-100 dark:bg-blue-900/30', border: 'border-blue-600', text: 'text-blue-700 dark:text-blue-400', label: 'UNDER INSPECTION' },
    APPROVED: { bg: 'bg-green-100 dark:bg-green-900/30', border: 'border-green-600', text: 'text-green-700 dark:text-green-400', label: 'APPROVED' },
    REJECTED: { bg: 'bg-red-100 dark:bg-red-900/30', border: 'border-red-600', text: 'text-red-700 dark:text-red-400', label: 'REJECTED' },
    NEEDS_REVISION: { bg: 'bg-orange-100 dark:bg-orange-900/30', border: 'border-orange-600', text: 'text-orange-700 dark:text-orange-400', label: 'REVISION REQUIRED' }
  }

  const config = statusConfig[status] || statusConfig.PENDING

  return (
    <div className={`inline-flex items-center px-3 py-1 ${config.bg} border-2 ${config.border} rounded ${config.text} font-bold text-xs uppercase tracking-wider`}>
      {config.label}
    </div>
  )
}

// Priority Indicator
function PriorityIndicator({ priority }: { priority: string }) {
  const config: Record<string, { color: string; icon: string }> = {
    CRITICAL: { color: 'text-red-600', icon: '!!!' },
    HIGH: { color: 'text-orange-500', icon: '!!' },
    MEDIUM: { color: 'text-yellow-500', icon: '!' },
    LOW: { color: 'text-gray-400', icon: '-' }
  }

  const { color, icon } = config[priority] || config.MEDIUM

  return (
    <span className={`font-mono font-bold ${color}`} title={`Priority: ${priority}`}>
      {icon}
    </span>
  )
}

// Trigger Type Badge
function TriggerBadge({ type }: { type: string }) {
  const config: Record<string, { bg: string; icon: string; label: string }> = {
    NEW_CONTENT: { bg: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300', icon: '📄', label: 'New Content' },
    LOW_PERFORMANCE: { bg: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300', icon: '📉', label: 'Low Performance' },
    CONTENT_AGE: { bg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300', icon: '📅', label: 'Content Age' },
    REGULATION_CHANGE: { bg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300', icon: '⚖️', label: 'Regulation Change' },
    INDUSTRY_UPDATE: { bg: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300', icon: '🔧', label: 'Industry Update' },
    MANUAL_REQUEST: { bg: 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300', icon: '✋', label: 'Manual Request' },
    STUDENT_FEEDBACK: { bg: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300', icon: '💬', label: 'Student Feedback' }
  }

  const { bg, icon, label } = config[type] || config.MANUAL_REQUEST

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${bg}`}>
      <span>{icon}</span>
      {label}
    </span>
  )
}

// Clipboard Card Component
function ClipboardCard({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="relative bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-200 dark:border-amber-800 rounded-lg shadow-md">
      {/* Clipboard clip */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-gray-400 dark:bg-gray-600 rounded-t-lg border-2 border-gray-500 dark:border-gray-500">
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-3 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>

      {/* Title */}
      <div className="pt-6 px-4 pb-2 border-b border-amber-200 dark:border-amber-800">
        <h3 className="font-bold text-sm uppercase tracking-wider text-amber-800 dark:text-amber-200">{title}</h3>
      </div>

      {/* Content */}
      <div className="p-4">
        {children}
      </div>
    </div>
  )
}

// Inspection Stamp Component
function InspectionStamp({ date, inspector }: { date: string; inspector?: string }) {
  return (
    <div className="inline-block p-2 border-2 border-red-400 rounded-lg rotate-[-5deg] opacity-80">
      <div className="text-red-500 text-xs font-bold uppercase text-center">
        <div className="border-b border-red-400 pb-1 mb-1">INSPECTED</div>
        <div className="text-[10px]">{date}</div>
        {inspector && <div className="text-[10px]">{inspector}</div>}
      </div>
    </div>
  )
}

export default function ReviewDashboard() {
  const [reviews, setReviews] = useState<any[]>([])
  const [analytics, setAnalytics] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState({ status: '', priority: '', triggerType: '' })

  useEffect(() => {
    fetchReviews()
  }, [filter])

  const fetchReviews = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filter.status) params.set('status', filter.status)
      if (filter.priority) params.set('priority', filter.priority)
      if (filter.triggerType) params.set('triggerType', filter.triggerType)

      const response = await fetch(`/api/admin/reviews?${params}`)
      const data = await response.json()

      if (data.success) {
        setReviews(data.data)
        setAnalytics(data.analytics)
      }
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                  <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Content Review Pipeline</h1>
                  <p className="text-sm text-muted-foreground">Quality Assurance & Continuous Improvement</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/admin/review/triggers">
                <Button variant="outline" size="sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Configure Triggers
                </Button>
              </Link>
              <Link href="/admin/review/ab-tests">
                <Button variant="outline" size="sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  A/B Tests
                </Button>
              </Link>
              <Button>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Review
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Analytics Overview */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <ClipboardCard title="Review Queue">
              <div className="text-3xl font-bold text-amber-800 dark:text-amber-200">{analytics.total}</div>
              <div className="text-sm text-amber-600 dark:text-amber-400">Total Reviews</div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-yellow-600">{analytics.byStatus.pending}</span> Pending
                </div>
                <div>
                  <span className="text-blue-600">{analytics.byStatus.inReview}</span> In Review
                </div>
              </div>
            </ClipboardCard>

            <ClipboardCard title="Priority Breakdown">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs">Critical</span>
                  <span className="font-bold text-red-600">{analytics.byPriority.critical}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs">High</span>
                  <span className="font-bold text-orange-500">{analytics.byPriority.high}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs">Medium</span>
                  <span className="font-bold text-yellow-500">{analytics.byPriority.medium}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs">Low</span>
                  <span className="font-bold text-gray-400">{analytics.byPriority.low}</span>
                </div>
              </div>
            </ClipboardCard>

            <ClipboardCard title="Completion Rate">
              <div className="text-3xl font-bold text-green-600">
                {analytics.total > 0
                  ? Math.round(((analytics.byStatus.approved) / analytics.total) * 100)
                  : 0}%
              </div>
              <div className="text-sm text-amber-600 dark:text-amber-400">Approved</div>
              <div className="mt-2 text-xs">
                <span className="text-green-600">{analytics.byStatus.approved}</span> Certified
              </div>
            </ClipboardCard>

            <ClipboardCard title="Requires Action">
              <div className="text-3xl font-bold text-orange-600">
                {analytics.byStatus.needsRevision + analytics.byStatus.rejected}
              </div>
              <div className="text-sm text-amber-600 dark:text-amber-400">Items</div>
              <div className="mt-2 text-xs">
                <span className="text-orange-600">{analytics.byStatus.needsRevision}</span> Revisions Needed
              </div>
            </ClipboardCard>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div>
              <label className="block text-xs font-medium mb-1 text-muted-foreground">Status</label>
              <select
                className="px-3 py-1.5 bg-background border rounded text-sm"
                value={filter.status}
                onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              >
                <option value="">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="IN_REVIEW">In Review</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
                <option value="NEEDS_REVISION">Needs Revision</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1 text-muted-foreground">Priority</label>
              <select
                className="px-3 py-1.5 bg-background border rounded text-sm"
                value={filter.priority}
                onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
              >
                <option value="">All Priorities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1 text-muted-foreground">Trigger Type</label>
              <select
                className="px-3 py-1.5 bg-background border rounded text-sm"
                value={filter.triggerType}
                onChange={(e) => setFilter({ ...filter, triggerType: e.target.value })}
              >
                <option value="">All Triggers</option>
                <option value="NEW_CONTENT">New Content</option>
                <option value="LOW_PERFORMANCE">Low Performance</option>
                <option value="CONTENT_AGE">Content Age</option>
                <option value="REGULATION_CHANGE">Regulation Change</option>
                <option value="INDUSTRY_UPDATE">Industry Update</option>
                <option value="STUDENT_FEEDBACK">Student Feedback</option>
              </select>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setFilter({ status: '', priority: '', triggerType: '' })}>
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Review List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading reviews...</p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-muted-foreground">No reviews found</p>
            </div>
          ) : (
            reviews.map((review) => (
              <Link key={review.id} href={`/admin/review/${review.id}`}>
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:border-amber-400 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <PriorityIndicator priority={review.priority} />
                        <h3 className="font-semibold">{review.module?.title || 'Unknown Module'}</h3>
                        <QCBadge
                          status={review.status}
                          certified={review.part145Reviews?.some((r: any) => r.certified)}
                        />
                      </div>

                      <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
                        <span>{review.module?.course?.title}</span>
                        <span>•</span>
                        <TriggerBadge type={review.triggerType} />
                      </div>

                      {review.triggerReason && (
                        <p className="text-sm text-muted-foreground mb-2">{review.triggerReason}</p>
                      )}

                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Created: {new Date(review.createdAt).toLocaleDateString()}</span>
                        {review.dueDate && (
                          <span className="text-orange-500">
                            Due: {new Date(review.dueDate).toLocaleDateString()}
                          </span>
                        )}
                        {review._count && (
                          <>
                            <span>{review._count.part145Reviews} Part 145 Reviews</span>
                            <span>{review._count.contentVariants} Variants</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {review.part145Reviews?.some((r: any) => r.certified) && (
                        <InspectionStamp
                          date={new Date(review.part145Reviews.find((r: any) => r.certified)?.certificationDate).toLocaleDateString()}
                          inspector={review.part145Reviews.find((r: any) => r.certified)?.reviewer?.lastName}
                        />
                      )}
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
