'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { Header } from '@/components/header'

export default function DashboardPage() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-arcade-dark">
        <Header />
        <div className="container py-10">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-arcade-dark">
      <Header />
      <main className="container py-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-pixel text-xl text-neon-blue mb-2">
            WELCOME BACK, {session.user.name?.toUpperCase() || 'PLAYER'}!
          </h1>
          <p className="text-muted-foreground mb-8">
            Your learning adventure continues...
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 border-2 border-neon-green bg-arcade-grid">
              <div className="text-2xl mb-2">📚</div>
              <h3 className="font-pixel text-xs text-neon-green mb-1">COURSES</h3>
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs text-muted-foreground">In Progress</p>
            </div>

            <div className="p-6 border-2 border-neon-pink bg-arcade-grid">
              <div className="text-2xl mb-2">🏆</div>
              <h3 className="font-pixel text-xs text-neon-pink mb-1">BADGES</h3>
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs text-muted-foreground">Earned</p>
            </div>

            <div className="p-6 border-2 border-neon-yellow bg-arcade-grid">
              <div className="text-2xl mb-2">⭐</div>
              <h3 className="font-pixel text-xs text-neon-yellow mb-1">XP</h3>
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs text-muted-foreground">Points</p>
            </div>
          </div>

          <div className="mt-10 p-6 border-2 border-neon-blue bg-arcade-grid">
            <h3 className="font-pixel text-sm text-neon-blue mb-4">
              GETTING STARTED
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-neon-green">✓</span>
                Create your account
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <span>○</span>
                Set up notification preferences
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <span>○</span>
                Enroll in your first course
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <span>○</span>
                Earn your first badge
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
