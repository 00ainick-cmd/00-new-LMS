'use client';

import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: 'health' | 'xp' | 'mana' | 'energy';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

const variantStyles = {
  health: {
    gradient: 'from-red-600 to-red-400',
    glow: 'shadow-[0_0_10px_rgba(255,0,0,0.5)]',
    text: 'text-red-400',
  },
  xp: {
    gradient: 'from-neon-cyan to-cyan-400',
    glow: 'shadow-[0_0_10px_rgba(0,255,255,0.5)]',
    text: 'text-neon-cyan',
  },
  mana: {
    gradient: 'from-neon-magenta to-purple-400',
    glow: 'shadow-[0_0_10px_rgba(255,0,255,0.5)]',
    text: 'text-neon-magenta',
  },
  energy: {
    gradient: 'from-neon-yellow to-yellow-400',
    glow: 'shadow-[0_0_10px_rgba(255,255,0,0.5)]',
    text: 'text-neon-yellow',
  },
};

const sizeStyles = {
  sm: 'h-4',
  md: 'h-6',
  lg: 'h-8',
};

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  variant = 'xp',
  size = 'md',
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const styles = variantStyles[variant];

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {label}
            </span>
          )}
          {showValue && (
            <span className={`text-xs font-bold ${styles.text}`}>
              {value}/{max}
            </span>
          )}
        </div>
      )}
      <div
        className={`
          relative w-full bg-arcade-bg rounded-sm overflow-hidden
          border-2 border-arcade-border
          ${sizeStyles[size]}
        `}
      >
        {/* Background segments */}
        <div className="absolute inset-0 flex">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 border-r border-arcade-border/30 last:border-r-0"
            />
          ))}
        </div>

        {/* Progress fill */}
        <div
          className={`
            h-full bg-gradient-to-r ${styles.gradient} ${styles.glow}
            transition-all duration-500 ease-out relative overflow-hidden
            ${animated ? 'animate-pulse-neon' : ''}
          `}
          style={{ width: `${percentage}%` }}
        >
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />

          {/* Segment lines */}
          <div className="absolute inset-0">
            {Array.from({ length: Math.floor(percentage / 10) }).map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 w-px bg-black/30"
                style={{ left: `${(i + 1) * (100 / (percentage / 10))}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
