'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface PricingCardProps {
  name: string
  description: string
  price: number
  features: string[]
  notIncluded?: string[]
  popular?: boolean
  seats?: number
  planKey: string
}

export function PricingCard({
  name,
  description,
  price,
  features,
  notIncluded = [],
  popular = false,
  seats,
  planKey,
}: PricingCardProps) {
  const router = useRouter()
  const [isHovered, setIsHovered] = useState(false)

  const handleSelect = () => {
    router.push(`/checkout?plan=${planKey}`)
  }

  return (
    <div
      className={`relative retro-card ${
        popular ? 'border-retro-yellow scale-105 z-10' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-retro-yellow text-retro-black font-pixel text-xs px-4 py-1 animate-pulse">
            ⭐ MOST POPULAR ⭐
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="font-pixel text-xl text-retro-cyan mb-2">{name}</h3>
        <p className="font-mono text-gray-400 text-sm">{description}</p>
        {seats && (
          <p className="font-mono text-retro-green text-sm mt-1">
            {seats === -1 ? 'UNLIMITED SEATS' : `${seats} SEATS`}
          </p>
        )}
      </div>

      <div className="text-center mb-6">
        <span className="font-pixel text-4xl text-white">${price}</span>
        <span className="font-mono text-gray-400">/month</span>
      </div>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-retro-green">✓</span>
            <span className="font-mono text-sm text-gray-300">{feature}</span>
          </li>
        ))}
        {notIncluded.map((feature, index) => (
          <li key={`not-${index}`} className="flex items-start gap-2 opacity-50">
            <span className="text-retro-pink">✗</span>
            <span className="font-mono text-sm text-gray-500">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={handleSelect}
        className={`w-full ${popular ? 'retro-button' : 'retro-button-secondary'}`}
      >
        {isHovered ? (
          <span className="animate-pulse">INSERT COIN</span>
        ) : (
          'SELECT'
        )}
      </button>

      {isHovered && (
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
          <span className="text-2xl coin-animation">🪙</span>
        </div>
      )}
    </div>
  )
}
