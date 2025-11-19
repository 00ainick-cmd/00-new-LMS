'use client'

import { useState } from 'react'
import { RetroHeader } from '@/components/RetroHeader'
import { PricingCard } from '@/components/PricingCard'
import { FeatureComparison } from '@/components/FeatureComparison'
import { PLANS } from '@/lib/stripe'

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')
  const [showComparison, setShowComparison] = useState(false)

  return (
    <main className="min-h-screen">
      <RetroHeader />

      <div className="relative">
        <div className="scanline"></div>

        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="font-pixel text-4xl md:text-5xl mb-4">
                <span className="text-retro-cyan">SELECT YOUR</span>
                <br />
                <span className="text-retro-pink">CHARACTER</span>
              </h1>
              <p className="font-mono text-lg text-gray-400 max-w-2xl mx-auto">
                Choose the plan that matches your quest. All plans include a
                7-day free trial. No credit card required.
              </p>
            </div>

            {/* Billing toggle */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex items-center gap-4 bg-retro-dark p-2 rounded-lg border border-retro-cyan">
                <button
                  onClick={() => setBillingPeriod('monthly')}
                  className={`px-4 py-2 font-pixel text-xs transition-colors ${
                    billingPeriod === 'monthly'
                      ? 'bg-retro-cyan text-retro-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  MONTHLY
                </button>
                <button
                  onClick={() => setBillingPeriod('yearly')}
                  className={`px-4 py-2 font-pixel text-xs transition-colors ${
                    billingPeriod === 'yearly'
                      ? 'bg-retro-cyan text-retro-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  YEARLY
                  <span className="ml-2 text-retro-green">-20%</span>
                </button>
              </div>
            </div>

            {/* Individual Plans */}
            <div className="mb-16">
              <h2 className="font-pixel text-xl text-center text-retro-yellow mb-8">
                🎮 INDIVIDUAL PLANS
              </h2>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <PricingCard
                  name={PLANS.BASIC.name}
                  description={PLANS.BASIC.description}
                  price={billingPeriod === 'yearly' ? Math.round(PLANS.BASIC.price * 0.8) : PLANS.BASIC.price}
                  features={PLANS.BASIC.features}
                  notIncluded={PLANS.BASIC.notIncluded}
                  planKey="BASIC"
                />
                <PricingCard
                  name={PLANS.PRO.name}
                  description={PLANS.PRO.description}
                  price={billingPeriod === 'yearly' ? Math.round(PLANS.PRO.price * 0.8) : PLANS.PRO.price}
                  features={PLANS.PRO.features}
                  notIncluded={PLANS.PRO.notIncluded}
                  popular={true}
                  planKey="PRO"
                />
              </div>
            </div>

            {/* Company Plans */}
            <div className="mb-16">
              <h2 className="font-pixel text-xl text-center text-retro-yellow mb-8">
                🏢 COMPANY PLANS
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <PricingCard
                  name={PLANS.TEAM_5.name}
                  description={PLANS.TEAM_5.description}
                  price={billingPeriod === 'yearly' ? Math.round(PLANS.TEAM_5.price * 0.8) : PLANS.TEAM_5.price}
                  features={PLANS.TEAM_5.features}
                  notIncluded={PLANS.TEAM_5.notIncluded}
                  seats={PLANS.TEAM_5.seats}
                  planKey="TEAM_5"
                />
                <PricingCard
                  name={PLANS.TEAM_20.name}
                  description={PLANS.TEAM_20.description}
                  price={billingPeriod === 'yearly' ? Math.round(PLANS.TEAM_20.price * 0.8) : PLANS.TEAM_20.price}
                  features={PLANS.TEAM_20.features}
                  notIncluded={PLANS.TEAM_20.notIncluded}
                  seats={PLANS.TEAM_20.seats}
                  planKey="TEAM_20"
                />
                <PricingCard
                  name={PLANS.ENTERPRISE.name}
                  description={PLANS.ENTERPRISE.description}
                  price={billingPeriod === 'yearly' ? Math.round(PLANS.ENTERPRISE.price * 0.8) : PLANS.ENTERPRISE.price}
                  features={PLANS.ENTERPRISE.features}
                  notIncluded={PLANS.ENTERPRISE.notIncluded}
                  seats={PLANS.ENTERPRISE.seats}
                  planKey="ENTERPRISE"
                />
              </div>
            </div>

            {/* Feature Comparison Toggle */}
            <div className="text-center mb-8">
              <button
                onClick={() => setShowComparison(!showComparison)}
                className="retro-button-secondary"
              >
                {showComparison ? 'HIDE' : 'SHOW'} FEATURE COMPARISON
              </button>
            </div>

            {/* Feature Comparison Table */}
            {showComparison && (
              <div className="mb-16">
                <FeatureComparison />
              </div>
            )}

            {/* CTA */}
            <div className="text-center">
              <div className="inline-block bg-retro-dark border-2 border-retro-yellow p-6 rounded-lg">
                <p className="font-pixel text-lg text-retro-yellow animate-pulse mb-4">
                  🪙 INSERT COIN TO CONTINUE 🪙
                </p>
                <p className="font-mono text-sm text-gray-400">
                  All plans include a 7-day free trial. Cancel anytime.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
