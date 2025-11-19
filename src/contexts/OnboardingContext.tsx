'use client'

import React, { createContext, useContext, useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { OnboardingStep } from '@/types'

interface OnboardingContextType {
  isActive: boolean
  currentStep: number
  steps: OnboardingStep[]
  startTour: () => void
  endTour: () => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  hasCompletedTour: boolean
  markTourComplete: () => void
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined)

const DEFAULT_STEPS: OnboardingStep[] = [
  {
    target: '[data-tour="dashboard"]',
    title: 'Welcome to LMS Arcade!',
    content: 'This is your personal dashboard where you can track your learning progress and achievements.',
    placement: 'bottom'
  },
  {
    target: '[data-tour="search"]',
    title: 'Search Everything',
    content: 'Use the global search to find courses, modules, badges, and more. Try pressing Ctrl+K!',
    placement: 'bottom'
  },
  {
    target: '[data-tour="courses"]',
    title: 'Browse Courses',
    content: 'Explore our collection of courses. Complete modules to earn points and badges!',
    placement: 'right'
  },
  {
    target: '[data-tour="badges"]',
    title: 'Earn Badges',
    content: 'Collect badges as you complete courses and achieve milestones. Some are hidden!',
    placement: 'left'
  },
  {
    target: '[data-tour="progress"]',
    title: 'Track Progress',
    content: 'See your learning journey with detailed progress tracking and statistics.',
    placement: 'top'
  }
]

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [isActive, setIsActive] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [hasCompletedTour, setHasCompletedTour] = useLocalStorage('tour-completed', false)

  const startTour = () => {
    setCurrentStep(0)
    setIsActive(true)
  }

  const endTour = () => {
    setIsActive(false)
    setCurrentStep(0)
  }

  const nextStep = () => {
    if (currentStep < DEFAULT_STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      endTour()
      markTourComplete()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const goToStep = (step: number) => {
    if (step >= 0 && step < DEFAULT_STEPS.length) {
      setCurrentStep(step)
    }
  }

  const markTourComplete = () => {
    setHasCompletedTour(true)
  }

  return (
    <OnboardingContext.Provider
      value={{
        isActive,
        currentStep,
        steps: DEFAULT_STEPS,
        startTour,
        endTour,
        nextStep,
        prevStep,
        goToStep,
        hasCompletedTour,
        markTourComplete
      }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const context = useContext(OnboardingContext)
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider')
  }
  return context
}
