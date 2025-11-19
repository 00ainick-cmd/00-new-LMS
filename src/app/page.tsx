'use client';

import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { ALL_BADGES, getLevelFromPoints, getProgressToNextLevel, BADGE_CATEGORIES } from '@/data/badges';
import { motion } from 'framer-motion';

export default function Home() {
  const { user, activities, earnBadge } = useStore();
  const currentLevel = getLevelFromPoints(user.totalPoints);
  const progress = getProgressToNextLevel(user.totalPoints);

  // Demo function to earn a random badge
  const earnRandomBadge = () => {
    const unearned = ALL_BADGES.filter(b => !user.badges.some(ub => ub.badgeId === b.id));
    if (unearned.length > 0) {
      const randomBadge = unearned[Math.floor(Math.random() * unearned.length)];
      earnBadge(randomBadge.id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="arcade-card p-8 text-center"
      >
        <h1 className="font-pixel text-lg sm:text-2xl text-arcade-cyan glow-cyan mb-4">
          WELCOME BACK
        </h1>
        <div className="text-4xl mb-4">{user.avatar}</div>
        <h2 className="text-xl font-bold mb-2">{user.displayName}</h2>
        <p className="text-gray-400 mb-6">{user.title}</p>

        {/* Level Progress */}
        <div className="max-w-md mx-auto mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span style={{ color: currentLevel.color }}>
              Lvl {currentLevel.level} - {currentLevel.name}
            </span>
            <span className="text-arcade-yellow">{user.totalPoints} pts</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Demo Button */}
        <button onClick={earnRandomBadge} className="arcade-btn">
          EARN RANDOM BADGE
        </button>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="arcade-card p-4 text-center"
        >
          <div className="text-3xl mb-2">🎖️</div>
          <div className="stat-value text-xl">{user.badges.length}</div>
          <div className="text-xs text-gray-400">Badges Earned</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="arcade-card p-4 text-center"
        >
          <div className="text-3xl mb-2">🔥</div>
          <div className="stat-value text-xl">{user.stats.currentStreak}</div>
          <div className="text-xs text-gray-400">Day Streak</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="arcade-card p-4 text-center"
        >
          <div className="text-3xl mb-2">📚</div>
          <div className="stat-value text-xl">{user.stats.coursesCompleted}</div>
          <div className="text-xs text-gray-400">Courses Done</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="arcade-card p-4 text-center"
        >
          <div className="text-3xl mb-2">💯</div>
          <div className="stat-value text-xl">{user.stats.perfectScores}</div>
          <div className="text-xs text-gray-400">Perfect Scores</div>
        </motion.div>
      </div>

      {/* Category Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="arcade-card p-6"
      >
        <h3 className="font-pixel text-xs text-arcade-cyan mb-4">CAET PROGRESS</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {BADGE_CATEGORIES.map((category) => {
            const categoryBadges = ALL_BADGES.filter(b => b.category === category.id);
            const earnedCount = categoryBadges.filter(b =>
              user.badges.some(ub => ub.badgeId === b.id)
            ).length;
            const progress = Math.floor((earnedCount / categoryBadges.length) * 100);

            return (
              <div key={category.id} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span style={{ color: category.color }}>{category.name}</span>
                  <span className="text-gray-400">
                    {earnedCount}/{categoryBadges.length}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: category.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="arcade-card p-6"
      >
        <h3 className="font-pixel text-xs text-arcade-cyan mb-4">RECENT ACTIVITY</h3>
        <div className="space-y-3">
          {activities.slice(0, 5).map((activity) => (
            <div
              key={activity.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-black/30"
            >
              <div className="text-2xl">{activity.avatar}</div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-bold text-arcade-yellow">
                    {activity.displayName}
                  </span>{' '}
                  {activity.content}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(activity.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Links */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Link href="/badges">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="arcade-card p-6 text-center hover:border-arcade-pink cursor-pointer"
          >
            <div className="text-4xl mb-3">🎖️</div>
            <h4 className="font-pixel text-xs text-arcade-pink">BADGE SHOWCASE</h4>
            <p className="text-xs text-gray-400 mt-2">View all badges</p>
          </motion.div>
        </Link>

        <Link href="/leaderboard">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="arcade-card p-6 text-center hover:border-arcade-yellow cursor-pointer"
          >
            <div className="text-4xl mb-3">🏆</div>
            <h4 className="font-pixel text-xs text-arcade-yellow">LEADERBOARD</h4>
            <p className="text-xs text-gray-400 mt-2">Global rankings</p>
          </motion.div>
        </Link>

        <Link href="/profile">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="arcade-card p-6 text-center hover:border-arcade-green cursor-pointer"
          >
            <div className="text-4xl mb-3">⚙️</div>
            <h4 className="font-pixel text-xs text-arcade-green">CUSTOMIZE</h4>
            <p className="text-xs text-gray-400 mt-2">Edit your profile</p>
          </motion.div>
        </Link>
      </div>
    </div>
  );
}
