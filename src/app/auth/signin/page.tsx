'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { RetroHeader } from '@/components/RetroHeader'
import { useRetroSound } from '@/hooks/useSound'

export default function SignInPage() {
  const router = useRouter()
  const { playSound } = useRetroSound()

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    playSound('click')

    try {
      const result = await signIn('credentials', {
        email,
        redirect: false,
      })

      if (result?.error) {
        setError('Failed to sign in')
        playSound('error')
      } else {
        playSound('success')
        router.push('/')
      }
    } catch (err) {
      setError('An unexpected error occurred')
      playSound('error')
    }

    setLoading(false)
  }

  return (
    <main className="min-h-screen">
      <RetroHeader />

      <div className="relative">
        <div className="scanline"></div>

        <section className="py-20 px-4">
          <div className="max-w-md mx-auto">
            <div className="retro-card arcade-border">
              <h1 className="font-pixel text-2xl text-center mb-6">
                <span className="text-retro-cyan">PLAYER</span>
                <span className="text-retro-pink"> LOGIN</span>
              </h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-mono text-sm text-gray-400 mb-2">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="retro-input"
                    placeholder="player@game.com"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-retro-pink/20 border border-retro-pink rounded">
                    <p className="font-mono text-sm text-retro-pink">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full retro-button"
                >
                  {loading ? (
                    <span className="animate-pulse">LOADING...</span>
                  ) : (
                    '🎮 PRESS START'
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="font-mono text-xs text-gray-500">
                  Enter your email to continue
                </p>
                <p className="font-pixel text-xs text-retro-yellow animate-blink mt-4">
                  INSERT COIN TO PLAY
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
