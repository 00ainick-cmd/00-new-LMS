'use client';

import React from 'react';
import { TrendingUp, Calendar, Target, Award } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatCard } from '@/components/ui/StatCard';

export default function ProgressPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-2">My Progress</h1>
        <p className="text-gray-500">Track your learning journey</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total XP"
          value={user.points.toLocaleString()}
          icon={<TrendingUp size={20} />}
          color="cyan"
        />
        <StatCard
          title="Current Streak"
          value={`${user.streak} days`}
          icon={<Calendar size={20} />}
          color="green"
        />
        <StatCard
          title="Completion"
          value={`${user.completionPercentage}%`}
          icon={<Target size={20} />}
          color="yellow"
        />
        <StatCard
          title="Badges"
          value={user.badges}
          icon={<Award size={20} />}
          color="magenta"
        />
      </div>

      {/* Skill Progress */}
      <div className="card-arcade p-6">
        <h2 className="text-lg font-semibold text-gray-200 mb-6">Skill Progress</h2>
        <div className="space-y-5">
          <ProgressBar value={85} label="JavaScript" variant="xp" size="md" />
          <ProgressBar value={70} label="React" variant="mana" size="md" />
          <ProgressBar value={55} label="TypeScript" variant="energy" size="md" />
          <ProgressBar value={40} label="Node.js" variant="health" size="md" />
          <ProgressBar value={25} label="Testing" variant="xp" size="md" />
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="card-arcade p-6">
        <h2 className="text-lg font-semibold text-gray-200 mb-4">This Week</h2>
        <div className="grid grid-cols-7 gap-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
            <div key={i} className="text-center">
              <span className="text-xs text-gray-500">{day}</span>
              <div
                className={`
                  w-full aspect-square rounded-lg mt-1
                  ${i < 5 ? 'bg-neon-cyan/30' : i === 5 ? 'bg-neon-cyan/10' : 'bg-arcade-bg'}
                `}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
