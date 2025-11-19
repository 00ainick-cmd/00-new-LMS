'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

// Rating Stars Component
function RatingStars({ value, onChange, label, description }: {
  value: number
  onChange: (v: number) => void
  label: string
  description?: string
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">{label}</label>
        <span className="text-xs text-muted-foreground">{value}/5</span>
      </div>
      {description && (
        <p className="text-xs text-muted-foreground mb-1">{description}</p>
      )}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`w-8 h-8 rounded transition-colors ${
              star <= value
                ? 'bg-amber-400 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
            } hover:bg-amber-300`}
          >
            {star <= value ? '★' : '☆'}
          </button>
        ))}
      </div>
    </div>
  )
}

// Certification Stamp Component
function CertificationStamp({ certified, score, date }: { certified: boolean; score: number; date?: string }) {
  if (!certified) {
    return (
      <div className="inline-flex flex-col items-center p-4 border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
        <div className="text-gray-400 text-xs font-bold uppercase text-center">
          <div className="text-2xl mb-1">○</div>
          <div>NOT CERTIFIED</div>
          <div className="text-lg font-bold">{score}/5</div>
        </div>
      </div>
    )
  }

  return (
    <div className="inline-flex flex-col items-center p-4 border-4 border-green-500 rounded-lg bg-green-50 dark:bg-green-900/20 rotate-[-3deg]">
      <div className="text-green-600 dark:text-green-400 text-xs font-bold uppercase text-center">
        <svg className="w-8 h-8 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        <div className="text-lg">PART 145</div>
        <div>CERTIFIED</div>
        <div className="text-lg font-bold">{score}/5</div>
        {date && <div className="text-[10px] mt-1">{date}</div>}
      </div>
    </div>
  )
}

// Status Badge
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    IN_REVIEW: 'bg-blue-100 text-blue-800 border-blue-300',
    APPROVED: 'bg-green-100 text-green-800 border-green-300',
    REJECTED: 'bg-red-100 text-red-800 border-red-300',
    NEEDS_REVISION: 'bg-orange-100 text-orange-800 border-orange-300'
  }

  return (
    <span className={`px-3 py-1 rounded border font-medium text-sm ${config[status] || config.PENDING}`}>
      {status.replace('_', ' ')}
    </span>
  )
}

export default function ReviewDetailPage() {
  const params = useParams()
  const router = useRouter()
  const reviewId = params.id as string

  const [review, setReview] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Part 145 Review Form State
  const [part145Form, setPart145Form] = useState({
    shopFloorRelevance: 0,
    technicalAccuracy: 0,
    practicalApplicability: 0,
    safetyCompliance: 0,
    toolAvailability: 0,
    realWorldScenarios: 0,
    findings: '',
    recommendations: '',
    requiredActions: '',
    comments: ''
  })

  useEffect(() => {
    fetchReview()
  }, [reviewId])

  const fetchReview = async () => {
    try {
      const response = await fetch(`/api/admin/reviews?id=${reviewId}`)
      const data = await response.json()

      if (data.success && data.data.length > 0) {
        setReview(data.data[0])
      }
    } catch (error) {
      console.error('Error fetching review:', error)
    }
    setLoading(false)
  }

  const handleStatusChange = async (newStatus: string) => {
    try {
      const response = await fetch('/api/admin/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: reviewId,
          status: newStatus,
          ...(newStatus === 'APPROVED' ? { completedAt: new Date().toISOString() } : {})
        })
      })

      if (response.ok) {
        fetchReview()
      }
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const handlePart145Submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch('/api/admin/reviews/part145', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentReviewId: reviewId,
          reviewerId: 'current-user-id', // TODO: Get from auth
          ...part145Form,
          findings: part145Form.findings ? part145Form.findings.split('\n').filter(Boolean) : [],
          recommendations: part145Form.recommendations ? part145Form.recommendations.split('\n').filter(Boolean) : [],
          requiredActions: part145Form.requiredActions ? part145Form.requiredActions.split('\n').filter(Boolean) : []
        })
      })

      if (response.ok) {
        fetchReview()
        // Reset form
        setPart145Form({
          shopFloorRelevance: 0,
          technicalAccuracy: 0,
          practicalApplicability: 0,
          safetyCompliance: 0,
          toolAvailability: 0,
          realWorldScenarios: 0,
          findings: '',
          recommendations: '',
          requiredActions: '',
          comments: ''
        })
      }
    } catch (error) {
      console.error('Error submitting Part 145 review:', error)
    }

    setSubmitting(false)
  }

  const calculateOverallScore = () => {
    const scores = [
      part145Form.shopFloorRelevance,
      part145Form.technicalAccuracy,
      part145Form.practicalApplicability,
      part145Form.safetyCompliance,
      part145Form.toolAvailability,
      part145Form.realWorldScenarios
    ]
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  }

  const willBeCertified = () => {
    return [
      part145Form.shopFloorRelevance,
      part145Form.technicalAccuracy,
      part145Form.practicalApplicability,
      part145Form.safetyCompliance,
      part145Form.toolAvailability,
      part145Form.realWorldScenarios
    ].every(score => score >= 4)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    )
  }

  if (!review) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold mb-2">Review Not Found</h1>
          <Link href="/admin/review">
            <Button>Back to Reviews</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/admin/review" className="text-muted-foreground hover:text-foreground">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold">{review.module?.title}</h1>
                <StatusBadge status={review.status} />
              </div>
              <p className="text-sm text-muted-foreground">
                {review.module?.course?.title} • Review ID: {review.id.slice(0, 8)}
              </p>
            </div>
          </div>

          {/* Status Actions */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground mr-2">Change Status:</span>
            {['IN_REVIEW', 'NEEDS_REVISION', 'APPROVED', 'REJECTED'].map((status) => (
              <Button
                key={status}
                variant={review.status === status ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleStatusChange(status)}
                disabled={review.status === status}
              >
                {status.replace('_', ' ')}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Review Details */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Review Details
              </h2>

              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Trigger Type</dt>
                  <dd className="font-medium">{review.triggerType.replace('_', ' ')}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Priority</dt>
                  <dd className="font-medium">{review.priority}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Trigger Reason</dt>
                  <dd className="font-medium">{review.triggerReason || 'N/A'}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Created</dt>
                  <dd className="font-medium">{new Date(review.createdAt).toLocaleString()}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Due Date</dt>
                  <dd className="font-medium">{review.dueDate ? new Date(review.dueDate).toLocaleDateString() : 'N/A'}</dd>
                </div>
              </dl>

              {review.performanceData && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-sm font-medium mb-2">Performance Data</h3>
                  <pre className="text-xs bg-gray-100 dark:bg-gray-900 p-3 rounded overflow-x-auto">
                    {JSON.stringify(review.performanceData, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            {/* Part 145 Review Form */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Part 145 Expert Review
              </h2>

              <form onSubmit={handlePart145Submit} className="space-y-6">
                {/* Validation Criteria */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <RatingStars
                    label="Shop Floor Relevance"
                    description="Does this content apply to actual maintenance scenarios?"
                    value={part145Form.shopFloorRelevance}
                    onChange={(v) => setPart145Form({ ...part145Form, shopFloorRelevance: v })}
                  />
                  <RatingStars
                    label="Technical Accuracy"
                    description="Are procedures and specifications correct?"
                    value={part145Form.technicalAccuracy}
                    onChange={(v) => setPart145Form({ ...part145Form, technicalAccuracy: v })}
                  />
                  <RatingStars
                    label="Practical Applicability"
                    description="Can students apply this knowledge immediately?"
                    value={part145Form.practicalApplicability}
                    onChange={(v) => setPart145Form({ ...part145Form, practicalApplicability: v })}
                  />
                  <RatingStars
                    label="Safety Compliance"
                    description="Does content meet all safety requirements?"
                    value={part145Form.safetyCompliance}
                    onChange={(v) => setPart145Form({ ...part145Form, safetyCompliance: v })}
                  />
                  <RatingStars
                    label="Tool Availability"
                    description="Are referenced tools commonly available?"
                    value={part145Form.toolAvailability}
                    onChange={(v) => setPart145Form({ ...part145Form, toolAvailability: v })}
                  />
                  <RatingStars
                    label="Real-World Scenarios"
                    description="Are examples based on actual cases?"
                    value={part145Form.realWorldScenarios}
                    onChange={(v) => setPart145Form({ ...part145Form, realWorldScenarios: v })}
                  />
                </div>

                {/* Preview Certification */}
                <div className="flex justify-center py-4 border-t border-b border-gray-200 dark:border-gray-700">
                  <CertificationStamp
                    certified={willBeCertified()}
                    score={calculateOverallScore()}
                  />
                </div>

                {/* Findings & Recommendations */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Findings (one per line)</label>
                    <textarea
                      className="w-full px-3 py-2 bg-background border rounded text-sm"
                      rows={3}
                      placeholder="Document any issues or concerns..."
                      value={part145Form.findings}
                      onChange={(e) => setPart145Form({ ...part145Form, findings: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Recommendations (one per line)</label>
                    <textarea
                      className="w-full px-3 py-2 bg-background border rounded text-sm"
                      rows={3}
                      placeholder="Suggest improvements..."
                      value={part145Form.recommendations}
                      onChange={(e) => setPart145Form({ ...part145Form, recommendations: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Required Actions (one per line)</label>
                    <textarea
                      className="w-full px-3 py-2 bg-background border rounded text-sm"
                      rows={3}
                      placeholder="List actions required before certification..."
                      value={part145Form.requiredActions}
                      onChange={(e) => setPart145Form({ ...part145Form, requiredActions: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Additional Comments</label>
                    <textarea
                      className="w-full px-3 py-2 bg-background border rounded text-sm"
                      rows={3}
                      placeholder="Any other notes..."
                      value={part145Form.comments}
                      onChange={(e) => setPart145Form({ ...part145Form, comments: e.target.value })}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Part 145 Review'}
                </Button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Previous Part 145 Reviews */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold mb-4">Previous Reviews</h2>

              {review.part145Reviews?.length === 0 ? (
                <p className="text-sm text-muted-foreground">No Part 145 reviews yet</p>
              ) : (
                <div className="space-y-4">
                  {review.part145Reviews?.map((p145: any) => (
                    <div key={p145.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">
                          {p145.reviewer?.firstName} {p145.reviewer?.lastName}
                        </span>
                        {p145.certified ? (
                          <span className="text-xs text-green-600 font-bold">CERTIFIED</span>
                        ) : (
                          <span className="text-xs text-gray-400">NOT CERTIFIED</span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        {new Date(p145.createdAt).toLocaleString()}
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <div>Shop Floor: {p145.shopFloorRelevance}/5</div>
                        <div>Technical: {p145.technicalAccuracy}/5</div>
                        <div>Practical: {p145.practicalApplicability}/5</div>
                        <div>Safety: {p145.safetyCompliance}/5</div>
                        <div>Tools: {p145.toolAvailability}/5</div>
                        <div>Real-World: {p145.realWorldScenarios}/5</div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                        <div className="text-sm font-medium">Overall: {p145.overallScore}/5</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate AI Suggestions
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Create A/B Test
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  View Student Feedback
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Preview Module
                </Button>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold mb-4">Activity</h2>
              <div className="space-y-3">
                <div className="flex gap-3 text-sm">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-amber-400"></div>
                  <div>
                    <div className="font-medium">Review Created</div>
                    <div className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleString()}</div>
                  </div>
                </div>
                {review.part145Reviews?.map((p145: any) => (
                  <div key={p145.id} className="flex gap-3 text-sm">
                    <div className={`w-2 h-2 mt-1.5 rounded-full ${p145.certified ? 'bg-green-400' : 'bg-blue-400'}`}></div>
                    <div>
                      <div className="font-medium">
                        Part 145 Review {p145.certified ? '(Certified)' : ''}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {p145.reviewer?.firstName} {p145.reviewer?.lastName} - {new Date(p145.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
