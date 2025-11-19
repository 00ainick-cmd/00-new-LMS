'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { RetroHeader } from '@/components/RetroHeader'
import { CheckoutForm } from '@/components/CheckoutForm'
import { PLANS, PlanType } from '@/lib/stripe'
import { LoadingPixels } from '@/components/RetroAnimations'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

function CheckoutContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const planKey = searchParams.get('plan') as PlanType | null

  const [clientSecret, setClientSecret] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const plan = planKey && PLANS[planKey] ? PLANS[planKey] : null

  useEffect(() => {
    if (!plan) {
      router.push('/pricing')
      return
    }

    // Create payment intent
    fetch('/api/stripe/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planKey }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret)
        } else {
          setError(data.error || 'Failed to initialize checkout')
        }
        setLoading(false)
      })
      .catch((err) => {
        setError('Failed to initialize checkout')
        setLoading(false)
      })
  }, [plan, planKey, router])

  if (!plan) {
    return null
  }

  return (
    <main className="min-h-screen">
      <RetroHeader />

      <div className="relative">
        <div className="scanline"></div>

        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-pixel text-3xl text-center mb-8">
              <span className="text-retro-cyan">CHECKOUT</span>
            </h1>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Order Summary */}
              <div className="retro-card">
                <h2 className="font-pixel text-lg text-retro-yellow mb-4">
                  ORDER SUMMARY
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-retro-cyan/30">
                    <div>
                      <p className="font-mono text-lg text-white">{plan.name}</p>
                      <p className="font-mono text-sm text-gray-400">
                        {plan.description}
                      </p>
                    </div>
                    <p className="font-pixel text-xl text-retro-cyan">
                      ${plan.price}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-mono text-gray-400">Subtotal</span>
                      <span className="font-mono text-white">${plan.price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-mono text-gray-400">Tax</span>
                      <span className="font-mono text-white">Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-retro-cyan/30">
                    <span className="font-pixel text-sm text-white">TOTAL</span>
                    <span className="font-pixel text-xl text-retro-green">
                      ${plan.price}/mo
                    </span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-retro-purple/30 rounded">
                  <p className="font-mono text-xs text-gray-400 text-center">
                    🔒 Secure payment powered by Stripe
                  </p>
                </div>
              </div>

              {/* Payment Form */}
              <div className="retro-card">
                <h2 className="font-pixel text-lg text-retro-yellow mb-4">
                  PAYMENT DETAILS
                </h2>

                {loading ? (
                  <div className="py-12">
                    <LoadingPixels />
                    <p className="font-mono text-center text-gray-400 mt-4">
                      Loading payment form...
                    </p>
                  </div>
                ) : error ? (
                  <div className="py-12 text-center">
                    <p className="font-mono text-retro-pink">{error}</p>
                    <button
                      onClick={() => router.push('/pricing')}
                      className="retro-button-secondary mt-4"
                    >
                      BACK TO PRICING
                    </button>
                  </div>
                ) : clientSecret ? (
                  <Elements
                    stripe={stripePromise}
                    options={{
                      clientSecret,
                      appearance: {
                        theme: 'night',
                        variables: {
                          colorPrimary: '#00fff5',
                          colorBackground: '#0a0a0a',
                          colorText: '#ffffff',
                          colorDanger: '#e94560',
                          fontFamily: 'VT323, monospace',
                          borderRadius: '4px',
                        },
                      },
                    }}
                  >
                    <CheckoutForm planKey={planKey!} />
                  </Elements>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen">
        <RetroHeader />
        <div className="flex items-center justify-center h-[60vh]">
          <LoadingPixels />
        </div>
      </main>
    }>
      <CheckoutContent />
    </Suspense>
  )
}
