import { AvatarOption, TitleOption } from '@/types';

// 25 Pixel Art Avatar Options
export const AVATAR_OPTIONS: AvatarOption[] = [
  // Default & Basic
  { id: 'default', name: 'Rookie', src: '👤' },
  { id: 'robot', name: 'Robot', src: '🤖' },
  { id: 'alien', name: 'Alien', src: '👽' },
  { id: 'ninja', name: 'Ninja', src: '🥷' },
  { id: 'astronaut', name: 'Astronaut', src: '👨‍🚀' },

  // Tech Theme
  { id: 'hacker', name: 'Hacker', src: '💻' },
  { id: 'scientist', name: 'Scientist', src: '🧑‍🔬' },
  { id: 'engineer', name: 'Engineer', src: '👷' },
  { id: 'mechanic', name: 'Mechanic', src: '🔧' },
  { id: 'pilot', name: 'Pilot', src: '👨‍✈️' },

  // Fantasy
  { id: 'wizard', name: 'Wizard', src: '🧙' },
  { id: 'knight', name: 'Knight', src: '🦸' },
  { id: 'dragon', name: 'Dragon', src: '🐉' },
  { id: 'phoenix', name: 'Phoenix', src: '🔥' },
  { id: 'unicorn', name: 'Unicorn', src: '🦄' },

  // Animals
  { id: 'fox', name: 'Fox', src: '🦊' },
  { id: 'owl', name: 'Owl', src: '🦉', unlockRequirement: 'Earn Night Owl badge' },
  { id: 'wolf', name: 'Wolf', src: '🐺' },
  { id: 'eagle', name: 'Eagle', src: '🦅' },
  { id: 'lion', name: 'Lion', src: '🦁' },

  // Special (Unlock Required)
  { id: 'crown', name: 'Royal', src: '👑', unlockRequirement: 'Reach Master level' },
  { id: 'diamond', name: 'Diamond', src: '💎', unlockRequirement: 'Earn Unstoppable badge' },
  { id: 'star', name: 'Superstar', src: '⭐', unlockRequirement: 'Earn 1000 points' },
  { id: 'rainbow', name: 'Rainbow', src: '🌈', unlockRequirement: 'Earn Completionist badge' },
  { id: 'trophy', name: 'Champion', src: '🏆', unlockRequirement: 'Reach #1 on leaderboard' },
];

// Title Options based on achievements
export const TITLE_OPTIONS: TitleOption[] = [
  { id: 'newcomer', title: 'Newcomer', requirement: 'Default title', unlocked: true },
  { id: 'learner', title: 'Eager Learner', requirement: 'Complete 5 modules', unlocked: false },
  { id: 'communicator', title: 'Master Communicator', requirement: 'Earn all Communication badges', unlocked: false },
  { id: 'analyst', title: 'Expert Analyst', requirement: 'Earn all Analysis badges', unlocked: false },
  { id: 'executor', title: 'Precision Executor', requirement: 'Earn all Execution badges', unlocked: false },
  { id: 'technician', title: 'Technical Wizard', requirement: 'Earn all Technical badges', unlocked: false },
  { id: 'nightowl', title: 'Night Owl', requirement: 'Earn Night Owl badge', unlocked: false },
  { id: 'speedster', title: 'Speed Demon', requirement: 'Earn Speed Runner badge', unlocked: false },
  { id: 'perfectionist', title: 'Perfectionist', requirement: 'Earn 5 Perfect Score badges', unlocked: false },
  { id: 'streak-master', title: 'Streak Master', requirement: 'Achieve 30-day streak', unlocked: false },
  { id: 'veteran', title: 'Veteran Technician', requirement: 'Earn 500 points', unlocked: false },
  { id: 'elite', title: 'Elite Specialist', requirement: 'Earn 1000 points', unlocked: false },
  { id: 'legend', title: 'Living Legend', requirement: 'Earn all badges', unlocked: false },
  { id: 'grandmaster', title: 'Grandmaster', requirement: 'Reach Grandmaster level', unlocked: false },
];

// Sample companies for repair stations
export const COMPANIES = [
  'TechFix Central',
  'QuickRepair Pro',
  'Elite Device Solutions',
  'Mobile Masters',
  'GadgetCare Plus',
  'Circuit City Repairs',
  'DeviceDoc',
  'TechRevive',
  'Repair Hub',
  'Digital Restoration',
];
