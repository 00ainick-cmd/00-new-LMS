import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface ModuleNavigationProps {
  previousModule?: {
    courseSlug: string
    moduleSlug: string
    title: string
    courseName?: string
  }
  nextModule?: {
    courseSlug: string
    moduleSlug: string
    title: string
    courseName?: string
  }
  className?: string
}

export function ModuleNavigation({
  previousModule,
  nextModule,
  className
}: ModuleNavigationProps) {
  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      {previousModule ? (
        <Link
          href={`/training/${previousModule.courseSlug}/${previousModule.moduleSlug}`}
          className="flex-1"
        >
          <Button variant="outline" className="w-full h-auto py-3 px-4">
            <div className="flex items-center gap-3 w-full">
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <div className="text-left min-w-0">
                <p className="text-xs text-muted-foreground">Previous</p>
                <p className="text-sm font-medium truncate">{previousModule.title}</p>
                {previousModule.courseName && (
                  <p className="text-xs text-muted-foreground truncate">
                    {previousModule.courseName}
                  </p>
                )}
              </div>
            </div>
          </Button>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {nextModule ? (
        <Link
          href={`/training/${nextModule.courseSlug}/${nextModule.moduleSlug}`}
          className="flex-1"
        >
          <Button className="w-full h-auto py-3 px-4">
            <div className="flex items-center gap-3 w-full justify-end">
              <div className="text-right min-w-0">
                <p className="text-xs opacity-80">Next Module</p>
                <p className="text-sm font-medium truncate">{nextModule.title}</p>
                {nextModule.courseName && (
                  <p className="text-xs opacity-80 truncate">
                    {nextModule.courseName}
                  </p>
                )}
              </div>
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </Button>
        </Link>
      ) : (
        <Link href="/training" className="flex-1">
          <Button className="w-full h-auto py-3 px-4">
            <div className="flex items-center gap-3 justify-center">
              <span className="text-sm font-medium">Complete Training</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </Button>
        </Link>
      )}
    </div>
  )
}
