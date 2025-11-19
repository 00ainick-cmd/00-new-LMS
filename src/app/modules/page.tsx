'use client';

import React from 'react';
import { BookOpen, Clock, Zap, ChevronRight } from 'lucide-react';
import { useSound } from '@/contexts/SoundContext';
import { ProgressBar } from '@/components/ui/ProgressBar';

const modules = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    description: 'Master the core concepts of JavaScript programming',
    progress: 100,
    duration: '3 hours',
    xp: 300,
    difficulty: 'Beginner',
  },
  {
    id: '2',
    title: 'React Essentials',
    description: 'Build modern UIs with React components and hooks',
    progress: 75,
    duration: '4 hours',
    xp: 450,
    difficulty: 'Intermediate',
  },
  {
    id: '3',
    title: 'TypeScript Deep Dive',
    description: 'Add type safety to your JavaScript applications',
    progress: 45,
    duration: '3.5 hours',
    xp: 400,
    difficulty: 'Intermediate',
  },
  {
    id: '4',
    title: 'React Performance Optimization',
    description: 'Make your React apps lightning fast',
    progress: 0,
    duration: '2.5 hours',
    xp: 500,
    difficulty: 'Advanced',
  },
];

export default function ModulesPage() {
  const { playSound } = useSound();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Training Modules</h1>
        <p className="text-gray-500">Level up your skills with our curated courses</p>
      </div>

      <div className="space-y-4">
        {modules.map((module) => (
          <div
            key={module.id}
            className="card-arcade p-5 cursor-pointer group"
            onMouseEnter={() => playSound('hover')}
            onClick={() => playSound('click')}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-neon-cyan/10 text-neon-cyan">
                <BookOpen size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-100 group-hover:text-neon-cyan transition-colors">
                    {module.title}
                  </h3>
                  <ChevronRight
                    size={20}
                    className="text-gray-600 group-hover:text-neon-cyan group-hover:translate-x-1 transition-all"
                  />
                </div>
                <p className="text-sm text-gray-500 mb-3">{module.description}</p>
                <div className="flex items-center gap-4 mb-3">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={12} />
                    {module.duration}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-neon-green">
                    <Zap size={12} />
                    {module.xp} XP
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-arcade-bg text-gray-400">
                    {module.difficulty}
                  </span>
                </div>
                <ProgressBar
                  value={module.progress}
                  variant={module.progress === 100 ? 'energy' : 'xp'}
                  size="sm"
                  showValue
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
