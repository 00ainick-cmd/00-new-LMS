import { Badge, BadgeCategory, BadgeRarity } from '@/types';

// CAET Categories
export const BADGE_CATEGORIES: { id: BadgeCategory; name: string; description: string; color: string }[] = [
  { id: 'communication', name: 'Communication', description: 'Master client interactions and documentation', color: '#00fff5' },
  { id: 'analysis', name: 'Analysis', description: 'Excel at diagnostics and problem-solving', color: '#ffd93d' },
  { id: 'execution', name: 'Execution', description: 'Complete repairs efficiently and effectively', color: '#6bcb77' },
  { id: 'technical', name: 'Technical', description: 'Demonstrate advanced technical knowledge', color: '#e94560' },
];

// Rarity definitions with colors
export const RARITY_CONFIG: Record<BadgeRarity, { name: string; color: string; glow: string; points: number }> = {
  common: { name: 'Common', color: '#9ca3af', glow: 'shadow-gray-400', points: 10 },
  rare: { name: 'Rare', color: '#3b82f6', glow: 'shadow-blue-400', points: 25 },
  epic: { name: 'Epic', color: '#a855f7', glow: 'shadow-purple-400', points: 50 },
  legendary: { name: 'Legendary', color: '#f59e0b', glow: 'shadow-yellow-400', points: 100 },
};

// All available badges
export const ALL_BADGES: Badge[] = [
  // Communication Badges
  {
    id: 'first-words',
    name: 'First Words',
    description: 'Complete your first client communication module',
    icon: '💬',
    category: 'communication',
    rarity: 'common',
    points: 10,
    requirement: 'Complete 1 communication module',
  },
  {
    id: 'smooth-talker',
    name: 'Smooth Talker',
    description: 'Achieve 90%+ on client communication assessment',
    icon: '🎙️',
    category: 'communication',
    rarity: 'rare',
    points: 25,
    requirement: 'Score 90%+ on communication assessment',
  },
  {
    id: 'documentation-master',
    name: 'Documentation Master',
    description: 'Complete all documentation courses',
    icon: '📋',
    category: 'communication',
    rarity: 'epic',
    points: 50,
    requirement: 'Complete all documentation courses',
  },
  {
    id: 'customer-champion',
    name: 'Customer Champion',
    description: 'Perfect scores on all client interaction modules',
    icon: '🏆',
    category: 'communication',
    rarity: 'legendary',
    points: 100,
    requirement: 'Perfect score on all client modules',
  },

  // Analysis Badges
  {
    id: 'detective',
    name: 'Detective',
    description: 'Complete your first diagnostic module',
    icon: '🔍',
    category: 'analysis',
    rarity: 'common',
    points: 10,
    requirement: 'Complete 1 diagnostic module',
  },
  {
    id: 'pattern-seeker',
    name: 'Pattern Seeker',
    description: 'Identify 10 different fault patterns',
    icon: '🧩',
    category: 'analysis',
    rarity: 'rare',
    points: 25,
    requirement: 'Identify 10 fault patterns',
  },
  {
    id: 'root-cause-analyst',
    name: 'Root Cause Analyst',
    description: 'Complete advanced diagnostics certification',
    icon: '🎯',
    category: 'analysis',
    rarity: 'epic',
    points: 50,
    requirement: 'Complete advanced diagnostics cert',
  },
  {
    id: 'sherlock',
    name: 'Sherlock',
    description: 'Achieve 100% accuracy in all diagnostic assessments',
    icon: '🕵️',
    category: 'analysis',
    rarity: 'legendary',
    points: 100,
    requirement: '100% accuracy on all diagnostics',
  },

  // Execution Badges
  {
    id: 'first-fix',
    name: 'First Fix',
    description: 'Complete your first repair procedure module',
    icon: '🔧',
    category: 'execution',
    rarity: 'common',
    points: 10,
    requirement: 'Complete 1 repair module',
  },
  {
    id: 'efficient-operator',
    name: 'Efficient Operator',
    description: 'Complete 5 repair modules under target time',
    icon: '⚡',
    category: 'execution',
    rarity: 'rare',
    points: 25,
    requirement: 'Complete 5 modules under target time',
  },
  {
    id: 'precision-tech',
    name: 'Precision Tech',
    description: 'Zero errors on complex repair assessments',
    icon: '🎖️',
    category: 'execution',
    rarity: 'epic',
    points: 50,
    requirement: 'Zero errors on complex repairs',
  },
  {
    id: 'master-craftsman',
    name: 'Master Craftsman',
    description: 'Complete all execution modules with distinction',
    icon: '👑',
    category: 'execution',
    rarity: 'legendary',
    points: 100,
    requirement: 'All execution modules with distinction',
  },

  // Technical Badges
  {
    id: 'tech-rookie',
    name: 'Tech Rookie',
    description: 'Complete your first technical theory module',
    icon: '📚',
    category: 'technical',
    rarity: 'common',
    points: 10,
    requirement: 'Complete 1 technical module',
  },
  {
    id: 'circuit-wizard',
    name: 'Circuit Wizard',
    description: 'Master electrical systems fundamentals',
    icon: '⚙️',
    category: 'technical',
    rarity: 'rare',
    points: 25,
    requirement: 'Complete electrical systems course',
  },
  {
    id: 'systems-engineer',
    name: 'Systems Engineer',
    description: 'Complete advanced systems integration',
    icon: '🔬',
    category: 'technical',
    rarity: 'epic',
    points: 50,
    requirement: 'Complete systems integration cert',
  },
  {
    id: 'tech-guru',
    name: 'Tech Guru',
    description: 'Achieve mastery in all technical domains',
    icon: '🧙',
    category: 'technical',
    rarity: 'legendary',
    points: 100,
    requirement: 'Master all technical domains',
  },

  // Special Achievement Badges
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Complete learning sessions after midnight',
    icon: '🦉',
    category: 'execution',
    rarity: 'rare',
    points: 25,
    requirement: 'Learn after midnight 5 times',
  },
  {
    id: 'weekend-warrior',
    name: 'Weekend Warrior',
    description: 'Maintain a weekend learning streak',
    icon: '⚔️',
    category: 'execution',
    rarity: 'rare',
    points: 25,
    requirement: 'Complete weekend streaks 4 times',
  },
  {
    id: 'speed-runner',
    name: 'Speed Runner',
    description: 'Complete modules in record time while maintaining accuracy',
    icon: '🏃',
    category: 'execution',
    rarity: 'epic',
    points: 50,
    requirement: 'Complete 10 modules under 50% target time',
  },
  {
    id: 'perfect-score',
    name: 'Perfect Score',
    description: 'Achieve 100% on any assessment',
    icon: '💯',
    category: 'analysis',
    rarity: 'rare',
    points: 25,
    requirement: 'Get 100% on any assessment',
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Achieve 100% on 10 assessments',
    icon: '✨',
    category: 'analysis',
    rarity: 'legendary',
    points: 100,
    requirement: 'Get 100% on 10 assessments',
  },

  // Streak & Engagement Badges
  {
    id: 'getting-started',
    name: 'Getting Started',
    description: 'Complete your first day of learning',
    icon: '🌟',
    category: 'execution',
    rarity: 'common',
    points: 10,
    requirement: 'Complete first learning day',
  },
  {
    id: 'week-warrior',
    name: 'Week Warrior',
    description: 'Maintain a 7-day learning streak',
    icon: '🔥',
    category: 'execution',
    rarity: 'rare',
    points: 25,
    requirement: 'Maintain 7-day streak',
  },
  {
    id: 'monthly-master',
    name: 'Monthly Master',
    description: 'Maintain a 30-day learning streak',
    icon: '🌙',
    category: 'execution',
    rarity: 'epic',
    points: 50,
    requirement: 'Maintain 30-day streak',
  },
  {
    id: 'unstoppable',
    name: 'Unstoppable',
    description: 'Maintain a 100-day learning streak',
    icon: '💎',
    category: 'execution',
    rarity: 'legendary',
    points: 100,
    requirement: 'Maintain 100-day streak',
  },

  // Completion Badges
  {
    id: 'well-rounded',
    name: 'Well Rounded',
    description: 'Earn at least one badge in each CAET category',
    icon: '🎪',
    category: 'technical',
    rarity: 'rare',
    points: 25,
    requirement: 'Badge in each category',
  },
  {
    id: 'collector',
    name: 'Collector',
    description: 'Collect 20 badges',
    icon: '🏅',
    category: 'technical',
    rarity: 'epic',
    points: 50,
    requirement: 'Earn 20 total badges',
  },
  {
    id: 'completionist',
    name: 'Completionist',
    description: 'Earn all available badges',
    icon: '🌈',
    category: 'technical',
    rarity: 'legendary',
    points: 100,
    requirement: 'Earn all badges',
  },
];

// Level/Rank Definitions
export const LEVELS = [
  { level: 1, name: 'Apprentice', minPoints: 0, maxPoints: 99, color: '#9ca3af' },
  { level: 2, name: 'Technician', minPoints: 100, maxPoints: 249, color: '#22c55e' },
  { level: 3, name: 'Specialist', minPoints: 250, maxPoints: 499, color: '#3b82f6' },
  { level: 4, name: 'Expert', minPoints: 500, maxPoints: 999, color: '#a855f7' },
  { level: 5, name: 'Master', minPoints: 1000, maxPoints: 1999, color: '#f59e0b' },
  { level: 6, name: 'Grandmaster', minPoints: 2000, maxPoints: 4999, color: '#ef4444' },
  { level: 7, name: 'Legend', minPoints: 5000, maxPoints: Infinity, color: '#ec4899' },
];

export function getLevelFromPoints(points: number) {
  return LEVELS.find(l => points >= l.minPoints && points <= l.maxPoints) || LEVELS[0];
}

export function getProgressToNextLevel(points: number) {
  const currentLevel = getLevelFromPoints(points);
  const nextLevel = LEVELS.find(l => l.level === currentLevel.level + 1);

  if (!nextLevel) return 100; // Max level

  const pointsInLevel = points - currentLevel.minPoints;
  const pointsNeeded = nextLevel.minPoints - currentLevel.minPoints;

  return Math.floor((pointsInLevel / pointsNeeded) * 100);
}
