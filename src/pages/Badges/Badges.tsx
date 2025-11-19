import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getAllBadges } from '../../utils/db';
import styles from './Badges.module.css';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'achievement' | 'progress' | 'special';
  earned: boolean;
  earnedAt?: number;
  requirement: string;
}

const allBadges: Badge[] = [
  {
    id: '1',
    name: 'First Steps',
    description: 'Complete your first module',
    icon: '🚀',
    category: 'progress',
    earned: true,
    earnedAt: Date.now() - 86400000 * 2,
    requirement: 'Complete 1 module'
  },
  {
    id: '2',
    name: 'Quick Learner',
    description: 'Complete 3 modules in one day',
    icon: '⚡',
    category: 'achievement',
    earned: true,
    earnedAt: Date.now() - 86400000,
    requirement: 'Complete 3 modules in 24 hours'
  },
  {
    id: '3',
    name: 'Perfect Score',
    description: 'Score 100% on any assessment',
    icon: '💯',
    category: 'achievement',
    earned: false,
    requirement: 'Get 100% on an assessment'
  },
  {
    id: '4',
    name: 'Dedicated Student',
    description: 'Maintain a 7-day learning streak',
    icon: '🔥',
    category: 'progress',
    earned: false,
    requirement: '7 consecutive days of learning'
  },
  {
    id: '5',
    name: 'Halfway There',
    description: 'Complete 50% of all modules',
    icon: '🎯',
    category: 'progress',
    earned: false,
    requirement: 'Complete half of all modules'
  },
  {
    id: '6',
    name: 'Night Owl',
    description: 'Study after midnight',
    icon: '🦉',
    category: 'special',
    earned: true,
    earnedAt: Date.now() - 86400000 * 5,
    requirement: 'Complete a module between 12 AM - 5 AM'
  },
  {
    id: '7',
    name: 'Simulator Master',
    description: 'Complete all simulator challenges',
    icon: '🎮',
    category: 'achievement',
    earned: false,
    requirement: 'Finish all simulator exercises'
  },
  {
    id: '8',
    name: 'Graduate',
    description: 'Complete all modules and assessments',
    icon: '🎓',
    category: 'special',
    earned: false,
    requirement: 'Complete the entire curriculum'
  }
];

export default function Badges() {
  const [badges, setBadges] = useState<Badge[]>(allBadges);
  const [filter, setFilter] = useState<'all' | 'earned' | 'locked'>('all');
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);

  useEffect(() => {
    loadBadges();
  }, []);

  const loadBadges = async () => {
    const earnedBadges = await getAllBadges();
    const updatedBadges = allBadges.map(badge => {
      const earned = earnedBadges.find(b => b.id === badge.id);
      if (earned) {
        return { ...badge, earned: true, earnedAt: earned.earnedAt };
      }
      return badge;
    });
    setBadges(updatedBadges);
  };

  const filteredBadges = badges.filter(badge => {
    if (filter === 'earned') return badge.earned;
    if (filter === 'locked') return !badge.earned;
    return true;
  });

  const earnedCount = badges.filter(b => b.earned).length;

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={styles.badges}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text glow`}>BADGE GALLERY</h1>
        <p className={styles.subtitle}>
          {earnedCount} / {badges.length} badges earned
        </p>
      </div>

      <div className={styles.filters}>
        <button
          className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'earned' ? styles.active : ''}`}
          onClick={() => setFilter('earned')}
        >
          Earned
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'locked' ? styles.active : ''}`}
          onClick={() => setFilter('locked')}
        >
          Locked
        </button>
      </div>

      <div className={styles.grid}>
        {filteredBadges.map((badge, index) => (
          <motion.button
            key={badge.id}
            className={`${styles.badgeCard} ${!badge.earned ? styles.locked : ''}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setSelectedBadge(badge)}
          >
            <span className={styles.badgeIcon}>{badge.icon}</span>
            <span className={styles.badgeName}>{badge.name}</span>
            {badge.earned && <span className={styles.checkmark}>✓</span>}
          </motion.button>
        ))}
      </div>

      {/* Badge Detail Modal */}
      {selectedBadge && (
        <motion.div
          className={styles.modalOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedBadge(null)}
        >
          <motion.div
            className={styles.modal}
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.modalClose}
              onClick={() => setSelectedBadge(null)}
            >
              ✕
            </button>

            <div className={`${styles.modalIcon} ${!selectedBadge.earned ? styles.lockedIcon : ''}`}>
              {selectedBadge.icon}
            </div>

            <h3 className={`${styles.modalTitle} pixel-text`}>{selectedBadge.name}</h3>
            <p className={styles.modalDescription}>{selectedBadge.description}</p>

            <div className={styles.modalMeta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Category</span>
                <span className={styles.metaValue}>{selectedBadge.category}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Status</span>
                <span className={`${styles.metaValue} ${selectedBadge.earned ? styles.earned : ''}`}>
                  {selectedBadge.earned ? 'Earned' : 'Locked'}
                </span>
              </div>
            </div>

            {selectedBadge.earned && selectedBadge.earnedAt && (
              <p className={styles.earnedDate}>
                Earned on {formatDate(selectedBadge.earnedAt)}
              </p>
            )}

            {!selectedBadge.earned && (
              <div className={styles.requirement}>
                <span className={styles.reqLabel}>Requirement:</span>
                <span className={styles.reqText}>{selectedBadge.requirement}</span>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
