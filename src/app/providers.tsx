'use client'

import React, { useState } from 'react'
import { SearchProvider } from '@/contexts/SearchContext'
import { OnboardingProvider } from '@/contexts/OnboardingContext'
import { Header } from '@/components/common/Header'
import { OnboardingOverlay } from '@/components/help/OnboardingOverlay'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { AchievementCelebration } from '@/components/common/AchievementCelebration'
import { useKonamiCode } from '@/hooks/useKonamiCode'
import { Badge } from '@/types'
import { TooltipProvider } from '@/components/ui/tooltip'

const KONAMI_BADGE: Badge = {
  id: 'konami-master',
  name: 'Konami Master',
  description: 'You discovered the legendary code! ↑↑↓↓←→←→BA',
  iconClass: 'gamepad',
  pointValue: 100,
  category: 'SPECIAL',
  requirement: 'Enter the Konami code'
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [celebrationBadge, setCelebrationBadge] = useState<Badge | null>(null)

  useKonamiCode(() => {
    // Award the Konami badge
    setCelebrationBadge(KONAMI_BADGE)

    // In production, this would also call the API to award the badge
    fetch('/api/badges/award', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'current-user', // Would come from auth
        badgeId: KONAMI_BADGE.id,
        badgeName: KONAMI_BADGE.name
      })
    }).catch(console.error)
  })

  return (
    <ErrorBoundary>
      <TooltipProvider>
        <SearchProvider>
          <OnboardingProvider>
            <Header />
            <main>{children}</main>
            <OnboardingOverlay />
            <AchievementCelebration
              badge={celebrationBadge}
              onComplete={() => setCelebrationBadge(null)}
            />
          </OnboardingProvider>
        </SearchProvider>
      </TooltipProvider>
    </ErrorBoundary>
  )
}
