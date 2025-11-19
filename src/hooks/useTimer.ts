'use client';

import { useEffect, useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';

export function useTimer(onTimeUp: () => void) {
  const { timeRemaining, isTimerRunning, setTimeRemaining, stopTimer } = useGameStore();

  useEffect(() => {
    if (!isTimerRunning || timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining(timeRemaining - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, timeRemaining, setTimeRemaining]);

  useEffect(() => {
    if (timeRemaining <= 0 && isTimerRunning) {
      stopTimer();
      onTimeUp();
    }
  }, [timeRemaining, isTimerRunning, stopTimer, onTimeUp]);

  const resetTimer = useCallback((seconds: number = 30) => {
    setTimeRemaining(seconds);
  }, [setTimeRemaining]);

  return { timeRemaining, resetTimer };
}
