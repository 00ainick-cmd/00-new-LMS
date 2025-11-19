import Link from "next/link"
import { Button } from "@/components/ui/button"

interface CoursePageProps {
  params: {
    id: string
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  // This would be fetched from the database based on params.id
  const course = {
    id: params.id,
    title: "Introduction to JavaScript",
    description: "Learn the fundamentals of JavaScript programming. This comprehensive course covers everything from basic syntax to advanced concepts like async/await and closures.",
    category: "Programming",
    modules: [
      { id: "1", title: "Variables and Data Types", estimatedMinutes: 30, completed: true },
      { id: "2", title: "Functions and Scope", estimatedMinutes: 45, completed: true },
      { id: "3", title: "Arrays and Objects", estimatedMinutes: 60, completed: false },
      { id: "4", title: "DOM Manipulation", estimatedMinutes: 45, completed: false },
      { id: "5", title: "Async JavaScript", estimatedMinutes: 60, completed: false },
    ],
  }

  const completedModules = course.modules.filter(m => m.completed).length
  const totalMinutes = course.modules.reduce((acc, m) => acc + m.estimatedMinutes, 0)

  return (
    <div className="container mx-auto py-8">
      <Link href="/courses" className="text-primary hover:underline mb-4 inline-block">
        ← Back to Courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">
            {course.category}
          </span>
          <h1 className="text-3xl font-bold mt-3">{course.title}</h1>
          <p className="text-muted-foreground mt-4">{course.description}</p>

          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Course Content</h2>
            <div className="space-y-3">
              {course.modules.map((module, index) => (
                <div
                  key={module.id}
                  className={`p-4 rounded-lg border ${
                    module.completed ? "bg-primary/5 border-primary/20" : "bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                        module.completed
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {module.completed ? "✓" : index + 1}
                      </span>
                      <span className={module.completed ? "text-primary" : ""}>
                        {module.title}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {module.estimatedMinutes} min
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg border p-6 sticky top-8">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Progress</p>
                <p className="text-2xl font-bold">
                  {completedModules}/{course.modules.length} modules
                </p>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div
                    className="bg-primary rounded-full h-2"
                    style={{ width: `${(completedModules / course.modules.length) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Time</p>
                <p className="text-lg font-semibold">{Math.round(totalMinutes / 60)}h {totalMinutes % 60}m</p>
              </div>
              <Button className="w-full">
                {completedModules === 0 ? "Start Course" : "Continue Learning"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
