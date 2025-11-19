import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserBadge, BadgeNotification, LeaderboardEntry, ActivityItem } from '@/types';
import { ALL_BADGES, getLevelFromPoints } from '@/data/badges';

interface AppState {
  // User Profile
  user: UserProfile;
  setUser: (user: Partial<UserProfile>) => void;

  // Badge Notification
  notification: BadgeNotification | null;
  showBadgeNotification: (badgeId: string) => void;
  clearNotification: () => void;

  // Badge Operations
  earnBadge: (badgeId: string) => void;
  hasBadge: (badgeId: string) => boolean;

  // Leaderboard (mock data)
  leaderboard: LeaderboardEntry[];

  // Activity Feed
  activities: ActivityItem[];
  addActivity: (activity: Omit<ActivityItem, 'id' | 'timestamp'>) => void;

  // Sound Settings
  soundEnabled: boolean;
  toggleSound: () => void;
}

// Generate mock leaderboard data
const generateMockLeaderboard = (): LeaderboardEntry[] => {
  const names = [
    'TechMaster_99', 'CircuitBreaker', 'ByteWizard', 'PixelPioneer', 'CodeNinja',
    'DigiDoctor', 'WireWhisperer', 'ChipChampion', 'BoardBoss', 'SolderSage',
    'VoltVanguard', 'ResistorRuler', 'CapacitorKing', 'DiodeDevil', 'TransistorTitan',
    'LogicLord', 'BinaryBaron', 'HexHero', 'OctalOracle', 'QubitQueen'
  ];

  const avatars = ['🤖', '👽', '🥷', '🧙', '🦊', '🐺', '🦅', '👷', '🧑‍🔬', '💻'];
  const companies = ['TechFix Central', 'QuickRepair Pro', 'Elite Device Solutions', 'Mobile Masters', 'GadgetCare Plus'];

  return names.map((name, index) => ({
    userId: `user-${index}`,
    displayName: name,
    avatar: avatars[index % avatars.length],
    title: index < 3 ? 'Legend' : index < 7 ? 'Master' : 'Expert',
    company: companies[index % companies.length],
    totalPoints: Math.floor(5000 - (index * 200) + Math.random() * 100),
    level: Math.max(1, 7 - Math.floor(index / 3)),
    rank: index + 1,
    badgeCount: Math.floor(25 - index * 0.8),
    streak: Math.floor(Math.random() * 100),
  }));
};

// Generate initial activities
const generateMockActivities = (): ActivityItem[] => {
  return [
    {
      id: '1',
      userId: 'user-0',
      displayName: 'TechMaster_99',
      avatar: '🤖',
      type: 'badge_earned',
      content: 'earned the Sherlock badge',
      badgeId: 'sherlock',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: '2',
      userId: 'user-1',
      displayName: 'CircuitBreaker',
      avatar: '👽',
      type: 'level_up',
      content: 'reached Level 6 - Grandmaster',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
    },
    {
      id: '3',
      userId: 'user-2',
      displayName: 'ByteWizard',
      avatar: '🥷',
      type: 'streak_milestone',
      content: 'achieved a 50-day learning streak!',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
    },
  ];
};

// Default user profile
const defaultUser: UserProfile = {
  id: 'current-user',
  displayName: 'Player One',
  avatar: '👤',
  title: 'Newcomer',
  company: 'TechFix Central',
  featuredBadges: [],
  totalPoints: 0,
  level: 1,
  rank: 'Apprentice',
  badges: [],
  stats: {
    totalTimePlayed: 0,
    currentStreak: 0,
    longestStreak: 0,
    coursesCompleted: 0,
    totalCourses: 50,
    assessmentsTaken: 0,
    perfectScores: 0,
    averageScore: 0,
    lastActiveAt: new Date(),
  },
  createdAt: new Date(),
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: defaultUser,
      notification: null,
      leaderboard: generateMockLeaderboard(),
      activities: generateMockActivities(),
      soundEnabled: true,

      setUser: (updates) => set((state) => ({
        user: { ...state.user, ...updates }
      })),

      showBadgeNotification: (badgeId) => {
        const badge = ALL_BADGES.find(b => b.id === badgeId);
        if (badge) {
          set({ notification: { badge, show: true } });
        }
      },

      clearNotification: () => set({ notification: null }),

      earnBadge: (badgeId) => {
        const state = get();
        if (state.hasBadge(badgeId)) return;

        const badge = ALL_BADGES.find(b => b.id === badgeId);
        if (!badge) return;

        const newBadge: UserBadge = {
          badgeId,
          earnedAt: new Date(),
          notified: false,
        };

        const newPoints = state.user.totalPoints + badge.points;
        const newLevel = getLevelFromPoints(newPoints);

        set((state) => ({
          user: {
            ...state.user,
            badges: [...state.user.badges, newBadge],
            totalPoints: newPoints,
            level: newLevel.level,
            rank: newLevel.name,
          },
        }));

        // Show notification
        state.showBadgeNotification(badgeId);

        // Add to activity feed
        state.addActivity({
          userId: state.user.id,
          displayName: state.user.displayName,
          avatar: state.user.avatar,
          type: 'badge_earned',
          content: `earned the ${badge.name} badge`,
          badgeId,
        });
      },

      hasBadge: (badgeId) => {
        return get().user.badges.some(b => b.badgeId === badgeId);
      },

      addActivity: (activity) => set((state) => ({
        activities: [
          {
            ...activity,
            id: Date.now().toString(),
            timestamp: new Date(),
          },
          ...state.activities.slice(0, 49), // Keep last 50
        ],
      })),

      toggleSound: () => set((state) => ({
        soundEnabled: !state.soundEnabled
      })),
    }),
    {
      name: 'lms-badges-storage',
      partialize: (state) => ({
        user: state.user,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
