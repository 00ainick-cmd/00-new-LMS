'use client'

import { cn } from '@/lib/utils'

interface ProgressTrackerProps {
  currentModule: number
  totalModules: number
  completedModules?: number[]
  className?: string
}

export function ProgressTracker({
  currentModule,
  totalModules,
  completedModules = [],
  className
}: ProgressTrackerProps) {
  const progressPercentage = (completedModules.length / totalModules) * 100

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Course Progress</span>
        <span className="font-semibold">{Math.round(progressPercentage)}%</span>
      </div>

      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="flex items-center gap-1">
        {Array.from({ length: totalModules }, (_, i) => (
          <div
            key={i}
            className={cn(
              'flex-1 h-1.5 rounded-full transition-colors',
              completedModules.includes(i + 1)
                ? 'bg-green-500'
                : i + 1 === currentModule
                ? 'bg-primary'
                : 'bg-secondary'
            )}
          />
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        {completedModules.length} of {totalModules} modules completed
      </p>
    </div>
  )
}
