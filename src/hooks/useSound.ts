'use client';

import { useCallback, useRef } from 'react';
import { useGameStore } from '@/store/gameStore';

type SoundType = 'buzzer' | 'correct' | 'incorrect' | 'timesup' | 'dailydouble' | 'finaljeopardy' | 'thinking';

export function useSound() {
  const soundEnabled = useGameStore(state => state.soundEnabled);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playSound = useCallback((type: SoundType) => {
    if (!soundEnabled) return;

    // Stop any currently playing sound
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const soundMap: Record<SoundType, string> = {
      buzzer: '/sounds/buzzer.mp3',
      correct: '/sounds/correct.mp3',
      incorrect: '/sounds/incorrect.mp3',
      timesup: '/sounds/timesup.mp3',
      dailydouble: '/sounds/dailydouble.mp3',
      finaljeopardy: '/sounds/finaljeopardy.mp3',
      thinking: '/sounds/thinking.mp3',
    };

    const audio = new Audio(soundMap[type]);
    audioRef.current = audio;
    audio.play().catch(() => {
      // Silently fail if audio can't play (e.g., autoplay restrictions)
    });
  }, [soundEnabled]);

  const stopSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  return { playSound, stopSound };
}
