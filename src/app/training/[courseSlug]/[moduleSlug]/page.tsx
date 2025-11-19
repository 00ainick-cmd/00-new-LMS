import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  getCourseBySlug,
  getModuleBySlug,
  getNextModule,
  getPreviousModule,
  caetCurriculum
} from '@/lib/curriculum-data'
import {
  ProgressTracker,
  LabCallout,
  Part145Callout,
  ModuleNavigation,
  PracticeQuestions,
  SimulatorLauncher,
  LessonViewer,
  generateSampleQuestions
} from '@/components/training'

interface ModulePageProps {
  params: Promise<{
    courseSlug: string
    moduleSlug: string
  }>
}

export async function generateStaticParams() {
  const paths: { courseSlug: string; moduleSlug: string }[] = []

  caetCurriculum.forEach((course) => {
    course.modules.forEach((module) => {
      paths.push({
        courseSlug: course.slug,
        moduleSlug: module.slug,
      })
    })
  })

  return paths
}

export async function generateMetadata({ params }: ModulePageProps) {
  const resolvedParams = await params
  const course = getCourseBySlug(resolvedParams.courseSlug)
  const module = getModuleBySlug(resolvedParams.courseSlug, resolvedParams.moduleSlug)

  if (!course || !module) {
    return {
      title: 'Module Not Found',
    }
  }

  return {
    title: `${module.title} | ${course.title} | CAET Training`,
    description: module.description,
  }
}

export default async function ModulePage({ params }: ModulePageProps) {
  const resolvedParams = await params
  const course = getCourseBySlug(resolvedParams.courseSlug)
  const module = getModuleBySlug(resolvedParams.courseSlug, resolvedParams.moduleSlug)

  if (!course || !module) {
    notFound()
  }

  const moduleIndex = course.modules.findIndex(m => m.id === module.id)
  const nextModuleData = getNextModule(course.slug, module.slug)
  const prevModuleData = getPreviousModule(course.slug, module.slug)

  // Generate sample questions for the module
  const questions = generateSampleQuestions(module.title)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <Link
                href={`/training/${course.slug}`}
                className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-2"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {course.title}
              </Link>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${course.colorScheme} flex items-center justify-center text-white text-sm font-medium`}>
                  {moduleIndex + 1}
                </div>
                <div>
                  <h1 className="text-xl font-bold">{module.title}</h1>
                  <p className="text-sm text-muted-foreground">
                    Module {moduleIndex + 1} of {course.modules.length}
                  </p>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                {module.estimatedMinutes} min
              </span>
              <Button variant="outline" size="sm">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                Bookmark
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto py-8 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Module Description */}
            <div className="rounded-lg border bg-card p-6">
              <h2 className="font-semibold mb-2">Overview</h2>
              <p className="text-muted-foreground">{module.description}</p>

              {/* Learning Objectives */}
              <div className="mt-4">
                <h3 className="text-sm font-medium mb-2">Learning Objectives</h3>
                <ul className="space-y-2">
                  {module.learningObjectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-muted-foreground">{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Callouts */}
            {module.hasLab && module.labDescription && (
              <LabCallout description={module.labDescription} />
            )}

            {module.hasPart145Relevance && module.part145Topics && (
              <Part145Callout topics={module.part145Topics} />
            )}

            {/* Lesson Content Viewer */}
            <LessonViewer
              moduleId={module.id}
              moduleTitle={module.title}
              githubPath={`caet-curriculum/${course.slug}/${module.slug}/content.md`}
            />

            {/* Interactive Simulator */}
            {module.simulatorType && (
              <SimulatorLauncher
                type={module.simulatorType}
                title={`${module.title} Simulator`}
                description={module.labDescription || `Practice ${module.title.toLowerCase()} concepts with our interactive simulator.`}
              />
            )}

            {/* Practice Questions */}
            <PracticeQuestions questions={questions} />

            {/* Module Navigation */}
            <ModuleNavigation
              previousModule={
                prevModuleData
                  ? {
                      courseSlug: prevModuleData.course.slug,
                      moduleSlug: prevModuleData.module.slug,
                      title: prevModuleData.module.title,
                      courseName: prevModuleData.course.id !== course.id ? prevModuleData.course.title : undefined
                    }
                  : undefined
              }
              nextModule={
                nextModuleData
                  ? {
                      courseSlug: nextModuleData.course.slug,
                      moduleSlug: nextModuleData.module.slug,
                      title: nextModuleData.module.title,
                      courseName: nextModuleData.course.id !== course.id ? nextModuleData.course.title : undefined
                    }
                  : undefined
              }
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Progress Card */}
            <div className="rounded-lg border bg-card p-6 sticky top-8">
              <h3 className="font-semibold mb-4">Module Progress</h3>
              <ProgressTracker
                currentModule={moduleIndex + 1}
                totalModules={course.modules.length}
                completedModules={[]}
              />

              <div className="mt-6 space-y-3">
                <Button className="w-full">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Mark as Complete
                </Button>
              </div>

              {/* Module Info */}
              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Time</span>
                  <span className="font-medium">{module.estimatedMinutes} min</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Has Lab</span>
                  <span className="font-medium">{module.hasLab ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Part 145</span>
                  <span className="font-medium">{module.hasPart145Relevance ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="rounded-lg border bg-card p-4">
              <h4 className="text-sm font-medium mb-3">Quick Jump</h4>
              <div className="space-y-1">
                {course.modules.map((m, i) => (
                  <Link
                    key={m.id}
                    href={`/training/${course.slug}/${m.slug}`}
                    className={`flex items-center gap-2 text-sm p-2 rounded-lg transition-colors ${
                      m.id === module.id
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                      m.id === module.id
                        ? `bg-gradient-to-br ${course.colorScheme} text-white`
                        : 'bg-secondary'
                    }`}>
                      {i + 1}
                    </span>
                    <span className="truncate">{m.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="rounded-lg border bg-card p-4">
              <h4 className="text-sm font-medium mb-3">Resources</h4>
              <div className="space-y-2">
                <a
                  href="#"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF Notes
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Watch Video Tutorial
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  FAQ & Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
