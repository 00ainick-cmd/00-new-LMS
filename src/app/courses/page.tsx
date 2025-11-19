import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CoursesPage() {
  // This would be fetched from the database in a real app
  const courses = [
    {
      id: "1",
      title: "Introduction to JavaScript",
      description: "Learn the fundamentals of JavaScript programming",
      category: "Programming",
      moduleCount: 5,
      estimatedHours: 4,
    },
    {
      id: "2",
      title: "React Fundamentals",
      description: "Master the basics of React.js",
      category: "Frontend",
      moduleCount: 4,
      estimatedHours: 3.5,
    },
    {
      id: "3",
      title: "Node.js Backend Development",
      description: "Build scalable backend applications with Node.js",
      category: "Backend",
      moduleCount: 4,
      estimatedHours: 5,
    },
    {
      id: "4",
      title: "Database Design with PostgreSQL",
      description: "Learn database design and SQL with PostgreSQL",
      category: "Database",
      moduleCount: 3,
      estimatedHours: 3,
    },
  ]

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Courses</h1>
        <div className="flex gap-2">
          <Button variant="outline">Filter</Button>
          <Button variant="outline">Sort</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-card rounded-lg border overflow-hidden">
            <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5" />
            <div className="p-6">
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                {course.category}
              </span>
              <h3 className="text-xl font-semibold mt-3">{course.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                {course.description}
              </p>
              <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                <span>{course.moduleCount} modules</span>
                <span>{course.estimatedHours}h</span>
              </div>
              <Link href={`/courses/${course.id}`}>
                <Button className="w-full mt-4">Start Course</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
