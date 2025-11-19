'use client';

import React from 'react';
import { Trophy, Star, Zap, Target, Flame, BookOpen, Code, Award } from 'lucide-react';
import { useSound } from '@/contexts/SoundContext';

const badges = [
  { id: '1', name: 'First Steps', icon: Star, earned: true, description: 'Complete your first module' },
  { id: '2', name: 'Code Warrior', icon: Code, earned: true, description: 'Write 1000 lines of code' },
  { id: '3', name: 'Streak Master', icon: Flame, earned: true, description: 'Maintain a 7-day streak' },
  { id: '4', name: 'Quick Learner', icon: Zap, earned: true, description: 'Complete 5 modules' },
  { id: '5', name: 'Bookworm', icon: BookOpen, earned: true, description: 'Read all documentation' },
  { id: '6', name: 'Sharpshooter', icon: Target, earned: true, description: '100% on 3 quizzes' },
  { id: '7', name: 'Rising Star', icon: Award, earned: true, description: 'Reach level 10' },
  { id: '8', name: 'Champion', icon: Trophy, earned: false, description: 'Complete all modules' },
];

export default function BadgesPage() {
  const { playSound } = useSound();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Badges</h1>
        <p className="text-gray-500">Your collection of achievements</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {badges.map((badge) => {
          const Icon = badge.icon;
          return (
            <div
              key={badge.id}
              className={`
                card-arcade p-4 text-center cursor-pointer
                ${badge.earned ? '' : 'opacity-40'}
              `}
              onMouseEnter={() => playSound('hover')}
              onClick={() => badge.earned && playSound('badge')}
            >
              <div
                className={`
                  w-16 h-16 mx-auto mb-3 rounded-full
                  flex items-center justify-center
                  ${badge.earned
                    ? 'bg-gradient-to-br from-neon-yellow to-neon-orange shadow-neon-yellow/30'
                    : 'bg-arcade-bg border border-arcade-border'
                  }
                `}
              >
                <Icon
                  size={28}
                  className={badge.earned ? 'text-arcade-bg' : 'text-gray-600'}
                />
              </div>
              <h3 className={`text-sm font-medium mb-1 ${badge.earned ? 'text-gray-100' : 'text-gray-500'}`}>
                {badge.name}
              </h3>
              <p className="text-xs text-gray-500">{badge.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
