'use client';

import React from 'react';
import { Trophy, BookOpen, Star, Zap, CheckCircle } from 'lucide-react';
import { useSound } from '@/contexts/SoundContext';

interface ActivityItem {
  id: string;
  type: 'badge' | 'module' | 'achievement' | 'streak' | 'completion';
  title: string;
  description: string;
  timestamp: string;
  points?: number;
}

const mockActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'badge',
    title: 'Badge Unlocked!',
    description: 'Earned "Code Warrior" badge',
    timestamp: '2 hours ago',
    points: 100,
  },
  {
    id: '2',
    type: 'completion',
    title: 'Module Completed',
    description: 'Finished "Advanced JavaScript Patterns"',
    timestamp: '5 hours ago',
    points: 250,
  },
  {
    id: '3',
    type: 'streak',
    title: 'Streak Bonus!',
    description: '7-day streak achieved - 2x XP active',
    timestamp: 'Yesterday',
    points: 50,
  },
  {
    id: '4',
    type: 'achievement',
    title: 'Achievement Unlocked',
    description: 'Completed 10 quizzes with 100% score',
    timestamp: 'Yesterday',
    points: 150,
  },
  {
    id: '5',
    type: 'module',
    title: 'Module Started',
    description: 'Started "React Performance Optimization"',
    timestamp: '2 days ago',
  },
];

const typeIcons = {
  badge: <Trophy size={16} />,
  module: <BookOpen size={16} />,
  achievement: <Star size={16} />,
  streak: <Zap size={16} />,
  completion: <CheckCircle size={16} />,
};

const typeColors = {
  badge: 'text-neon-yellow bg-neon-yellow/10',
  module: 'text-neon-cyan bg-neon-cyan/10',
  achievement: 'text-neon-magenta bg-neon-magenta/10',
  streak: 'text-neon-green bg-neon-green/10',
  completion: 'text-neon-cyan bg-neon-cyan/10',
};

export function ActivityFeed() {
  const { playSound } = useSound();

  return (
    <div className="card-arcade p-5">
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
        Recent Activity
      </h3>

      <div className="space-y-3">
        {mockActivities.map((activity) => (
          <div
            key={activity.id}
            className="
              flex items-start gap-3 p-3 rounded-lg
              bg-arcade-bg/50 hover:bg-arcade-bg
              transition-colors duration-200 cursor-pointer
            "
            onMouseEnter={() => playSound('hover')}
            onClick={() => playSound('click')}
          >
            <div className={`p-2 rounded-lg ${typeColors[activity.type]}`}>
              {typeIcons[activity.type]}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-200">
                {activity.title}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {activity.description}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {activity.timestamp}
              </p>
            </div>

            {activity.points && (
              <span className="text-xs font-bold text-neon-green">
                +{activity.points} XP
              </span>
            )}
          </div>
        ))}
      </div>

      <button
        className="
          w-full mt-4 py-2 text-sm text-gray-400
          hover:text-neon-cyan transition-colors
        "
        onClick={() => playSound('click')}
      >
        View All Activity
      </button>
    </div>
  );
}
