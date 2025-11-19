'use client';

import React from 'react';
import { Play, Clock, Star, Zap } from 'lucide-react';
import { useSound } from '@/contexts/SoundContext';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface Module {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  duration: string;
  xpReward: number;
  progress: number;
  matchScore: number; // How well this matches user's learning path
}

const recommendedModule: Module = {
  id: '1',
  title: 'React Performance Optimization',
  description: 'Master techniques for building lightning-fast React applications with memoization, virtualization, and code splitting.',
  difficulty: 'Advanced',
  duration: '2.5 hours',
  xpReward: 500,
  progress: 35,
  matchScore: 95,
};

const difficultyColors = {
  Beginner: 'text-neon-green bg-neon-green/10',
  Intermediate: 'text-neon-cyan bg-neon-cyan/10',
  Advanced: 'text-neon-yellow bg-neon-yellow/10',
  Expert: 'text-neon-magenta bg-neon-magenta/10',
};

export function RecommendedModule() {
  const { playSound } = useSound();
  const module = recommendedModule;

  return (
    <div className="card-arcade p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
          Next Up
        </h3>
        <span className="flex items-center gap-1 text-xs text-neon-magenta">
          <Star size={12} />
          {module.matchScore}% match
        </span>
      </div>

      <div className="space-y-4">
        {/* Module info */}
        <div>
          <h4 className="text-lg font-semibold text-gray-100 mb-2">
            {module.title}
          </h4>
          <p className="text-sm text-gray-500 line-clamp-2">
            {module.description}
          </p>
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap gap-3">
          <span className={`text-xs px-2 py-1 rounded ${difficultyColors[module.difficulty]}`}>
            {module.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Clock size={12} />
            {module.duration}
          </span>
          <span className="flex items-center gap-1 text-xs text-neon-green">
            <Zap size={12} />
            {module.xpReward} XP
          </span>
        </div>

        {/* Progress if started */}
        {module.progress > 0 && (
          <div>
            <ProgressBar
              value={module.progress}
              max={100}
              variant="xp"
              size="sm"
              label="Progress"
            />
          </div>
        )}

        {/* Action button */}
        <button
          onClick={() => {
            playSound('success');
          }}
          onMouseEnter={() => playSound('hover')}
          className="
            w-full flex items-center justify-center gap-2
            py-3 rounded-lg font-medium
            bg-gradient-to-r from-neon-cyan to-neon-magenta
            text-arcade-bg hover:opacity-90
            transition-all duration-200
            hover:shadow-neon
          "
        >
          <Play size={18} />
          {module.progress > 0 ? 'Continue Module' : 'Start Module'}
        </button>
      </div>
    </div>
  );
}
