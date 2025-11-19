import { cn } from '@/lib/utils'

interface LabCalloutProps {
  title?: string
  description: string
  className?: string
}

export function LabCallout({
  title = 'Hands-On Lab',
  description,
  className
}: LabCalloutProps) {
  return (
    <div className={cn(
      'border-l-4 border-l-orange-500 bg-orange-50 dark:bg-orange-950/30 p-4 rounded-r-lg',
      className
    )}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
            />
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-orange-700 dark:text-orange-400">{title}</h4>
          <p className="text-sm text-orange-600 dark:text-orange-300 mt-1">{description}</p>
        </div>
      </div>
    </div>
  )
}

interface Part145CalloutProps {
  topics: string[]
  className?: string
}

export function Part145Callout({ topics, className }: Part145CalloutProps) {
  return (
    <div className={cn(
      'border-l-4 border-l-blue-500 bg-blue-50 dark:bg-blue-950/30 p-4 rounded-r-lg',
      className
    )}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-blue-700 dark:text-blue-400">Part 145 Relevance</h4>
          <ul className="mt-2 space-y-1">
            {topics.map((topic, index) => (
              <li key={index} className="text-sm text-blue-600 dark:text-blue-300 flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-500 rounded-full" />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

interface InfoCalloutProps {
  title: string
  description: string
  variant?: 'info' | 'warning' | 'success'
  className?: string
}

export function InfoCallout({
  title,
  description,
  variant = 'info',
  className
}: InfoCalloutProps) {
  const variantStyles = {
    info: {
      border: 'border-l-cyan-500',
      bg: 'bg-cyan-50 dark:bg-cyan-950/30',
      icon: 'bg-cyan-500',
      title: 'text-cyan-700 dark:text-cyan-400',
      text: 'text-cyan-600 dark:text-cyan-300'
    },
    warning: {
      border: 'border-l-yellow-500',
      bg: 'bg-yellow-50 dark:bg-yellow-950/30',
      icon: 'bg-yellow-500',
      title: 'text-yellow-700 dark:text-yellow-400',
      text: 'text-yellow-600 dark:text-yellow-300'
    },
    success: {
      border: 'border-l-green-500',
      bg: 'bg-green-50 dark:bg-green-950/30',
      icon: 'bg-green-500',
      title: 'text-green-700 dark:text-green-400',
      text: 'text-green-600 dark:text-green-300'
    }
  }

  const styles = variantStyles[variant]

  return (
    <div className={cn(
      'border-l-4 p-4 rounded-r-lg',
      styles.border,
      styles.bg,
      className
    )}>
      <div className="flex items-start gap-3">
        <div className={cn('flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center', styles.icon)}>
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div>
          <h4 className={cn('font-semibold', styles.title)}>{title}</h4>
          <p className={cn('text-sm mt-1', styles.text)}>{description}</p>
        </div>
      </div>
    </div>
  )
}
