'use client';

import React from 'react';
import { Shield, Users, BookOpen, BarChart3, Settings } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';
import { StatCard } from '@/components/ui/StatCard';

export default function AdminPage() {
  const { isAdmin } = useAuth();
  const { playSound } = useSound();

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <Shield size={48} className="text-neon-magenta mb-4" />
        <h1 className="text-xl font-bold text-gray-200 mb-2">Access Denied</h1>
        <p className="text-gray-500">You need admin privileges to view this page.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Admin Panel</h1>
        <p className="text-gray-500">Manage your learning platform</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value="1,247"
          icon={<Users size={20} />}
          color="cyan"
          change={{ value: 8, label: 'vs last month' }}
        />
        <StatCard
          title="Active Courses"
          value="24"
          icon={<BookOpen size={20} />}
          color="magenta"
        />
        <StatCard
          title="Completions"
          value="3,842"
          icon={<BarChart3 size={20} />}
          color="green"
          change={{ value: 15, label: 'vs last month' }}
        />
        <StatCard
          title="Avg. Score"
          value="87%"
          icon={<Settings size={20} />}
          color="yellow"
        />
      </div>

      {/* Quick Actions */}
      <div className="card-arcade p-6">
        <h2 className="text-lg font-semibold text-gray-200 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: 'Manage Users', icon: Users },
            { label: 'Edit Courses', icon: BookOpen },
            { label: 'View Analytics', icon: BarChart3 },
            { label: 'System Settings', icon: Settings },
            { label: 'Manage Badges', icon: Shield },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => playSound('click')}
              onMouseEnter={() => playSound('hover')}
              className="
                flex items-center gap-3 p-4 rounded-lg
                bg-arcade-bg border border-arcade-border
                hover:border-neon-cyan hover:text-neon-cyan
                transition-colors text-left
              "
            >
              <action.icon size={20} />
              <span className="font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
