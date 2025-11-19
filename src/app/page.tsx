'use client';

import React from 'react';
import { Star, Trophy, Target } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { WelcomeBanner } from '@/components/dashboard/WelcomeBanner';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { RecommendedModule } from '@/components/dashboard/RecommendedModule';
import { StatCard } from '@/components/ui/StatCard';
import { StreakCounter } from '@/components/ui/StreakCounter';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <WelcomeBanner />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Total Points"
          value={user.points.toLocaleString()}
          icon={<Star size={20} />}
          color="yellow"
          subtitle="Keep earning XP!"
          change={{ value: 12, label: 'vs last week' }}
        />
        <StatCard
          title="Badges Earned"
          value={user.badges}
          icon={<Trophy size={20} />}
          color="magenta"
          subtitle="3 more to unlock"
        />
        <StatCard
          title="Completion"
          value={`${user.completionPercentage}%`}
          icon={<Target size={20} />}
          color="cyan"
          subtitle="Overall progress"
          change={{ value: 5, label: 'vs last week' }}
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - 2/3 width on large screens */}
        <div className="lg:col-span-2 space-y-6">
          {/* Overall Progress */}
          <div className="card-arcade p-5">
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
              Overall Progress
            </h3>
            <div className="space-y-4">
              <ProgressBar
                value={user.completionPercentage}
                max={100}
                label="Course Completion"
                variant="xp"
                size="lg"
              />
              <ProgressBar
                value={user.points}
                max={3000}
                label="XP to Next Level"
                variant="mana"
                size="md"
              />
              <ProgressBar
                value={user.badges}
                max={10}
                label="Badges Collection"
                variant="energy"
                size="md"
              />
            </div>
          </div>

          {/* Activity Feed */}
          <ActivityFeed />
        </div>

        {/* Right column - 1/3 width on large screens */}
        <div className="space-y-6">
          {/* Streak Counter */}
          <StreakCounter streak={user.streak} />

          {/* Recommended Module */}
          <RecommendedModule />
        </div>
      </div>
    </div>
  );
}
