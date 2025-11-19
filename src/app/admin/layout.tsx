import Link from "next/link"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Navigation Bar */}
      <nav className="bg-gray-900 text-white border-b-4 border-yellow-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-6">
              <Link href="/admin" className="font-mono font-bold text-lg flex items-center gap-2">
                <span className="text-yellow-500">⚙️</span>
                ADMIN PANEL
              </Link>
              <div className="flex items-center gap-4 text-sm font-mono">
                <Link
                  href="/admin/assessments/generate"
                  className="hover:text-yellow-400 transition-colors"
                >
                  📝 Assessments
                </Link>
                <Link
                  href="/admin/question-bank"
                  className="hover:text-yellow-400 transition-colors"
                >
                  📚 Question Bank
                </Link>
                <Link
                  href="/admin/analytics"
                  className="hover:text-yellow-400 transition-colors"
                >
                  📊 Analytics
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="text-xs font-mono text-gray-400 hover:text-white"
              >
                ← Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {children}
    </div>
  )
}
