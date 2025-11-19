'use client'

import { useState, useEffect, useCallback } from 'react'
import { KONAMI_CODE } from '@/lib/utils'

export function useKonamiCode(onActivate: () => void) {
  const [inputSequence, setInputSequence] = useState<string[]>([])

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const key = event.key
    const newSequence = [...inputSequence, key].slice(-KONAMI_CODE.length)
    setInputSequence(newSequence)

    if (newSequence.join(',') === KONAMI_CODE.join(',')) {
      onActivate()
      setInputSequence([])
    }
  }, [inputSequence, onActivate])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return { reset: () => setInputSequence([]) }
}
