'use client';

import React, { useEffect, useState } from 'react';
import { Flame, Zap } from 'lucide-react';
import { useSound } from '@/contexts/SoundContext';

interface StreakCounterProps {
  streak: number;
  maxStreak?: number;
}

export function StreakCounter({ streak, maxStreak = 30 }: StreakCounterProps) {
  const { playSound } = useSound();
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayStreak, setDisplayStreak] = useState(streak);

  // Determine combo level based on streak
  const getComboLevel = (s: number) => {
    if (s >= 21) return { level: 'LEGENDARY', color: 'neon-magenta', multiplier: '4x' };
    if (s >= 14) return { level: 'EPIC', color: 'neon-yellow', multiplier: '3x' };
    if (s >= 7) return { level: 'SUPER', color: 'neon-cyan', multiplier: '2x' };
    if (s >= 3) return { level: 'NICE', color: 'neon-green', multiplier: '1.5x' };
    return { level: '', color: 'gray-400', multiplier: '1x' };
  };

  const combo = getComboLevel(streak);

  useEffect(() => {
    if (streak > displayStreak) {
      setIsAnimating(true);
      playSound('combo');

      const timeout = setTimeout(() => {
        setIsAnimating(false);
        setDisplayStreak(streak);
      }, 500);

      return () => clearTimeout(timeout);
    }
    setDisplayStreak(streak);
  }, [streak, displayStreak, playSound]);

  // Generate flame intensity bars
  const intensityBars = Math.min(Math.ceil((streak / maxStreak) * 10), 10);

  return (
    <div className="card-arcade p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
          Daily Streak
        </h3>
        {combo.level && (
          <span
            className={`
              text-xs font-bold px-2 py-1 rounded
              bg-${combo.color}/20 text-${combo.color}
              ${isAnimating ? 'animate-combo-pulse' : ''}
            `}
            style={{
              backgroundColor: combo.color === 'neon-magenta' ? 'rgba(255,0,255,0.2)' :
                             combo.color === 'neon-yellow' ? 'rgba(255,255,0,0.2)' :
                             combo.color === 'neon-cyan' ? 'rgba(0,255,255,0.2)' :
                             combo.color === 'neon-green' ? 'rgba(0,255,0,0.2)' : 'rgba(156,163,175,0.2)',
              color: combo.color === 'neon-magenta' ? '#ff00ff' :
                     combo.color === 'neon-yellow' ? '#ffff00' :
                     combo.color === 'neon-cyan' ? '#00ffff' :
                     combo.color === 'neon-green' ? '#00ff00' : '#9ca3af'
            }}
          >
            {combo.level}!
          </span>
        )}
      </div>

      {/* Combo meter display */}
      <div className="flex items-center gap-4 mb-4">
        <div className={`
          relative p-3 rounded-lg
          ${isAnimating ? 'animate-combo-pulse' : ''}
        `}
        style={{
          backgroundColor: combo.color === 'neon-magenta' ? 'rgba(255,0,255,0.1)' :
                          combo.color === 'neon-yellow' ? 'rgba(255,255,0,0.1)' :
                          combo.color === 'neon-cyan' ? 'rgba(0,255,255,0.1)' :
                          combo.color === 'neon-green' ? 'rgba(0,255,0,0.1)' : 'rgba(156,163,175,0.1)'
        }}
        >
          <Flame
            size={32}
            style={{
              color: combo.color === 'neon-magenta' ? '#ff00ff' :
                     combo.color === 'neon-yellow' ? '#ffff00' :
                     combo.color === 'neon-cyan' ? '#00ffff' :
                     combo.color === 'neon-green' ? '#00ff00' : '#9ca3af'
            }}
            className={streak >= 7 ? 'animate-pulse-neon' : ''}
          />
        </div>
        <div>
          <div className={`
            text-4xl font-bold
            ${isAnimating ? 'animate-combo-pulse' : ''}
          `}
          style={{
            color: combo.color === 'neon-magenta' ? '#ff00ff' :
                   combo.color === 'neon-yellow' ? '#ffff00' :
                   combo.color === 'neon-cyan' ? '#00ffff' :
                   combo.color === 'neon-green' ? '#00ff00' : '#9ca3af'
          }}
          >
            {displayStreak}
          </div>
          <div className="text-xs text-gray-500">days in a row</div>
        </div>
      </div>

      {/* Intensity meter (like a fighting game combo meter) */}
      <div className="mb-3">
        <div className="flex gap-1">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={`
                flex-1 h-3 rounded-sm transition-all duration-300
                ${i < intensityBars ? '' : 'bg-arcade-bg border border-arcade-border'}
              `}
              style={{
                backgroundColor: i < intensityBars ? (
                  i < 3 ? '#00ff00' :
                  i < 6 ? '#00ffff' :
                  i < 8 ? '#ffff00' : '#ff00ff'
                ) : undefined,
                boxShadow: i < intensityBars ? (
                  i < 3 ? '0 0 5px #00ff00' :
                  i < 6 ? '0 0 5px #00ffff' :
                  i < 8 ? '0 0 5px #ffff00' : '0 0 5px #ff00ff'
                ) : undefined
              }}
            />
          ))}
        </div>
      </div>

      {/* Multiplier display */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">XP Multiplier</span>
        <span className="flex items-center gap-1 font-bold"
          style={{
            color: combo.color === 'neon-magenta' ? '#ff00ff' :
                   combo.color === 'neon-yellow' ? '#ffff00' :
                   combo.color === 'neon-cyan' ? '#00ffff' :
                   combo.color === 'neon-green' ? '#00ff00' : '#9ca3af'
          }}
        >
          <Zap size={14} />
          {combo.multiplier}
        </span>
      </div>
    </div>
  );
}
