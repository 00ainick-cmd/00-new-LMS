'use client';

import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: LucideIcon;
  color?: 'teal' | 'orange' | 'yellow' | 'pink' | 'purple' | 'green';
  onClick?: () => void;
  className?: string;
}

const colorClasses = {
  teal: 'bg-[hsl(var(--retro-teal-light))] border-[hsl(var(--retro-teal))]',
  orange: 'bg-[hsl(var(--retro-orange-light))] border-[hsl(var(--retro-orange))]',
  yellow: 'bg-[hsl(var(--retro-yellow-light))] border-[hsl(var(--retro-yellow))]',
  pink: 'bg-[hsl(var(--retro-pink-light))] border-[hsl(var(--retro-pink))]',
  purple: 'bg-[hsl(var(--retro-purple-light))] border-[hsl(var(--retro-purple))]',
  green: 'bg-[hsl(var(--retro-green-light))] border-[hsl(var(--retro-green))]'
};

const iconColorClasses = {
  teal: 'text-[hsl(var(--retro-teal))]',
  orange: 'text-[hsl(var(--retro-orange))]',
  yellow: 'text-[hsl(var(--retro-brown))]',
  pink: 'text-[hsl(var(--retro-pink))]',
  purple: 'text-[hsl(var(--retro-purple))]',
  green: 'text-[hsl(var(--retro-green))]'
};

export function StatsCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  color = 'teal',
  onClick,
  className
}: StatsCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border-2 p-4 transition-all duration-200',
        colorClasses[color],
        onClick && 'cursor-pointer hover:shadow-lg hover:scale-[1.02]',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[hsl(var(--retro-brown))] opacity-80">
            {title}
          </p>
          <p className="mt-1 text-2xl font-bold text-[hsl(var(--retro-brown))]">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          {change !== undefined && (
            <div className="mt-1 flex items-center gap-1">
              <span
                className={cn(
                  'text-xs font-medium',
                  change >= 0 ? 'text-[hsl(var(--retro-green))]' : 'text-[hsl(var(--destructive))]'
                )}
              >
                {change >= 0 ? '↑' : '↓'} {Math.abs(change).toFixed(1)}%
              </span>
              {changeLabel && (
                <span className="text-xs text-[hsl(var(--retro-brown))] opacity-60">
                  {changeLabel}
                </span>
              )}
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('p-2 rounded-full bg-white/50', iconColorClasses[color])}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}

interface StatsGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export function StatsGrid({ children, columns = 4, className }: StatsGridProps) {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6'
  };

  return (
    <div className={cn('grid gap-4', gridCols[columns], className)}>
      {children}
    </div>
  );
}
