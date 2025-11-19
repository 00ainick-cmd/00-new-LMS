'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { RetroHeader } from '@/components/RetroHeader'
import { LoadingPixels } from '@/components/RetroAnimations'
import { useRetroSound } from '@/hooks/useSound'
import { PLANS } from '@/lib/stripe'

interface BillingData {
  subscription: {
    plan: string
    status: string
    currentPeriodEnd: string
    cancelAtPeriodEnd: boolean
    seats: number
  } | null
  paymentMethod: {
    brand: string
    last4: string
    expMonth: number
    expYear: number
  } | null
  invoices: {
    id: string
    date: string
    amount: number
    status: string
    pdfUrl: string | null
  }[]
}

export default function BillingPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { playSound } = useRetroSound()

  const [billingData, setBillingData] = useState<BillingData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [canceling, setCanceling] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated') {
      fetchBillingData()
    }
  }, [status, router])

  const fetchBillingData = async () => {
    try {
      const response = await fetch('/api/billing')
      const data = await response.json()

      if (data.error) {
        setError(data.error)
      } else {
        setBillingData(data)
      }
    } catch (err) {
      setError('Failed to load billing information')
    } finally {
      setLoading(false)
    }
  }

  const handleManagePaymentMethod = async () => {
    try {
      playSound('click')
      const response = await fetch('/api/stripe/create-portal-session', {
        method: 'POST',
      })
      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      }
    } catch (err) {
      setError('Failed to open payment management')
      playSound('error')
    }
  }

  const handleUpgrade = (planKey: string) => {
    playSound('click')
    router.push(`/checkout?plan=${planKey}&upgrade=true`)
  }

  const handleCancelSubscription = async () => {
    setCanceling(true)
    try {
      const response = await fetch('/api/stripe/cancel-subscription', {
        method: 'POST',
      })
      const data = await response.json()

      if (data.error) {
        setError(data.error)
        playSound('error')
      } else {
        playSound('success')
        setShowCancelModal(false)
        fetchBillingData()
      }
    } catch (err) {
      setError('Failed to cancel subscription')
      playSound('error')
    } finally {
      setCanceling(false)
    }
  }

  const handleReactivate = async () => {
    try {
      playSound('click')
      const response = await fetch('/api/stripe/reactivate-subscription', {
        method: 'POST',
      })
      const data = await response.json()

      if (data.error) {
        setError(data.error)
        playSound('error')
      } else {
        playSound('success')
        fetchBillingData()
      }
    } catch (err) {
      setError('Failed to reactivate subscription')
      playSound('error')
    }
  }

  if (loading || status === 'loading') {
    return (
      <main className="min-h-screen">
        <RetroHeader />
        <div className="flex items-center justify-center h-[60vh]">
          <LoadingPixels />
        </div>
      </main>
    )
  }

  const currentPlan = billingData?.subscription?.plan
    ? PLANS[billingData.subscription.plan as keyof typeof PLANS]
    : null

  return (
    <main className="min-h-screen">
      <RetroHeader />

      <div className="relative">
        <div className="scanline"></div>

        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-pixel text-3xl text-center mb-8">
              <span className="text-retro-cyan">BILLING</span>
              <span className="text-retro-pink"> STATION</span>
            </h1>

            {error && (
              <div className="mb-6 p-4 bg-retro-pink/20 border border-retro-pink rounded">
                <p className="font-mono text-sm text-retro-pink">{error}</p>
              </div>
            )}

            <div className="grid gap-6">
              {/* Current Plan */}
              <div className="retro-card">
                <h2 className="font-pixel text-lg text-retro-yellow mb-4">
                  CURRENT PLAN
                </h2>

                {billingData?.subscription ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-mono text-xl text-white">
                          {currentPlan?.name || billingData.subscription.plan}
                        </p>
                        <p className="font-mono text-sm text-gray-400">
                          {currentPlan?.description}
                        </p>
                        {billingData.subscription.seats > 1 && (
                          <p className="font-mono text-sm text-retro-green mt-1">
                            {billingData.subscription.seats} seats
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-pixel text-2xl text-retro-cyan">
                          ${currentPlan?.price}
                          <span className="text-sm text-gray-400">/mo</span>
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-retro-cyan/30">
                      <div className="flex justify-between text-sm">
                        <span className="font-mono text-gray-400">Status</span>
                        <span
                          className={`font-mono ${
                            billingData.subscription.status === 'ACTIVE'
                              ? 'text-retro-green'
                              : 'text-retro-orange'
                          }`}
                        >
                          {billingData.subscription.status}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm mt-2">
                        <span className="font-mono text-gray-400">
                          {billingData.subscription.cancelAtPeriodEnd
                            ? 'Cancels on'
                            : 'Renews on'}
                        </span>
                        <span className="font-mono text-white">
                          {new Date(
                            billingData.subscription.currentPeriodEnd
                          ).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {billingData.subscription.cancelAtPeriodEnd ? (
                      <button
                        onClick={handleReactivate}
                        className="w-full retro-button"
                      >
                        REACTIVATE SUBSCRIPTION
                      </button>
                    ) : (
                      <div className="flex gap-4">
                        <button
                          onClick={() => handleUpgrade('PRO')}
                          className="flex-1 retro-button"
                        >
                          UPGRADE
                        </button>
                        <button
                          onClick={() => setShowCancelModal(true)}
                          className="flex-1 retro-button-secondary text-retro-pink border-retro-pink"
                        >
                          CANCEL
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="font-mono text-gray-400 mb-4">
                      No active subscription
                    </p>
                    <button
                      onClick={() => router.push('/pricing')}
                      className="retro-button"
                    >
                      VIEW PLANS
                    </button>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="retro-card">
                <h2 className="font-pixel text-lg text-retro-yellow mb-4">
                  PAYMENT METHOD
                </h2>

                {billingData?.paymentMethod ? (
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-gradient-to-br from-retro-cyan to-retro-pink rounded flex items-center justify-center">
                        <span className="font-mono text-xs text-white">
                          {billingData.paymentMethod.brand.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-mono text-white">
                          •••• {billingData.paymentMethod.last4}
                        </p>
                        <p className="font-mono text-sm text-gray-400">
                          Expires {billingData.paymentMethod.expMonth}/
                          {billingData.paymentMethod.expYear}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleManagePaymentMethod}
                      className="retro-button-secondary text-xs"
                    >
                      UPDATE
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="font-mono text-gray-400 mb-4">
                      No payment method on file
                    </p>
                    <button
                      onClick={handleManagePaymentMethod}
                      className="retro-button-secondary"
                    >
                      ADD PAYMENT METHOD
                    </button>
                  </div>
                )}
              </div>

              {/* Invoice History */}
              <div className="retro-card">
                <h2 className="font-pixel text-lg text-retro-yellow mb-4">
                  INVOICE HISTORY
                </h2>

                {billingData?.invoices && billingData.invoices.length > 0 ? (
                  <div className="space-y-3">
                    {billingData.invoices.map((invoice) => (
                      <div
                        key={invoice.id}
                        className="flex justify-between items-center py-3 border-b border-retro-cyan/20 last:border-0"
                      >
                        <div>
                          <p className="font-mono text-white">
                            {new Date(invoice.date).toLocaleDateString()}
                          </p>
                          <p className="font-mono text-sm text-gray-400">
                            ${(invoice.amount / 100).toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span
                            className={`font-mono text-xs ${
                              invoice.status === 'PAID'
                                ? 'text-retro-green'
                                : 'text-retro-orange'
                            }`}
                          >
                            {invoice.status}
                          </span>
                          {invoice.pdfUrl && (
                            <a
                              href={invoice.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-xs text-retro-cyan hover:underline"
                            >
                              PDF
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-gray-400 text-center py-4">
                    No invoices yet
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="retro-card max-w-md mx-4">
            <h3 className="font-pixel text-xl text-retro-pink mb-4">
              GAME OVER?
            </h3>
            <p className="font-mono text-gray-300 mb-6">
              Are you sure you want to cancel your subscription? You'll lose
              access to all premium features at the end of your billing period.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 retro-button"
              >
                KEEP PLAYING
              </button>
              <button
                onClick={handleCancelSubscription}
                disabled={canceling}
                className="flex-1 retro-button-secondary text-retro-pink border-retro-pink"
              >
                {canceling ? 'CANCELING...' : 'CONFIRM'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
