'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import { useRetroSound } from '@/hooks/useSound'
import { CreditCardAccepted } from '@/components/RetroAnimations'

interface CheckoutFormProps {
  planKey: string
}

export function CheckoutForm({ planKey }: CheckoutFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const { playSound } = useRetroSound()

  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [couponCode, setCouponCode] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState('')
  const [discount, setDiscount] = useState(0)
  const [companyName, setCompanyName] = useState('')
  const [taxId, setTaxId] = useState('')
  const [agreeToTerms, setAgreeToTerms] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const isTeamPlan = planKey.includes('TEAM') || planKey === 'ENTERPRISE'

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return

    try {
      const response = await fetch('/api/stripe/validate-coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode }),
      })

      const data = await response.json()

      if (data.valid) {
        setCouponApplied(true)
        setDiscount(data.discount)
        setCouponError('')
        playSound('coin')
      } else {
        setCouponError(data.error || 'Invalid coupon code')
        playSound('error')
      }
    } catch (err) {
      setCouponError('Failed to validate coupon')
      playSound('error')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) return
    if (!agreeToTerms) {
      setError('Please agree to the subscription agreement')
      playSound('error')
      return
    }

    setLoading(true)
    setError('')
    playSound('click')

    try {
      const { error: submitError } = await elements.submit()
      if (submitError) {
        setError(submitError.message || 'Payment failed')
        playSound('error')
        setLoading(false)
        return
      }

      // Create subscription
      const response = await fetch('/api/stripe/create-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planKey,
          email,
          name,
          couponCode: couponApplied ? couponCode : undefined,
          companyName: isTeamPlan ? companyName : undefined,
          taxId: isTeamPlan ? taxId : undefined,
        }),
      })

      const data = await response.json()

      if (data.error) {
        setError(data.error)
        playSound('error')
        setLoading(false)
        return
      }

      const { error: confirmError } = await stripe.confirmPayment({
        elements,
        clientSecret: data.clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/checkout/success`,
        },
        redirect: 'if_required',
      })

      if (confirmError) {
        setError(confirmError.message || 'Payment failed')
        playSound('error')
      } else {
        // Payment succeeded
        playSound('success')
        setShowSuccess(true)
        setTimeout(() => {
          router.push('/checkout/success')
        }, 3000)
      }
    } catch (err) {
      setError('An unexpected error occurred')
      playSound('error')
    }

    setLoading(false)
  }

  return (
    <>
      <CreditCardAccepted show={showSuccess} />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contact Information */}
        <div className="space-y-4">
          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">
              EMAIL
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

          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">
              FULL NAME
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="retro-input"
              placeholder="Player One"
            />
          </div>
        </div>

        {/* Company Details (for team plans) */}
        {isTeamPlan && (
          <div className="space-y-4 pt-4 border-t border-retro-cyan/30">
            <h3 className="font-pixel text-sm text-retro-yellow">
              COMPANY DETAILS
            </h3>
            <div>
              <label className="block font-mono text-sm text-gray-400 mb-2">
                COMPANY NAME
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                className="retro-input"
                placeholder="Acme Corp"
              />
            </div>
            <div>
              <label className="block font-mono text-sm text-gray-400 mb-2">
                TAX ID (Optional)
              </label>
              <input
                type="text"
                value={taxId}
                onChange={(e) => setTaxId(e.target.value)}
                className="retro-input"
                placeholder="XX-XXXXXXX"
              />
            </div>
          </div>
        )}

        {/* Coupon Code */}
        <div className="pt-4 border-t border-retro-cyan/30">
          <label className="block font-mono text-sm text-gray-400 mb-2">
            COUPON CODE
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              disabled={couponApplied}
              className="retro-input flex-1"
              placeholder="ENTER CODE"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={couponApplied || !couponCode}
              className="retro-button-secondary text-xs whitespace-nowrap"
            >
              {couponApplied ? '✓ APPLIED' : 'APPLY'}
            </button>
          </div>
          {couponApplied && (
            <p className="font-mono text-xs text-retro-green mt-2">
              🎮 Discount applied: {discount}% off
            </p>
          )}
          {couponError && (
            <p className="font-mono text-xs text-retro-pink mt-2">
              {couponError}
            </p>
          )}
        </div>

        {/* Payment Element */}
        <div className="pt-4 border-t border-retro-cyan/30">
          <label className="block font-mono text-sm text-gray-400 mb-4">
            PAYMENT METHOD
          </label>
          <PaymentElement />
        </div>

        {/* Subscription Agreement */}
        <div className="pt-4 border-t border-retro-cyan/30">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
              className="mt-1 w-4 h-4"
            />
            <span className="font-mono text-xs text-gray-400">
              I agree to the{' '}
              <a href="/terms" className="text-retro-cyan hover:underline">
                subscription agreement
              </a>{' '}
              and{' '}
              <a href="/privacy" className="text-retro-cyan hover:underline">
                privacy policy
              </a>
              . I understand that my subscription will renew automatically and I
              can cancel anytime.
            </span>
          </label>
        </div>

        {error && (
          <div className="p-3 bg-retro-pink/20 border border-retro-pink rounded">
            <p className="font-mono text-sm text-retro-pink">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={!stripe || loading}
          className="w-full retro-button"
        >
          {loading ? (
            <span className="animate-pulse">PROCESSING...</span>
          ) : (
            <>🪙 INSERT COIN TO SUBSCRIBE</>
          )}
        </button>
      </form>
    </>
  )
}
