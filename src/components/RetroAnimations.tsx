'use client'

import { useEffect, useState } from 'react'

export function CreditCardAccepted({ show }: { show: boolean }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (show) {
      setVisible(true)
      const timer = setTimeout(() => setVisible(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [show])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="text-center animate-card-accepted">
        <div className="relative">
          {/* Animated card */}
          <div className="w-64 h-40 bg-gradient-to-br from-retro-cyan to-retro-pink rounded-lg p-4 mx-auto mb-6 card-slide">
            <div className="flex justify-between items-start">
              <div className="w-10 h-8 bg-yellow-400 rounded-sm"></div>
              <span className="font-pixel text-xs text-white">RETRO</span>
            </div>
            <div className="mt-6 font-mono text-sm text-white/80 tracking-widest">
              •••• •••• •••• ••••
            </div>
          </div>

          {/* Success message */}
          <div className="space-y-4">
            <h2 className="font-pixel text-2xl text-retro-green neon-text animate-pulse">
              CREDIT CARD ACCEPTED
            </h2>
            <div className="flex justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="text-2xl"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  ⭐
                </span>
              ))}
            </div>
            <p className="font-mono text-retro-cyan">
              TRANSACTION COMPLETE
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function CoinInsertAnimation({ show }: { show: boolean }) {
  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 pointer-events-none">
      <div className="text-center">
        <div className="relative h-48">
          {/* Coin slot */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-retro-dark border-2 border-retro-cyan rounded"></div>

          {/* Falling coin */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 coin-animation">
            <span className="text-6xl">🪙</span>
          </div>
        </div>

        <p className="font-pixel text-xl text-retro-yellow animate-blink mt-4">
          INSERT COIN TO CONTINUE
        </p>
      </div>
    </div>
  )
}

export function LoadingPixels() {
  return (
    <div className="flex justify-center items-center gap-2">
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="w-4 h-4 bg-retro-cyan"
          style={{
            animation: `pulse 0.6s ease-in-out ${i * 0.2}s infinite`,
          }}
        ></div>
      ))}
    </div>
  )
}

export function SuccessCheckmark() {
  return (
    <div className="relative w-24 h-24 mx-auto">
      <svg
        className="w-full h-full text-retro-green"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          className="animate-[dash_0.6s_ease-in-out_forwards]"
          style={{
            strokeDasharray: 63,
            strokeDashoffset: 63,
          }}
        />
        <path
          d="M6 12l4 4 8-8"
          className="animate-[dash_0.3s_ease-in-out_0.6s_forwards]"
          style={{
            strokeDasharray: 20,
            strokeDashoffset: 20,
          }}
        />
      </svg>
    </div>
  )
}
