'use client';

import { useState, useMemo } from 'react';
import { useStore } from '@/store/useStore';
import { LeaderboardFilter, LeaderboardScope } from '@/types';
import { COMPANIES } from '@/data/avatars';
import { motion } from 'framer-motion';

export default function LeaderboardPage() {
  const { leaderboard, user } = useStore();
  const [filter, setFilter] = useState<LeaderboardFilter>('allTime');
  const [scope, setScope] = useState<LeaderboardScope>('global');
  const [selectedCompany, setSelectedCompany] = useState<string>('');

  // Apply filters to leaderboard
  const filteredLeaderboard = useMemo(() => {
    let filtered = [...leaderboard];

    // Apply time filter (mock - in real app would filter by date)
    if (filter === 'weekly') {
      filtered = filtered.map(entry => ({
        ...entry,
        totalPoints: Math.floor(entry.totalPoints * 0.1),
      }));
    } else if (filter === 'monthly') {
      filtered = filtered.map(entry => ({
        ...entry,
        totalPoints: Math.floor(entry.totalPoints * 0.4),
      }));
    }

    // Apply company filter
    if (scope === 'company' && selectedCompany) {
      filtered = filtered.filter(entry => entry.company === selectedCompany);
    }

    // Re-sort and re-rank
    filtered.sort((a, b) => b.totalPoints - a.totalPoints);
    filtered = filtered.map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));

    return filtered;
  }, [leaderboard, filter, scope, selectedCompany]);

  // Find user's position
  const userRank = useMemo(() => {
    const allUsers = [...filteredLeaderboard, {
      userId: user.id,
      displayName: user.displayName,
      avatar: user.avatar,
      title: user.title,
      company: user.company,
      totalPoints: user.totalPoints,
      level: user.level,
      rank: 0,
      badgeCount: user.badges.length,
      streak: user.stats.currentStreak,
    }];

    allUsers.sort((a, b) => b.totalPoints - a.totalPoints);
    const userIndex = allUsers.findIndex(u => u.userId === user.id);
    return userIndex + 1;
  }, [filteredLeaderboard, user]);

  const getRankStyle = (rank: number) => {
    if (rank === 1) return 'leaderboard-rank-1';
    if (rank === 2) return 'leaderboard-rank-2';
    if (rank === 3) return 'leaderboard-rank-3';
    return '';
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="arcade-card p-6 text-center"
      >
        <h1 className="font-pixel text-lg sm:text-2xl text-arcade-yellow glow-yellow mb-2">
          HIGH SCORES
        </h1>
        <p className="text-gray-400 text-sm">
          Top technicians ranked by points
        </p>
      </motion.div>

      {/* User's Rank */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="arcade-card p-4 border-arcade-cyan"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-3xl">{user.avatar}</div>
            <div>
              <div className="font-bold text-arcade-cyan">{user.displayName}</div>
              <div className="text-xs text-gray-400">Your Position</div>
            </div>
          </div>
          <div className="text-right">
            <div className="font-pixel text-xl text-arcade-yellow">
              #{userRank}
            </div>
            <div className="text-sm text-gray-400">
              {user.totalPoints.toLocaleString()} pts
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-4 items-center justify-between"
      >
        {/* Time Filter */}
        <div className="flex gap-2">
          {(['weekly', 'monthly', 'allTime'] as LeaderboardFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded font-pixel text-xs ${
                filter === f
                  ? 'bg-arcade-pink text-white'
                  : 'bg-black/30 text-gray-300 hover:bg-black/50'
              }`}
            >
              {f === 'allTime' ? 'ALL TIME' : f.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Scope Filter */}
        <div className="flex gap-2 items-center">
          <button
            onClick={() => setScope('global')}
            className={`px-4 py-2 rounded font-pixel text-xs ${
              scope === 'global'
                ? 'bg-arcade-cyan text-black'
                : 'bg-black/30 text-gray-300 hover:bg-black/50'
            }`}
          >
            GLOBAL
          </button>
          <button
            onClick={() => setScope('company')}
            className={`px-4 py-2 rounded font-pixel text-xs ${
              scope === 'company'
                ? 'bg-arcade-green text-black'
                : 'bg-black/30 text-gray-300 hover:bg-black/50'
            }`}
          >
            COMPANY
          </button>

          {scope === 'company' && (
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="arcade-input text-xs py-2"
            >
              <option value="">All Companies</option>
              {COMPANIES.map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
            </select>
          )}
        </div>
      </motion.div>

      {/* Leaderboard Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="arcade-card overflow-hidden"
      >
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-2 p-4 border-b border-arcade-cyan/30 bg-black/30 font-pixel text-xs text-gray-400">
          <div className="col-span-1">RANK</div>
          <div className="col-span-4 sm:col-span-3">PLAYER</div>
          <div className="col-span-2 hidden sm:block">TITLE</div>
          <div className="col-span-2 text-right">POINTS</div>
          <div className="col-span-2 text-right hidden sm:block">BADGES</div>
          <div className="col-span-2 text-right">STREAK</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-800">
          {filteredLeaderboard.map((entry, index) => (
            <motion.div
              key={entry.userId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className={`grid grid-cols-12 gap-2 p-4 items-center leaderboard-row ${getRankStyle(entry.rank)}`}
            >
              {/* Rank */}
              <div className="col-span-1">
                <span
                  className={`font-pixel text-sm ${
                    entry.rank <= 3 ? 'text-xl' : 'text-gray-400'
                  }`}
                >
                  {getRankIcon(entry.rank)}
                </span>
              </div>

              {/* Player */}
              <div className="col-span-4 sm:col-span-3 flex items-center gap-2">
                <div className="text-2xl">{entry.avatar}</div>
                <div className="truncate">
                  <div className="font-bold text-sm truncate">
                    {entry.displayName}
                  </div>
                  <div className="text-xs text-gray-500 truncate sm:hidden">
                    {entry.title}
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="col-span-2 hidden sm:block">
                <span className="text-xs text-gray-400">{entry.title}</span>
              </div>

              {/* Points */}
              <div className="col-span-2 text-right">
                <span className="font-pixel text-sm text-arcade-yellow">
                  {entry.totalPoints.toLocaleString()}
                </span>
              </div>

              {/* Badges */}
              <div className="col-span-2 text-right hidden sm:block">
                <span className="text-sm text-arcade-pink">
                  {entry.badgeCount} 🎖️
                </span>
              </div>

              {/* Streak */}
              <div className="col-span-2 text-right">
                <span className="text-sm text-orange-400">
                  {entry.streak}🔥
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredLeaderboard.length === 0 && (
          <div className="p-8 text-center text-gray-400">
            No players found for selected filters
          </div>
        )}
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid sm:grid-cols-3 gap-4"
      >
        <div className="arcade-card p-4 text-center">
          <div className="text-3xl mb-2">👥</div>
          <div className="stat-value text-lg">{filteredLeaderboard.length}</div>
          <div className="text-xs text-gray-400">Total Players</div>
        </div>
        <div className="arcade-card p-4 text-center">
          <div className="text-3xl mb-2">⭐</div>
          <div className="stat-value text-lg">
            {filteredLeaderboard.length > 0
              ? Math.floor(
                  filteredLeaderboard.reduce((sum, e) => sum + e.totalPoints, 0) /
                    filteredLeaderboard.length
                ).toLocaleString()
              : 0}
          </div>
          <div className="text-xs text-gray-400">Avg Points</div>
        </div>
        <div className="arcade-card p-4 text-center">
          <div className="text-3xl mb-2">🔥</div>
          <div className="stat-value text-lg">
            {filteredLeaderboard.length > 0
              ? Math.max(...filteredLeaderboard.map(e => e.streak))
              : 0}
          </div>
          <div className="text-xs text-gray-400">Longest Streak</div>
        </div>
      </motion.div>
    </div>
  );
}
