'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { RetroHeader } from '@/components/RetroHeader'
import { useRetroSound } from '@/hooks/useSound'

export default function CheckoutSuccessPage() {
  const { playSound } = useRetroSound()

  useEffect(() => {
    playSound('success')
  }, [playSound])

  return (
    <main className="min-h-screen">
      <RetroHeader />

      <div className="relative">
        <div className="scanline"></div>

        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="retro-card arcade-border">
              {/* Success animation */}
              <div className="mb-8">
                <div className="text-6xl mb-4 animate-bounce">🏆</div>
                <h1 className="font-pixel text-3xl text-retro-green neon-text mb-4">
                  LEVEL UP!
                </h1>
                <h2 className="font-pixel text-xl text-retro-cyan">
                  SUBSCRIPTION ACTIVATED
                </h2>
              </div>

              {/* High score display */}
              <div className="bg-retro-black p-6 rounded mb-8">
                <p className="font-pixel text-sm text-retro-yellow mb-4">
                  NEW HIGH SCORE
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'COURSES', value: '∞' },
                    { label: 'SUPPORT', value: '24/7' },
                    { label: 'PROGRESS', value: '100%' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="font-pixel text-2xl text-retro-cyan">
                        {stat.value}
                      </p>
                      <p className="font-mono text-xs text-gray-400">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next steps */}
              <div className="space-y-4 mb-8">
                <p className="font-mono text-gray-300">
                  A confirmation email has been sent to your inbox.
                </p>
                <p className="font-mono text-gray-400 text-sm">
                  You now have full access to all features in your plan.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/courses" className="retro-button">
                  START LEARNING
                </Link>
                <Link href="/settings/billing" className="retro-button-secondary">
                  VIEW BILLING
                </Link>
              </div>

              {/* Credits */}
              <div className="mt-8 pt-6 border-t border-retro-cyan/30">
                <p className="font-mono text-xs text-gray-500">
                  THANK YOU FOR PLAYING
                </p>
                <p className="font-pixel text-xs text-retro-pink animate-blink mt-2">
                  INSERT COIN FOR EXTRA CREDITS
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
