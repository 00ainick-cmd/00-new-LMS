import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout | null = null
  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), wait)
  }
}

export function highlightText(text: string, query: string): string {
  if (!query) return text
  const regex = new RegExp(`(${query})`, 'gi')
  return text.replace(regex, '<mark class="bg-yellow-300 dark:bg-yellow-600">$1</mark>')
}

export const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export function calculateLevel(points: number): { level: number; progress: number; nextLevelPoints: number } {
  const basePoints = 100
  const multiplier = 1.5
  let level = 1
  let totalRequired = basePoints

  while (points >= totalRequired) {
    level++
    totalRequired += Math.floor(basePoints * Math.pow(multiplier, level - 1))
  }

  const previousLevel = totalRequired - Math.floor(basePoints * Math.pow(multiplier, level - 1))
  const currentLevelPoints = points - previousLevel
  const pointsForCurrentLevel = totalRequired - previousLevel
  const progress = (currentLevelPoints / pointsForCurrentLevel) * 100

  return { level, progress, nextLevelPoints: totalRequired - points }
}
