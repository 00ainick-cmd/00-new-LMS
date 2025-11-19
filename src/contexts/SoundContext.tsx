'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface SoundContextType {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (soundType: SoundType) => void;
}

type SoundType = 'click' | 'hover' | 'success' | 'levelUp' | 'badge' | 'combo' | 'error';

const SoundContext = createContext<SoundContextType | undefined>(undefined);

// Web Audio API sound generator
const createOscillator = (
  audioContext: AudioContext,
  frequency: number,
  duration: number,
  type: OscillatorType = 'square',
  volume: number = 0.1
) => {
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);

  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};

const soundEffects: Record<SoundType, (ctx: AudioContext) => void> = {
  click: (ctx) => {
    createOscillator(ctx, 800, 0.05, 'square', 0.08);
  },
  hover: (ctx) => {
    createOscillator(ctx, 600, 0.03, 'sine', 0.05);
  },
  success: (ctx) => {
    createOscillator(ctx, 523, 0.1, 'square', 0.08);
    setTimeout(() => createOscillator(ctx, 659, 0.1, 'square', 0.08), 100);
    setTimeout(() => createOscillator(ctx, 784, 0.15, 'square', 0.08), 200);
  },
  levelUp: (ctx) => {
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => createOscillator(ctx, freq, 0.15, 'square', 0.1), i * 100);
    });
  },
  badge: (ctx) => {
    createOscillator(ctx, 880, 0.1, 'square', 0.08);
    setTimeout(() => createOscillator(ctx, 1100, 0.1, 'square', 0.08), 100);
    setTimeout(() => createOscillator(ctx, 1320, 0.2, 'square', 0.08), 200);
  },
  combo: (ctx) => {
    createOscillator(ctx, 440, 0.05, 'sawtooth', 0.1);
    setTimeout(() => createOscillator(ctx, 880, 0.08, 'sawtooth', 0.1), 50);
  },
  error: (ctx) => {
    createOscillator(ctx, 200, 0.2, 'square', 0.1);
    setTimeout(() => createOscillator(ctx, 150, 0.3, 'square', 0.1), 100);
  },
};

export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContext) {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      setAudioContext(ctx);
      return ctx;
    }
    return audioContext;
  }, [audioContext]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const playSound = useCallback(
    (soundType: SoundType) => {
      if (!soundEnabled) return;

      try {
        const ctx = getAudioContext();
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        soundEffects[soundType](ctx);
      } catch (error) {
        console.warn('Audio playback failed:', error);
      }
    },
    [soundEnabled, getAudioContext]
  );

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, playSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (context === undefined) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}
