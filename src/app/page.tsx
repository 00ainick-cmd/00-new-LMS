import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Repair Station LMS
        </h1>
        <p className="text-gray-600 mb-8">
          Professional training management for Part 145 repair stations
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/company/dashboard" className="btn-primary">
            Company Dashboard
          </Link>
          <Link href="/company/onboarding" className="btn-secondary">
            Start Onboarding
          </Link>
        </div>
      </div>
    </div>
  )
}
