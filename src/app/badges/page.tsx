'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { ALL_BADGES, BADGE_CATEGORIES, RARITY_CONFIG, getLevelFromPoints, getProgressToNextLevel } from '@/data/badges';
import { BadgeCategory, BadgeRarity } from '@/types';
import { motion } from 'framer-motion';

export default function BadgesPage() {
  const { user } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<BadgeCategory | 'all'>('all');
  const [selectedRarity, setSelectedRarity] = useState<BadgeRarity | 'all'>('all');

  const currentLevel = getLevelFromPoints(user.totalPoints);
  const progress = getProgressToNextLevel(user.totalPoints);

  const filteredBadges = ALL_BADGES.filter(badge => {
    if (selectedCategory !== 'all' && badge.category !== selectedCategory) return false;
    if (selectedRarity !== 'all' && badge.rarity !== selectedRarity) return false;
    return true;
  });

  const hasBadge = (badgeId: string) => user.badges.some(b => b.badgeId === badgeId);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="arcade-card p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-pixel text-lg text-arcade-cyan glow-cyan mb-2">
              BADGE SHOWCASE
            </h1>
            <p className="text-gray-400 text-sm">
              Collect badges by completing courses and achieving milestones
            </p>
          </div>

          {/* Total Points & Level */}
          <div className="text-right">
            <div className="font-pixel text-2xl text-arcade-yellow mb-1">
              {user.totalPoints.toLocaleString()} PTS
            </div>
            <div className="text-sm" style={{ color: currentLevel.color }}>
              Level {currentLevel.level} - {currentLevel.name}
            </div>
            <div className="w-48 mt-2">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Category Progress Bars */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="arcade-card p-6"
      >
        <h2 className="font-pixel text-xs text-arcade-pink mb-4">CATEGORY PROGRESS</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGE_CATEGORIES.map((category) => {
            const categoryBadges = ALL_BADGES.filter(b => b.category === category.id);
            const earnedCount = categoryBadges.filter(b => hasBadge(b.id)).length;
            const progressPct = Math.floor((earnedCount / categoryBadges.length) * 100);
            const totalPoints = categoryBadges
              .filter(b => hasBadge(b.id))
              .reduce((sum, b) => sum + b.points, 0);

            return (
              <div
                key={category.id}
                className="p-4 rounded-lg bg-black/30 border border-gray-700/50"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="font-bold text-sm" style={{ color: category.color }}>
                    {category.name}
                  </span>
                </div>
                <div className="text-xs text-gray-400 mb-2">
                  {earnedCount}/{categoryBadges.length} badges • {totalPoints} pts
                </div>
                <div className="progress-bar">
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: category.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-4"
      >
        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Category:</span>
          <div className="flex gap-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded text-xs ${
                selectedCategory === 'all'
                  ? 'bg-arcade-cyan text-black'
                  : 'bg-black/30 text-gray-300'
              }`}
            >
              All
            </button>
            {BADGE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded text-xs ${
                  selectedCategory === cat.id
                    ? 'text-black'
                    : 'bg-black/30'
                }`}
                style={{
                  backgroundColor:
                    selectedCategory === cat.id ? cat.color : undefined,
                  color: selectedCategory === cat.id ? 'black' : cat.color,
                }}
              >
                {cat.name[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Rarity Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Rarity:</span>
          <div className="flex gap-1">
            <button
              onClick={() => setSelectedRarity('all')}
              className={`px-3 py-1 rounded text-xs ${
                selectedRarity === 'all'
                  ? 'bg-arcade-cyan text-black'
                  : 'bg-black/30 text-gray-300'
              }`}
            >
              All
            </button>
            {Object.entries(RARITY_CONFIG).map(([key, config]) => (
              <button
                key={key}
                onClick={() => setSelectedRarity(key as BadgeRarity)}
                className={`px-3 py-1 rounded text-xs ${
                  selectedRarity === key ? 'text-black' : 'bg-black/30'
                }`}
                style={{
                  backgroundColor:
                    selectedRarity === key ? config.color : undefined,
                  color: selectedRarity === key ? 'black' : config.color,
                }}
              >
                {config.name}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Badge Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
      >
        {filteredBadges.map((badge, index) => {
          const isEarned = hasBadge(badge.id);
          const rarityConfig = RARITY_CONFIG[badge.rarity];
          const earnedBadge = user.badges.find(b => b.badgeId === badge.id);

          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              className={`arcade-card p-4 text-center relative ${
                isEarned ? `badge-${badge.rarity}` : 'opacity-50 grayscale'
              }`}
            >
              {/* Rarity Indicator */}
              <div
                className="absolute top-2 right-2 w-2 h-2 rounded-full"
                style={{ backgroundColor: rarityConfig.color }}
                title={rarityConfig.name}
              />

              {/* Badge Icon */}
              <div
                className={`w-16 h-16 mx-auto mb-3 rounded-lg border-2 flex items-center justify-center text-3xl bg-arcade-dark/50 ${
                  isEarned ? '' : 'border-gray-600'
                }`}
                style={{
                  borderColor: isEarned ? rarityConfig.color : undefined,
                }}
              >
                {badge.icon}
              </div>

              {/* Badge Name */}
              <h3
                className="font-bold text-xs mb-1 truncate"
                style={{ color: isEarned ? rarityConfig.color : '#6b7280' }}
              >
                {badge.name}
              </h3>

              {/* Description */}
              <p className="text-xs text-gray-400 mb-2 line-clamp-2">
                {badge.description}
              </p>

              {/* Points */}
              <div className="text-xs font-pixel" style={{ color: rarityConfig.color }}>
                {badge.points} PTS
              </div>

              {/* Earned Date */}
              {isEarned && earnedBadge && (
                <div className="text-xs text-green-400 mt-2">
                  ✓ {new Date(earnedBadge.earnedAt).toLocaleDateString()}
                </div>
              )}

              {/* Requirement (if not earned) */}
              {!isEarned && (
                <div className="text-xs text-gray-500 mt-2 italic">
                  {badge.requirement}
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="arcade-card p-6"
      >
        <h2 className="font-pixel text-xs text-arcade-green mb-4">COLLECTION STATS</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="stat-value">
              {user.badges.length}/{ALL_BADGES.length}
            </div>
            <div className="text-xs text-gray-400">Total Badges</div>
          </div>
          <div>
            <div className="stat-value text-gray-400">
              {ALL_BADGES.filter(b => b.rarity === 'common' && hasBadge(b.id)).length}
            </div>
            <div className="text-xs text-gray-400">Common</div>
          </div>
          <div>
            <div className="stat-value text-blue-400">
              {ALL_BADGES.filter(b => b.rarity === 'rare' && hasBadge(b.id)).length}
            </div>
            <div className="text-xs text-gray-400">Rare</div>
          </div>
          <div>
            <div className="stat-value text-purple-400">
              {ALL_BADGES.filter(b => b.rarity === 'epic' && hasBadge(b.id)).length}
            </div>
            <div className="text-xs text-gray-400">Epic</div>
          </div>
          <div>
            <div className="stat-value text-yellow-400">
              {ALL_BADGES.filter(b => b.rarity === 'legendary' && hasBadge(b.id)).length}
            </div>
            <div className="text-xs text-gray-400">Legendary</div>
          </div>
          <div>
            <div className="stat-value text-arcade-cyan">
              {Math.floor((user.badges.length / ALL_BADGES.length) * 100)}%
            </div>
            <div className="text-xs text-gray-400">Completion</div>
          </div>
          <div>
            <div className="stat-value text-arcade-yellow">
              {user.badges.reduce((sum, ub) => {
                const badge = ALL_BADGES.find(b => b.id === ub.badgeId);
                return sum + (badge?.points || 0);
              }, 0)}
            </div>
            <div className="text-xs text-gray-400">Points from Badges</div>
          </div>
          <div>
            <div className="stat-value text-arcade-pink">
              {user.badges.length > 0
                ? Math.floor(
                    user.badges.reduce((sum, ub) => {
                      const badge = ALL_BADGES.find(b => b.id === ub.badgeId);
                      return sum + (badge?.points || 0);
                    }, 0) / user.badges.length
                  )
                : 0}
            </div>
            <div className="text-xs text-gray-400">Avg Points/Badge</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
