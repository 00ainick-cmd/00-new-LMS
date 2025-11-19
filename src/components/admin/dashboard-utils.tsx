'use client';

import { useState } from 'react';
import { format, subDays, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { cn } from '@/lib/utils';
import {
  Calendar,
  Download,
  FileText,
  Mail,
  RefreshCw,
  Settings,
  X,
  Zap
} from 'lucide-react';

// Date Range Picker
interface DateRange {
  from: Date;
  to: Date;
}

interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  className?: string;
}

export function DateRangePicker({ value, onChange, className }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const presets = [
    { label: 'Last 7 days', range: { from: subDays(new Date(), 7), to: new Date() } },
    { label: 'Last 30 days', range: { from: subDays(new Date(), 30), to: new Date() } },
    { label: 'Last 90 days', range: { from: subDays(new Date(), 90), to: new Date() } },
    { label: 'This month', range: { from: startOfMonth(new Date()), to: endOfMonth(new Date()) } },
    { label: 'Last month', range: { from: startOfMonth(subMonths(new Date(), 1)), to: endOfMonth(subMonths(new Date(), 1)) } },
    { label: 'Last 12 months', range: { from: subMonths(new Date(), 12), to: new Date() } }
  ];

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-[hsl(var(--retro-teal))] bg-white hover:bg-[hsl(var(--retro-cream))] text-sm font-medium text-[hsl(var(--retro-brown))] transition-colors"
      >
        <Calendar className="h-4 w-4" />
        {format(value.from, 'MMM dd, yyyy')} - {format(value.to, 'MMM dd, yyyy')}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 bg-white rounded-lg border-2 border-[hsl(var(--retro-teal))] shadow-lg p-4 min-w-[200px]">
            <div className="space-y-2">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    onChange(preset.range);
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-[hsl(var(--retro-cream))] text-sm text-[hsl(var(--retro-brown))] transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[hsl(var(--retro-cream))]">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-[hsl(var(--retro-brown))] opacity-70">From</label>
                  <input
                    type="date"
                    value={format(value.from, 'yyyy-MM-dd')}
                    onChange={(e) => onChange({ ...value, from: new Date(e.target.value) })}
                    className="w-full mt-1 px-2 py-1 rounded border border-[hsl(var(--retro-teal-light))] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-[hsl(var(--retro-brown))] opacity-70">To</label>
                  <input
                    type="date"
                    value={format(value.to, 'yyyy-MM-dd')}
                    onChange={(e) => onChange({ ...value, to: new Date(e.target.value) })}
                    className="w-full mt-1 px-2 py-1 rounded border border-[hsl(var(--retro-teal-light))] text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Export Menu
interface ExportMenuProps {
  onExportPDF?: () => void;
  onExportCSV?: () => void;
  onScheduleReport?: () => void;
  className?: string;
}

export function ExportMenu({
  onExportPDF,
  onExportCSV,
  onScheduleReport,
  className
}: ExportMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(var(--retro-orange))] hover:bg-[hsl(var(--retro-orange-light))] text-white text-sm font-medium transition-colors"
      >
        <Download className="h-4 w-4" />
        Export
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 bg-white rounded-lg border-2 border-[hsl(var(--retro-orange))] shadow-lg p-2 min-w-[180px]">
            {onExportPDF && (
              <button
                onClick={() => {
                  onExportPDF();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[hsl(var(--retro-cream))] text-sm text-[hsl(var(--retro-brown))] transition-colors"
              >
                <FileText className="h-4 w-4" />
                Export as PDF
              </button>
            )}
            {onExportCSV && (
              <button
                onClick={() => {
                  onExportCSV();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[hsl(var(--retro-cream))] text-sm text-[hsl(var(--retro-brown))] transition-colors"
              >
                <Download className="h-4 w-4" />
                Export as CSV
              </button>
            )}
            {onScheduleReport && (
              <button
                onClick={() => {
                  onScheduleReport();
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[hsl(var(--retro-cream))] text-sm text-[hsl(var(--retro-brown))] transition-colors"
              >
                <Mail className="h-4 w-4" />
                Schedule Report
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// Refresh Button
interface RefreshButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  className?: string;
}

export function RefreshButton({ onClick, isLoading, className }: RefreshButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={cn(
        'p-2 rounded-lg border-2 border-[hsl(var(--retro-teal))] hover:bg-[hsl(var(--retro-cream))] transition-colors disabled:opacity-50',
        className
      )}
    >
      <RefreshCw
        className={cn(
          'h-4 w-4 text-[hsl(var(--retro-teal))]',
          isLoading && 'animate-spin'
        )}
      />
    </button>
  );
}

// Boss Mode Toggle
interface BossModeToggleProps {
  isEnabled: boolean;
  onToggle: () => void;
  className?: string;
}

export function BossModeToggle({ isEnabled, onToggle, className }: BossModeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
        isEnabled
          ? 'bg-[hsl(var(--retro-pink))] text-white shadow-lg shadow-pink-500/30'
          : 'bg-[hsl(var(--retro-pink-light))] text-[hsl(var(--retro-brown))] hover:bg-[hsl(var(--retro-pink))] hover:text-white',
        className
      )}
    >
      <Zap className={cn('h-4 w-4', isEnabled && 'animate-pulse')} />
      Boss Mode {isEnabled ? 'ON' : 'OFF'}
    </button>
  );
}

// Tab Navigation
interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

export function TabNavigation({ tabs, activeTab, onChange, className }: TabNavigationProps) {
  return (
    <div className={cn('flex items-center gap-1 p-1 rounded-lg bg-[hsl(var(--retro-cream))]', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
            activeTab === tab.id
              ? 'bg-white text-[hsl(var(--retro-teal))] shadow-sm'
              : 'text-[hsl(var(--retro-brown))] hover:bg-white/50'
          )}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// Loading Skeleton
interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-[hsl(var(--retro-cream))]',
        className
      )}
    />
  );
}

// Modal
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <div
        className={cn(
          'relative bg-white rounded-lg border-2 border-[hsl(var(--retro-teal))] shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-hidden',
          className
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-[hsl(var(--retro-cream))]">
          <h2 className="text-lg font-semibold text-[hsl(var(--retro-brown))]">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-[hsl(var(--retro-cream))] transition-colors"
          >
            <X className="h-5 w-5 text-[hsl(var(--retro-brown))]" />
          </button>
        </div>
        <div className="p-4 overflow-y-auto max-h-[calc(90vh-80px)]">
          {children}
        </div>
      </div>
    </div>
  );
}

// Progress Bar
interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'teal' | 'orange' | 'yellow' | 'pink' | 'purple' | 'green';
  showLabel?: boolean;
  className?: string;
}

const progressColors = {
  teal: 'bg-[hsl(var(--retro-teal))]',
  orange: 'bg-[hsl(var(--retro-orange))]',
  yellow: 'bg-[hsl(var(--retro-yellow))]',
  pink: 'bg-[hsl(var(--retro-pink))]',
  purple: 'bg-[hsl(var(--retro-purple))]',
  green: 'bg-[hsl(var(--retro-green))]'
};

export function ProgressBar({
  value,
  max = 100,
  color = 'teal',
  showLabel = false,
  className
}: ProgressBarProps) {
  const percentage = Math.min(100, (value / max) * 100);

  return (
    <div className={cn('w-full', className)}>
      <div className="h-2 rounded-full bg-[hsl(var(--retro-cream))] overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-300', progressColors[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-xs text-[hsl(var(--retro-brown))] opacity-70">
          {percentage.toFixed(1)}%
        </p>
      )}
    </div>
  );
}

// World Map placeholder for geographic distribution
interface WorldMapProps {
  data: Array<{
    country: string;
    count: number;
    percentage: number;
  }>;
  className?: string;
}

export function WorldMap({ data, className }: WorldMapProps) {
  // Simplified world map representation - in production you'd use a proper map library
  const topCountries = data.slice(0, 10);

  return (
    <div className={cn('', className)}>
      <div className="grid grid-cols-2 gap-4">
        {topCountries.map((item, index) => (
          <div key={item.country} className="flex items-center gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[hsl(var(--retro-teal-light))] flex items-center justify-center text-sm font-bold text-[hsl(var(--retro-teal))]">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[hsl(var(--retro-brown))] truncate">
                {item.country}
              </p>
              <div className="flex items-center gap-2">
                <ProgressBar
                  value={item.percentage}
                  color="teal"
                  className="flex-1"
                />
                <span className="text-xs text-[hsl(var(--retro-brown))] opacity-70">
                  {item.count.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
