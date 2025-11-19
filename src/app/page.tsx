import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="font-arcade text-2xl md:text-4xl neon-text-pink mb-8 text-center">
        STUDENT LMS
      </h1>
      <p className="text-xl text-gray-300 mb-12 text-center font-pixel">
        Track your learning journey with arcade-style analytics
      </p>
      <Link
        href="/dashboard/analytics"
        className="arcade-button"
      >
        View Analytics
      </Link>
    </main>
  )
}
