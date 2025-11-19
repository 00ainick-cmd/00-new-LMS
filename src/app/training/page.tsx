import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { caetCurriculum, getTotalCurriculumStats } from '@/lib/curriculum-data'

export const metadata = {
  title: 'Training | CAET Curriculum',
  description: 'Comprehensive training program for Certified Avionics Electronics Technicians'
}

export default function TrainingPage() {
  const stats = getTotalCurriculumStats()

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <h1 className="text-4xl font-bold mb-4">CAET Training Program</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">
            Master the skills required for Certified Avionics Electronics Technician certification
            through our comprehensive, industry-aligned curriculum.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card rounded-lg border p-4">
              <p className="text-2xl font-bold">{stats.totalCourses}</p>
              <p className="text-sm text-muted-foreground">Courses</p>
            </div>
            <div className="bg-card rounded-lg border p-4">
              <p className="text-2xl font-bold">{stats.totalModules}</p>
              <p className="text-sm text-muted-foreground">Modules</p>
            </div>
            <div className="bg-card rounded-lg border p-4">
              <p className="text-2xl font-bold">{stats.totalHours}+</p>
              <p className="text-sm text-muted-foreground">Hours</p>
            </div>
            <div className="bg-card rounded-lg border p-4">
              <p className="text-2xl font-bold">{stats.totalLabs}</p>
              <p className="text-sm text-muted-foreground">Hands-On Labs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <div className="space-y-12">
          {caetCurriculum.map((course, courseIndex) => (
            <div key={course.id} className="space-y-6">
              {/* Course Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${course.colorScheme} flex items-center justify-center text-white`}>
                      <span className="font-bold">{courseIndex + 1}</span>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {course.category}
                      </span>
                      <h2 className="text-2xl font-bold">{course.title}</h2>
                    </div>
                  </div>
                  <p className="text-muted-foreground max-w-2xl">{course.description}</p>
                </div>
                <Link href={`/training/${course.slug}`}>
                  <Button variant="outline">View Course</Button>
                </Link>
              </div>

              {/* Modules Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {course.modules.map((module, moduleIndex) => (
                  <Link
                    key={module.id}
                    href={`/training/${course.slug}/${module.slug}`}
                    className="group"
                  >
                    <div className="h-full rounded-lg border bg-card p-4 hover:border-primary/50 hover:shadow-sm transition-all">
                      <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${course.colorScheme} flex items-center justify-center text-white text-sm font-medium`}>
                          {moduleIndex + 1}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-2">
                            {module.title}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-1">
                            {module.estimatedMinutes} min
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            {module.hasLab && (
                              <span className="inline-flex items-center text-xs bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-400 px-1.5 py-0.5 rounded">
                                Lab
                              </span>
                            )}
                            {module.hasPart145Relevance && (
                              <span className="inline-flex items-center text-xs bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 px-1.5 py-0.5 rounded">
                                145
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            FAA Part 145 Aligned Curriculum
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our training program is designed to meet FAA Part 145 repair station requirements
            and prepare you for real-world avionics maintenance scenarios.
          </p>
        </div>
      </div>
    </div>
  )
}
