// Badge System Types

export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary';

export type BadgeCategory =
  | 'communication'   // C - Communication
  | 'analysis'        // A - Analysis
  | 'execution'       // E - Execution
  | 'technical';      // T - Technical

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  rarity: BadgeRarity;
  points: number;
  requirement: string;
  unlockedAt?: Date;
}

export interface UserBadge {
  badgeId: string;
  earnedAt: Date;
  notified: boolean;
}

// User Profile Types

export interface UserProfile {
  id: string;
  displayName: string;
  avatar: string;
  title: string;
  company?: string;
  featuredBadges: string[]; // Badge IDs (max 5)
  totalPoints: number;
  level: number;
  rank: string;
  badges: UserBadge[];
  stats: UserStats;
  createdAt: Date;
}

export interface UserStats {
  totalTimePlayed: number; // minutes
  currentStreak: number;
  longestStreak: number;
  coursesCompleted: number;
  totalCourses: number;
  assessmentsTaken: number;
  perfectScores: number;
  averageScore: number;
  lastActiveAt: Date;
}

// Leaderboard Types

export type LeaderboardFilter = 'weekly' | 'monthly' | 'allTime';
export type LeaderboardScope = 'global' | 'company';

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  avatar: string;
  title: string;
  company?: string;
  totalPoints: number;
  level: number;
  rank: number;
  badgeCount: number;
  streak: number;
}

// Activity Feed Types

export interface ActivityItem {
  id: string;
  userId: string;
  displayName: string;
  avatar: string;
  type: 'badge_earned' | 'level_up' | 'course_completed' | 'streak_milestone';
  content: string;
  badgeId?: string;
  timestamp: Date;
}

// Notification Types

export interface BadgeNotification {
  badge: Badge;
  show: boolean;
}

// Level/Rank Definitions

export interface LevelDefinition {
  level: number;
  name: string;
  minPoints: number;
  maxPoints: number;
  color: string;
}

// Avatar Options

export interface AvatarOption {
  id: string;
  name: string;
  src: string;
  unlockRequirement?: string;
}

// Title Options

export interface TitleOption {
  id: string;
  title: string;
  requirement: string;
  unlocked: boolean;
}
