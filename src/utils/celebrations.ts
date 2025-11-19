'use client'

// Sound effects URLs (using Web Audio API beeps as fallback)
const playBeep = (frequency: number, duration: number, volume: number = 0.3) => {
  if (typeof window === 'undefined') return

  try {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = frequency
    oscillator.type = 'square'
    gainNode.gain.value = volume

    oscillator.start()
    oscillator.stop(audioContext.currentTime + duration / 1000)
  } catch {
    // Audio not available
  }
}

// Celebration sound effects
export const playCelebrationSound = (type: 'levelUp' | 'achievement' | 'goalComplete' | 'streak') => {
  switch (type) {
    case 'levelUp':
      // Ascending notes
      playBeep(523, 100) // C5
      setTimeout(() => playBeep(659, 100), 100) // E5
      setTimeout(() => playBeep(784, 100), 200) // G5
      setTimeout(() => playBeep(1047, 200), 300) // C6
      break
    case 'achievement':
      // Fanfare
      playBeep(392, 150) // G4
      setTimeout(() => playBeep(523, 150), 150) // C5
      setTimeout(() => playBeep(659, 200), 300) // E5
      break
    case 'goalComplete':
      // Victory jingle
      playBeep(440, 100) // A4
      setTimeout(() => playBeep(554, 100), 100) // C#5
      setTimeout(() => playBeep(659, 150), 200) // E5
      setTimeout(() => playBeep(880, 300), 350) // A5
      break
    case 'streak':
      // Quick ascending
      playBeep(440, 50)
      setTimeout(() => playBeep(554, 50), 50)
      setTimeout(() => playBeep(659, 100), 100)
      break
  }
}

// Confetti configuration
export const triggerConfetti = async () => {
  if (typeof window === 'undefined') return

  const confetti = (await import('canvas-confetti')).default

  // First burst
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff00ff', '#00ffff', '#39ff14', '#ffff00', '#ff6600'],
  })

  // Second burst
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff00ff', '#00ffff', '#39ff14'],
    })
  }, 250)

  // Third burst
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ffff00', '#ff6600', '#bf00ff'],
    })
  }, 400)
}

// Fireworks effect
export const triggerFireworks = async () => {
  if (typeof window === 'undefined') return

  const confetti = (await import('canvas-confetti')).default

  const duration = 3000
  const animationEnd = Date.now() + duration

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now()

    if (timeLeft <= 0) {
      return clearInterval(interval)
    }

    const particleCount = 50 * (timeLeft / duration)

    confetti({
      particleCount,
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      origin: {
        x: Math.random(),
        y: Math.random() - 0.2,
      },
      colors: ['#ff00ff', '#00ffff', '#39ff14', '#ffff00'],
    })
  }, 250)
}

// Combined celebration
export const triggerCelebration = (type: 'levelUp' | 'achievement' | 'goalComplete' | 'streak') => {
  playCelebrationSound(type)

  switch (type) {
    case 'levelUp':
      triggerFireworks()
      break
    case 'goalComplete':
    case 'achievement':
      triggerConfetti()
      break
    case 'streak':
      triggerConfetti()
      break
  }
}

// Bonus points animation
export const showBonusPoints = (points: number, element?: HTMLElement) => {
  if (typeof window === 'undefined') return

  const container = element || document.body
  const bonus = document.createElement('div')

  bonus.innerText = `+${points} XP`
  bonus.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: 'Press Start 2P', monospace;
    font-size: 2rem;
    color: #39ff14;
    text-shadow: 0 0 10px #39ff14, 0 0 20px #39ff14;
    z-index: 9999;
    animation: bonusFloat 2s ease-out forwards;
    pointer-events: none;
  `

  // Add animation
  const style = document.createElement('style')
  style.textContent = `
    @keyframes bonusFloat {
      0% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(0.5);
      }
      20% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1.2);
      }
      100% {
        opacity: 0;
        transform: translate(-50%, -150%) scale(1);
      }
    }
  `
  document.head.appendChild(style)

  container.appendChild(bonus)

  setTimeout(() => {
    bonus.remove()
    style.remove()
  }, 2000)
}
