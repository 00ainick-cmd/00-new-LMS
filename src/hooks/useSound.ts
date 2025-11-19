'use client'

import { useCallback } from 'react'

// 8-bit sound effects using Web Audio API
export function useRetroSound() {
  const playSound = useCallback((type: 'coin' | 'success' | 'error' | 'click') => {
    if (typeof window === 'undefined') return

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    switch (type) {
      case 'coin':
        // Classic coin insert sound
        oscillator.type = 'square'
        oscillator.frequency.setValueAtTime(987.77, audioContext.currentTime) // B5
        oscillator.frequency.setValueAtTime(1318.51, audioContext.currentTime + 0.1) // E6
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.2)
        break

      case 'success':
        // Victory fanfare
        oscillator.type = 'square'
        const successNotes = [523.25, 659.25, 783.99, 1046.50] // C5, E5, G5, C6
        successNotes.forEach((freq, i) => {
          oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.15)
        })
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.6)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.6)
        break

      case 'error':
        // Error buzzer
        oscillator.type = 'sawtooth'
        oscillator.frequency.setValueAtTime(150, audioContext.currentTime)
        oscillator.frequency.setValueAtTime(100, audioContext.currentTime + 0.1)
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.3)
        break

      case 'click':
        // Button click
        oscillator.type = 'square'
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05)
        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.05)
        break
    }
  }, [])

  return { playSound }
}
