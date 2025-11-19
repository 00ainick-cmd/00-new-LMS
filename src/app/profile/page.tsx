'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { ALL_BADGES, getLevelFromPoints, getProgressToNextLevel } from '@/data/badges';
import { AVATAR_OPTIONS, TITLE_OPTIONS, COMPANIES } from '@/data/avatars';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  const { user, setUser, soundEnabled, toggleSound } = useStore();
  const [activeTab, setActiveTab] = useState<'general' | 'avatar' | 'badges' | 'titles'>('general');
  const [displayName, setDisplayName] = useState(user.displayName);

  const currentLevel = getLevelFromPoints(user.totalPoints);
  const progress = getProgressToNextLevel(user.totalPoints);

  const handleNameSave = () => {
    if (displayName.trim()) {
      setUser({ displayName: displayName.trim() });
    }
  };

  const handleAvatarSelect = (avatarSrc: string) => {
    setUser({ avatar: avatarSrc });
  };

  const handleTitleSelect = (title: string) => {
    setUser({ title });
  };

  const handleCompanySelect = (company: string) => {
    setUser({ company });
  };

  const handleFeaturedBadgeToggle = (badgeId: string) => {
    const currentFeatured = user.featuredBadges || [];

    if (currentFeatured.includes(badgeId)) {
      setUser({
        featuredBadges: currentFeatured.filter(id => id !== badgeId),
      });
    } else if (currentFeatured.length < 5) {
      setUser({
        featuredBadges: [...currentFeatured, badgeId],
      });
    }
  };

  const earnedBadges = ALL_BADGES.filter(badge =>
    user.badges.some(ub => ub.badgeId === badge.id)
  );

  // Calculate stats
  const completionRate = Math.floor(
    (user.stats.coursesCompleted / user.stats.totalCourses) * 100
  );

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'avatar', label: 'Avatar', icon: '👤' },
    { id: 'badges', label: 'Featured', icon: '🎖️' },
    { id: 'titles', label: 'Titles', icon: '🏷️' },
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="arcade-card p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          {/* Avatar */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto rounded-xl bg-arcade-purple border-4 border-arcade-cyan flex items-center justify-center text-5xl mb-2">
              {user.avatar}
            </div>
            <div
              className="text-xs font-bold"
              style={{ color: currentLevel.color }}
            >
              Lvl {currentLevel.level}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-pixel text-lg text-arcade-cyan mb-1">
              {user.displayName}
            </h1>
            <p className="text-gray-400 mb-2">{user.title}</p>
            {user.company && (
              <p className="text-sm text-arcade-yellow">{user.company}</p>
            )}
          </div>

          {/* Stats Summary */}
          <div className="text-center md:text-right">
            <div className="font-pixel text-2xl text-arcade-yellow mb-1">
              {user.totalPoints.toLocaleString()} PTS
            </div>
            <div className="text-sm text-gray-400 mb-2">{currentLevel.name}</div>
            <div className="w-32 mx-auto md:ml-auto md:mr-0">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Featured Badges */}
        {user.featuredBadges && user.featuredBadges.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-700">
            <h3 className="text-xs text-gray-400 mb-3">FEATURED BADGES</h3>
            <div className="flex gap-3 justify-center md:justify-start">
              {user.featuredBadges.map(badgeId => {
                const badge = ALL_BADGES.find(b => b.id === badgeId);
                if (!badge) return null;
                return (
                  <div
                    key={badgeId}
                    className="w-12 h-12 rounded-lg bg-arcade-dark border-2 border-arcade-cyan/50 flex items-center justify-center text-2xl"
                    title={badge.name}
                  >
                    {badge.icon}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="arcade-card p-4 text-center">
          <div className="text-2xl mb-2">⏱️</div>
          <div className="stat-value text-lg">
            {Math.floor(user.stats.totalTimePlayed / 60)}h
          </div>
          <div className="text-xs text-gray-400">Time Played</div>
        </div>
        <div className="arcade-card p-4 text-center">
          <div className="text-2xl mb-2">🔥</div>
          <div className="stat-value text-lg">{user.stats.currentStreak}</div>
          <div className="text-xs text-gray-400">Current Streak</div>
        </div>
        <div className="arcade-card p-4 text-center">
          <div className="text-2xl mb-2">📊</div>
          <div className="stat-value text-lg">{completionRate}%</div>
          <div className="text-xs text-gray-400">Completion</div>
        </div>
        <div className="arcade-card p-4 text-center">
          <div className="text-2xl mb-2">💯</div>
          <div className="stat-value text-lg">{user.stats.perfectScores}</div>
          <div className="text-xs text-gray-400">Perfect Scores</div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-2 border-b border-gray-700"
      >
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 flex items-center gap-2 text-sm transition-colors ${
              activeTab === tab.id
                ? 'tab-active'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span>{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </motion.div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="arcade-card p-6"
      >
        {activeTab === 'general' && (
          <div className="space-y-6">
            <h2 className="font-pixel text-sm text-arcade-cyan mb-4">
              GENERAL SETTINGS
            </h2>

            {/* Display Name */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Display Name
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="arcade-input flex-1"
                  maxLength={20}
                />
                <button onClick={handleNameSave} className="arcade-btn">
                  SAVE
                </button>
              </div>
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Company / Repair Station
              </label>
              <select
                value={user.company || ''}
                onChange={(e) => handleCompanySelect(e.target.value)}
                className="arcade-input w-full"
              >
                <option value="">Select Company</option>
                {COMPANIES.map(company => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
            </div>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm">Achievement Sounds</div>
                <div className="text-xs text-gray-400">
                  Play sound when earning badges
                </div>
              </div>
              <button
                onClick={toggleSound}
                className={`px-4 py-2 rounded ${
                  soundEnabled
                    ? 'bg-arcade-green text-black'
                    : 'bg-gray-700 text-gray-300'
                }`}
              >
                {soundEnabled ? '🔊 ON' : '🔇 OFF'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'avatar' && (
          <div>
            <h2 className="font-pixel text-sm text-arcade-cyan mb-4">
              SELECT AVATAR
            </h2>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
              {AVATAR_OPTIONS.map(avatar => {
                const isLocked =
                  avatar.unlockRequirement &&
                  !checkAvatarUnlocked(avatar, user);
                const isSelected = user.avatar === avatar.src;

                return (
                  <button
                    key={avatar.id}
                    onClick={() => !isLocked && handleAvatarSelect(avatar.src)}
                    disabled={isLocked}
                    className={`avatar-option w-12 h-12 rounded-lg border-2 flex items-center justify-center text-2xl ${
                      isSelected
                        ? 'selected border-arcade-cyan bg-arcade-cyan/20'
                        : isLocked
                        ? 'opacity-30 cursor-not-allowed border-gray-600'
                        : 'border-gray-600 hover:border-gray-400 bg-black/30'
                    }`}
                    title={
                      isLocked
                        ? `Locked: ${avatar.unlockRequirement}`
                        : avatar.name
                    }
                  >
                    {avatar.src}
                    {isLocked && (
                      <span className="absolute text-xs">🔒</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'badges' && (
          <div>
            <h2 className="font-pixel text-sm text-arcade-cyan mb-2">
              FEATURED BADGES
            </h2>
            <p className="text-xs text-gray-400 mb-4">
              Select up to 5 badges to display on your profile (
              {user.featuredBadges?.length || 0}/5 selected)
            </p>

            {earnedBadges.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                No badges earned yet. Start learning to earn badges!
              </p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {earnedBadges.map(badge => {
                  const isSelected = user.featuredBadges?.includes(badge.id);
                  const canSelect =
                    isSelected || (user.featuredBadges?.length || 0) < 5;

                  return (
                    <button
                      key={badge.id}
                      onClick={() => handleFeaturedBadgeToggle(badge.id)}
                      disabled={!canSelect}
                      className={`p-3 rounded-lg border-2 text-center transition-all ${
                        isSelected
                          ? 'border-arcade-cyan bg-arcade-cyan/20'
                          : canSelect
                          ? 'border-gray-600 hover:border-gray-400 bg-black/30'
                          : 'opacity-30 cursor-not-allowed border-gray-700'
                      }`}
                    >
                      <div className="text-2xl mb-1">{badge.icon}</div>
                      <div className="text-xs truncate">{badge.name}</div>
                      {isSelected && (
                        <div className="text-xs text-arcade-cyan mt-1">✓</div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'titles' && (
          <div>
            <h2 className="font-pixel text-sm text-arcade-cyan mb-4">
              SELECT TITLE
            </h2>
            <div className="space-y-2">
              {TITLE_OPTIONS.map(titleOption => {
                const isUnlocked =
                  titleOption.unlocked ||
                  checkTitleUnlocked(titleOption, user);
                const isSelected = user.title === titleOption.title;

                return (
                  <button
                    key={titleOption.id}
                    onClick={() =>
                      isUnlocked && handleTitleSelect(titleOption.title)
                    }
                    disabled={!isUnlocked}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      isSelected
                        ? 'border-arcade-cyan bg-arcade-cyan/20'
                        : isUnlocked
                        ? 'border-gray-600 hover:border-gray-400 bg-black/30'
                        : 'opacity-30 cursor-not-allowed border-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold">{titleOption.title}</div>
                        <div className="text-xs text-gray-400">
                          {titleOption.requirement}
                        </div>
                      </div>
                      {isSelected && (
                        <span className="text-arcade-cyan">✓</span>
                      )}
                      {!isUnlocked && <span className="text-xl">🔒</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>

      {/* Detailed Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="arcade-card p-6"
      >
        <h2 className="font-pixel text-sm text-arcade-pink mb-4">
          DETAILED STATS
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Time Played</span>
              <span>{Math.floor(user.stats.totalTimePlayed / 60)}h {user.stats.totalTimePlayed % 60}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Current Streak</span>
              <span className="text-orange-400">{user.stats.currentStreak} days 🔥</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Longest Streak</span>
              <span>{user.stats.longestStreak} days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Courses Completed</span>
              <span>{user.stats.coursesCompleted}/{user.stats.totalCourses}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Assessments Taken</span>
              <span>{user.stats.assessmentsTaken}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Perfect Scores</span>
              <span className="text-arcade-yellow">{user.stats.perfectScores} 💯</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Average Score</span>
              <span>{user.stats.averageScore}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Badges Earned</span>
              <span className="text-arcade-cyan">{user.badges.length} 🎖️</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Helper functions
function checkAvatarUnlocked(avatar: typeof AVATAR_OPTIONS[0], user: any): boolean {
  if (!avatar.unlockRequirement) return true;

  const req = avatar.unlockRequirement.toLowerCase();

  if (req.includes('night owl')) {
    return user.badges.some((b: any) => b.badgeId === 'night-owl');
  }
  if (req.includes('master level')) {
    return user.level >= 5;
  }
  if (req.includes('unstoppable')) {
    return user.badges.some((b: any) => b.badgeId === 'unstoppable');
  }
  if (req.includes('1000 points')) {
    return user.totalPoints >= 1000;
  }
  if (req.includes('completionist')) {
    return user.badges.some((b: any) => b.badgeId === 'completionist');
  }
  if (req.includes('#1 on leaderboard')) {
    return false; // Would need to check actual leaderboard
  }

  return false;
}

function checkTitleUnlocked(title: typeof TITLE_OPTIONS[0], user: any): boolean {
  const req = title.requirement.toLowerCase();

  if (title.id === 'newcomer') return true;

  if (req.includes('5 modules')) {
    return user.stats.coursesCompleted >= 5;
  }
  if (req.includes('all communication badges')) {
    return user.badges.filter((b: any) =>
      ALL_BADGES.find(badge => badge.id === b.badgeId && badge.category === 'communication')
    ).length >= 4;
  }
  if (req.includes('all analysis badges')) {
    return user.badges.filter((b: any) =>
      ALL_BADGES.find(badge => badge.id === b.badgeId && badge.category === 'analysis')
    ).length >= 4;
  }
  if (req.includes('all execution badges')) {
    return user.badges.filter((b: any) =>
      ALL_BADGES.find(badge => badge.id === b.badgeId && badge.category === 'execution')
    ).length >= 4;
  }
  if (req.includes('all technical badges')) {
    return user.badges.filter((b: any) =>
      ALL_BADGES.find(badge => badge.id === b.badgeId && badge.category === 'technical')
    ).length >= 4;
  }
  if (req.includes('night owl badge')) {
    return user.badges.some((b: any) => b.badgeId === 'night-owl');
  }
  if (req.includes('speed runner badge')) {
    return user.badges.some((b: any) => b.badgeId === 'speed-runner');
  }
  if (req.includes('5 perfect score')) {
    return user.stats.perfectScores >= 5;
  }
  if (req.includes('30-day streak')) {
    return user.stats.longestStreak >= 30;
  }
  if (req.includes('500 points')) {
    return user.totalPoints >= 500;
  }
  if (req.includes('1000 points')) {
    return user.totalPoints >= 1000;
  }
  if (req.includes('all badges')) {
    return user.badges.length >= ALL_BADGES.length;
  }
  if (req.includes('grandmaster level')) {
    return user.level >= 6;
  }

  return false;
}
