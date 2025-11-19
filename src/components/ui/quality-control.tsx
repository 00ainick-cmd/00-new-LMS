import React from 'react'
import { cn } from '@/lib/utils'

// Certification Badge - Large stamp-style badge
export function CertificationBadge({
  certified,
  score,
  date,
  inspector,
  size = 'md',
  className
}: {
  certified: boolean
  score?: number
  date?: string
  inspector?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const sizes = {
    sm: 'p-2 text-[8px]',
    md: 'p-4 text-xs',
    lg: 'p-6 text-sm'
  }

  if (!certified) {
    return (
      <div className={cn(
        'inline-flex flex-col items-center border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-lg',
        sizes[size],
        className
      )}>
        <div className="text-gray-400 font-bold uppercase text-center">
          <div className="text-2xl mb-1">○</div>
          <div>NOT CERTIFIED</div>
          {score !== undefined && <div className="text-lg font-bold">{score}/5</div>}
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      'inline-flex flex-col items-center border-4 border-green-500 rounded-lg bg-green-50 dark:bg-green-900/20 rotate-[-3deg]',
      sizes[size],
      className
    )}>
      <div className="text-green-600 dark:text-green-400 font-bold uppercase text-center">
        <svg className="w-8 h-8 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        <div className="text-lg">PART 145</div>
        <div>CERTIFIED</div>
        {score !== undefined && <div className="text-lg font-bold">{score}/5</div>}
        {date && <div className="text-[10px] mt-1">{date}</div>}
        {inspector && <div className="text-[10px]">By: {inspector}</div>}
      </div>
    </div>
  )
}

// Inspection Stamp - Red rubber stamp style
export function InspectionStamp({
  text = 'INSPECTED',
  date,
  inspector,
  variant = 'red',
  className
}: {
  text?: string
  date?: string
  inspector?: string
  variant?: 'red' | 'blue' | 'green'
  className?: string
}) {
  const colors = {
    red: 'border-red-400 text-red-500',
    blue: 'border-blue-400 text-blue-500',
    green: 'border-green-400 text-green-500'
  }

  return (
    <div className={cn(
      'inline-block p-2 border-2 rounded-lg rotate-[-5deg] opacity-80',
      colors[variant],
      className
    )}>
      <div className="text-xs font-bold uppercase text-center">
        <div className="border-b pb-1 mb-1" style={{ borderColor: 'currentColor' }}>{text}</div>
        {date && <div className="text-[10px]">{date}</div>}
        {inspector && <div className="text-[10px]">{inspector}</div>}
      </div>
    </div>
  )
}

// Clipboard Card - Paper on clipboard aesthetic
export function ClipboardCard({
  children,
  title,
  className
}: {
  children: React.ReactNode
  title: string
  className?: string
}) {
  return (
    <div className={cn(
      'relative bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-200 dark:border-amber-800 rounded-lg shadow-md',
      className
    )}>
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

// Status Badge with Quality Control styling
export function QCStatusBadge({
  status,
  className
}: {
  status: string
  className?: string
}) {
  const statusConfig: Record<string, { bg: string; border: string; text: string; label: string }> = {
    PENDING: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', border: 'border-yellow-600', text: 'text-yellow-700 dark:text-yellow-400', label: 'AWAITING REVIEW' },
    IN_REVIEW: { bg: 'bg-blue-100 dark:bg-blue-900/30', border: 'border-blue-600', text: 'text-blue-700 dark:text-blue-400', label: 'UNDER INSPECTION' },
    APPROVED: { bg: 'bg-green-100 dark:bg-green-900/30', border: 'border-green-600', text: 'text-green-700 dark:text-green-400', label: 'APPROVED' },
    REJECTED: { bg: 'bg-red-100 dark:bg-red-900/30', border: 'border-red-600', text: 'text-red-700 dark:text-red-400', label: 'REJECTED' },
    NEEDS_REVISION: { bg: 'bg-orange-100 dark:bg-orange-900/30', border: 'border-orange-600', text: 'text-orange-700 dark:text-orange-400', label: 'REVISION REQUIRED' },
    CERTIFIED: { bg: 'bg-green-100 dark:bg-green-900/30', border: 'border-green-600', text: 'text-green-700 dark:text-green-400', label: 'CERTIFIED' }
  }

  const config = statusConfig[status] || statusConfig.PENDING

  return (
    <div className={cn(
      'inline-flex items-center px-3 py-1 border-2 rounded font-bold text-xs uppercase tracking-wider transform -rotate-1',
      config.bg,
      config.border,
      config.text,
      className
    )}>
      {status === 'CERTIFIED' && (
        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      )}
      {config.label}
    </div>
  )
}

// Priority Indicator
export function PriorityIndicator({
  priority,
  showLabel = false,
  className
}: {
  priority: string
  showLabel?: boolean
  className?: string
}) {
  const config: Record<string, { color: string; bg: string; icon: string }> = {
    CRITICAL: { color: 'text-red-600', bg: 'bg-red-100', icon: '!!!' },
    HIGH: { color: 'text-orange-500', bg: 'bg-orange-100', icon: '!!' },
    MEDIUM: { color: 'text-yellow-500', bg: 'bg-yellow-100', icon: '!' },
    LOW: { color: 'text-gray-400', bg: 'bg-gray-100', icon: '-' }
  }

  const { color, bg, icon } = config[priority] || config.MEDIUM

  if (showLabel) {
    return (
      <span className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium',
        bg,
        color,
        className
      )}>
        <span className="font-mono font-bold">{icon}</span>
        {priority}
      </span>
    )
  }

  return (
    <span className={cn('font-mono font-bold', color, className)} title={`Priority: ${priority}`}>
      {icon}
    </span>
  )
}

// Checklist Item
export function ChecklistItem({
  checked,
  label,
  sublabel,
  onChange,
  className
}: {
  checked: boolean
  label: string
  sublabel?: string
  onChange?: (checked: boolean) => void
  className?: string
}) {
  return (
    <label className={cn(
      'flex items-start gap-3 p-2 rounded cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800',
      className
    )}>
      <div className={cn(
        'w-5 h-5 border-2 rounded flex items-center justify-center mt-0.5 transition-colors',
        checked
          ? 'bg-green-500 border-green-500 text-white'
          : 'border-gray-300 dark:border-gray-600'
      )}>
        {checked && (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <div className="flex-1">
        <div className={cn(
          'text-sm font-medium',
          checked && 'line-through text-muted-foreground'
        )}>
          {label}
        </div>
        {sublabel && (
          <div className="text-xs text-muted-foreground">{sublabel}</div>
        )}
      </div>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
    </label>
  )
}

// Score Gauge
export function ScoreGauge({
  score,
  maxScore = 5,
  label,
  threshold = 4,
  className
}: {
  score: number
  maxScore?: number
  label?: string
  threshold?: number
  className?: string
}) {
  const percentage = (score / maxScore) * 100
  const isPassing = score >= threshold

  return (
    <div className={cn('text-center', className)}>
      <div className="relative w-24 h-24 mx-auto">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${percentage * 2.51} 251`}
            className={isPassing ? 'text-green-500' : 'text-amber-500'}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold">{score}</span>
        </div>
      </div>
      {label && (
        <div className="mt-2 text-xs text-muted-foreground">{label}</div>
      )}
    </div>
  )
}

// Document Seal
export function DocumentSeal({
  text = 'OFFICIAL',
  date,
  className
}: {
  text?: string
  date?: string
  className?: string
}) {
  return (
    <div className={cn(
      'inline-flex flex-col items-center p-3 rounded-full border-4 border-double border-amber-600 dark:border-amber-500',
      className
    )}>
      <div className="text-amber-600 dark:text-amber-500 font-bold uppercase text-center">
        <div className="text-xs">{text}</div>
        {date && <div className="text-[8px] mt-0.5">{date}</div>}
      </div>
    </div>
  )
}

// Approval Workflow Step
export function WorkflowStep({
  step,
  title,
  status,
  date,
  assignee,
  isLast = false,
  className
}: {
  step: number
  title: string
  status: 'completed' | 'current' | 'pending'
  date?: string
  assignee?: string
  isLast?: boolean
  className?: string
}) {
  return (
    <div className={cn('flex gap-3', className)}>
      <div className="flex flex-col items-center">
        <div className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2',
          status === 'completed' && 'bg-green-500 border-green-500 text-white',
          status === 'current' && 'bg-amber-500 border-amber-500 text-white',
          status === 'pending' && 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-400'
        )}>
          {status === 'completed' ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            step
          )}
        </div>
        {!isLast && (
          <div className={cn(
            'w-0.5 flex-1 my-1',
            status === 'completed' ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
          )} />
        )}
      </div>
      <div className="flex-1 pb-4">
        <div className="font-medium text-sm">{title}</div>
        {date && <div className="text-xs text-muted-foreground">{date}</div>}
        {assignee && <div className="text-xs text-muted-foreground">Assigned to: {assignee}</div>}
      </div>
    </div>
  )
}
