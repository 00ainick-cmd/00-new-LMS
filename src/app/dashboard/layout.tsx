import Link from "next/link"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold">LMS Platform</h2>
        </div>
        <nav className="px-4 space-y-2">
          <Link
            href="/dashboard"
            className="block px-4 py-2 rounded-lg hover:bg-accent"
          >
            Dashboard
          </Link>
          <Link
            href="/courses"
            className="block px-4 py-2 rounded-lg hover:bg-accent"
          >
            Courses
          </Link>
          <Link
            href="/dashboard/progress"
            className="block px-4 py-2 rounded-lg hover:bg-accent"
          >
            My Progress
          </Link>
          <Link
            href="/dashboard/badges"
            className="block px-4 py-2 rounded-lg hover:bg-accent"
          >
            Badges
          </Link>
          <Link
            href="/dashboard/assessments"
            className="block px-4 py-2 rounded-lg hover:bg-accent"
          >
            Assessments
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
