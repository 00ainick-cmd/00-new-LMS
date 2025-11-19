'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

export function RetroHeader() {
  const { data: session } = useSession()

  return (
    <header className="border-b-2 border-retro-cyan bg-retro-dark">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="text-2xl">🎮</div>
            <span className="font-pixel text-xl text-retro-cyan neon-text">
              RETRO<span className="text-retro-pink">LMS</span>
            </span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/pricing"
              className="font-mono text-lg text-gray-300 hover:text-retro-cyan transition-colors"
            >
              PRICING
            </Link>

            {session ? (
              <>
                <Link
                  href="/settings/billing"
                  className="font-mono text-lg text-gray-300 hover:text-retro-cyan transition-colors"
                >
                  BILLING
                </Link>
                {session.user?.role === 'ADMIN' && (
                  <Link
                    href="/admin/billing"
                    className="font-mono text-lg text-gray-300 hover:text-retro-yellow transition-colors"
                  >
                    ADMIN
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="retro-button-secondary text-xs"
                >
                  LOGOUT
                </button>
              </>
            ) : (
              <Link href="/auth/signin" className="retro-button text-xs">
                LOGIN
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
