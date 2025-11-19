'use client';

import React, { ReactNode } from 'react';
import { useSound } from '@/contexts/SoundContext';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color?: 'cyan' | 'magenta' | 'yellow' | 'green';
  subtitle?: string;
  change?: {
    value: number;
    label: string;
  };
}

const colorStyles = {
  cyan: {
    bg: 'bg-neon-cyan/10',
    text: 'text-neon-cyan',
    border: 'border-neon-cyan/30',
    glow: 'hover:shadow-neon/20',
  },
  magenta: {
    bg: 'bg-neon-magenta/10',
    text: 'text-neon-magenta',
    border: 'border-neon-magenta/30',
    glow: 'hover:shadow-neon-magenta/20',
  },
  yellow: {
    bg: 'bg-neon-yellow/10',
    text: 'text-neon-yellow',
    border: 'border-neon-yellow/30',
    glow: 'hover:shadow-neon-yellow/20',
  },
  green: {
    bg: 'bg-neon-green/10',
    text: 'text-neon-green',
    border: 'border-neon-green/30',
    glow: 'hover:shadow-neon-green/20',
  },
};

export function StatCard({
  title,
  value,
  icon,
  color = 'cyan',
  subtitle,
  change,
}: StatCardProps) {
  const { playSound } = useSound();
  const styles = colorStyles[color];

  return (
    <div
      className={`
        card-arcade p-5 cursor-pointer
        transition-all duration-300
        hover:border-${color === 'cyan' ? 'neon-cyan' : color === 'magenta' ? 'neon-magenta' : color === 'yellow' ? 'neon-yellow' : 'neon-green'}/50
        ${styles.glow}
      `}
      onMouseEnter={() => playSound('hover')}
      onClick={() => playSound('click')}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg ${styles.bg}`}>
          <span className={styles.text}>{icon}</span>
        </div>
        {change && (
          <span
            className={`
              text-xs px-2 py-1 rounded
              ${change.value >= 0 ? 'bg-neon-green/20 text-neon-green' : 'bg-red-500/20 text-red-400'}
            `}
          >
            {change.value >= 0 ? '+' : ''}{change.value}%
          </span>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {title}
        </p>
        <p className={`text-2xl font-bold ${styles.text}`}>
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-gray-500">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
