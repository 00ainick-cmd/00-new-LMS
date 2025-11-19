import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { getCourseBySlug, caetCurriculum } from '@/lib/curriculum-data'
import { ProgressTracker } from '@/components/training'

interface CoursePageProps {
  params: Promise<{
    courseSlug: string
  }>
}

export async function generateStaticParams() {
  return caetCurriculum.map((course) => ({
    courseSlug: course.slug,
  }))
}

export async function generateMetadata({ params }: CoursePageProps) {
  const resolvedParams = await params
  const course = getCourseBySlug(resolvedParams.courseSlug)

  if (!course) {
    return {
      title: 'Course Not Found',
    }
  }

  return {
    title: `${course.title} | CAET Training`,
    description: course.description,
  }
}

export default async function CoursePage({ params }: CoursePageProps) {
  const resolvedParams = await params
  const course = getCourseBySlug(resolvedParams.courseSlug)

  if (!course) {
    notFound()
  }

  const totalMinutes = course.modules.reduce((acc, m) => acc + m.estimatedMinutes, 0)
  const totalHours = Math.round(totalMinutes / 60)
  const labCount = course.modules.filter(m => m.hasLab).length
  const part145Count = course.modules.filter(m => m.hasPart145Relevance).length

  // Find course index for navigation
  const courseIndex = caetCurriculum.findIndex(c => c.id === course.id)
  const prevCourse = courseIndex > 0 ? caetCurriculum[courseIndex - 1] : null
  const nextCourse = courseIndex < caetCurriculum.length - 1 ? caetCurriculum[courseIndex + 1] : null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className={`bg-gradient-to-br ${course.colorScheme} py-12 px-6`}>
        <div className="max-w-6xl mx-auto">
          <Link
            href="/training"
            className="inline-flex items-center text-sm text-white/80 hover:text-white mb-6"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Courses
          </Link>

          <div className="text-white">
            <span className="text-sm font-medium uppercase tracking-wide opacity-80">
              {course.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mt-1 mb-4">{course.title}</h1>
            <p className="text-lg opacity-90 max-w-2xl">{course.description}</p>
          </div>

          {/* Course Stats */}
          <div className="flex flex-wrap items-center gap-6 mt-8 text-white">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span>{course.modules.length} Modules</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{totalHours}+ Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span>{labCount} Labs</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>{part145Count} Part 145 Topics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Modules List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold mb-4">Course Modules</h2>

            {course.modules.map((module, index) => (
              <Link
                key={module.id}
                href={`/training/${course.slug}/${module.slug}`}
                className="block group"
              >
                <div className="rounded-lg border bg-card p-4 hover:border-primary/50 hover:shadow-sm transition-all">
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br ${course.colorScheme} flex items-center justify-center text-white font-medium`}>
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {module.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {module.description}
                          </p>
                        </div>
                        <svg
                          className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>

                      <div className="flex items-center flex-wrap gap-3 mt-3">
                        <span className="text-xs text-muted-foreground">
                          {module.estimatedMinutes} min
                        </span>
                        {module.hasLab && (
                          <span className="inline-flex items-center text-xs bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded-full">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                            Hands-On Lab
                          </span>
                        )}
                        {module.hasPart145Relevance && (
                          <span className="inline-flex items-center text-xs bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded-full">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            Part 145
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Progress Card */}
            <div className="rounded-lg border bg-card p-6 sticky top-8">
              <h3 className="font-semibold mb-4">Your Progress</h3>
              <ProgressTracker
                currentModule={1}
                totalModules={course.modules.length}
                completedModules={[]}
              />

              <div className="mt-6">
                <Link href={`/training/${course.slug}/${course.modules[0].slug}`}>
                  <Button className="w-full">
                    Start Learning
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>

            {/* Course Navigation */}
            <div className="rounded-lg border bg-card p-4">
              <h4 className="text-sm font-medium mb-3">Course Navigation</h4>
              <div className="space-y-2">
                {prevCourse && (
                  <Link
                    href={`/training/${prevCourse.slug}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    {prevCourse.title}
                  </Link>
                )}
                {nextCourse && (
                  <Link
                    href={`/training/${nextCourse.slug}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                  >
                    {nextCourse.title}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
