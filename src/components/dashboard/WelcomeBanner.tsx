'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export function WelcomeBanner() {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getMotivationalMessage = () => {
    const messages = [
      "Ready to level up your skills?",
      "Your streak is on fire!",
      "Let's crush some modules today!",
      "Time to earn some XP!",
      "Your next badge awaits!",
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  if (!user) return null;

  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-neon-cyan/10 via-neon-magenta/10 to-neon-yellow/10 border border-arcade-border p-6">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            currentColor 10px,
            currentColor 11px
          )`
        }} />
      </div>

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-neon-yellow" size={20} />
            <span className="text-xs uppercase tracking-wider text-gray-400">
              {getGreeting()}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">
            Welcome back, <span className="text-neon-cyan">{user.name}</span>!
          </h1>
          <p className="text-gray-400">{getMotivationalMessage()}</p>
        </div>

        <div className="flex items-center gap-6">
          {/* Level badge */}
          <div className="text-center">
            <div className="
              w-16 h-16 rounded-full
              bg-gradient-to-br from-neon-magenta to-neon-cyan
              flex items-center justify-center
              text-xl font-bold text-arcade-bg
              shadow-neon-magenta/30
            ">
              {user.level}
            </div>
            <span className="text-xs text-gray-500 mt-1">Level</span>
          </div>
        </div>
      </div>
    </div>
  );
}
