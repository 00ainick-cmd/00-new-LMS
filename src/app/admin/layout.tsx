import Link from 'next/link'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Admin Navigation Bar */}
      <nav className="bg-gray-900 dark:bg-gray-950 text-white border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center gap-6">
              <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium hover:text-amber-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to LMS
              </Link>
              <div className="h-4 w-px bg-gray-700"></div>
              <span className="text-sm font-bold text-amber-400">ADMIN PANEL</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/admin/review" className="text-sm hover:text-amber-400">
                Content Review
              </Link>
              <Link href="/admin/review/ab-tests" className="text-sm hover:text-amber-400">
                A/B Tests
              </Link>
              <Link href="/admin/review/triggers" className="text-sm hover:text-amber-400">
                Triggers
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {children}
    </div>
  )
}
