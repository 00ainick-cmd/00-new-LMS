import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useOffline } from '../../contexts/OfflineContext';
import { getAllProgress, getAllModules } from '../../utils/db';
import styles from './Dashboard.module.css';

interface DashboardStats {
  modulesCompleted: number;
  totalModules: number;
  currentStreak: number;
  totalBadges: number;
}

export default function Dashboard() {
  const { online } = useOffline();
  const [stats, setStats] = useState<DashboardStats>({
    modulesCompleted: 0,
    totalModules: 8,
    currentStreak: 0,
    totalBadges: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const progress = await getAllProgress();
    const modules = await getAllModules();

    const completed = progress.filter(p => p.completed).length;

    setStats({
      modulesCompleted: completed,
      totalModules: Math.max(8, modules.length),
      currentStreak: calculateStreak(progress),
      totalBadges: Math.floor(completed / 2)
    });
  };

  const calculateStreak = (progress: { lastUpdated: number }[]): number => {
    // Simple streak calculation
    const today = new Date().setHours(0, 0, 0, 0);
    const recentActivity = progress.filter(p => {
      const activityDate = new Date(p.lastUpdated).setHours(0, 0, 0, 0);
      return today - activityDate < 7 * 24 * 60 * 60 * 1000;
    });
    return Math.min(recentActivity.length, 7);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className={styles.dashboard}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className={`${styles.title} pixel-text glow`}>WELCOME BACK</h1>
        <p className={styles.subtitle}>Ready to level up your skills?</p>
      </motion.div>

      <motion.div
        className={styles.statsGrid}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className={`${styles.statCard} card`} variants={itemVariants}>
          <span className={styles.statIcon}>📚</span>
          <div className={styles.statValue}>{stats.modulesCompleted}/{stats.totalModules}</div>
          <div className={styles.statLabel}>Modules</div>
        </motion.div>

        <motion.div className={`${styles.statCard} card`} variants={itemVariants}>
          <span className={styles.statIcon}>🔥</span>
          <div className={styles.statValue}>{stats.currentStreak}</div>
          <div className={styles.statLabel}>Day Streak</div>
        </motion.div>

        <motion.div className={`${styles.statCard} card`} variants={itemVariants}>
          <span className={styles.statIcon}>⭐</span>
          <div className={styles.statValue}>{stats.totalBadges}</div>
          <div className={styles.statLabel}>Badges</div>
        </motion.div>

        <motion.div className={`${styles.statCard} card`} variants={itemVariants}>
          <span className={styles.statIcon}>{online ? '🌐' : '📴'}</span>
          <div className={styles.statValue}>{online ? 'Online' : 'Offline'}</div>
          <div className={styles.statLabel}>Status</div>
        </motion.div>
      </motion.div>

      <motion.section
        className={styles.quickActions}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className={`${styles.sectionTitle} pixel-text`}>QUICK ACTIONS</h2>
        <div className={styles.actionGrid}>
          <Link to="/modules" className={`${styles.actionCard} card`}>
            <span className={styles.actionIcon}>▶️</span>
            <span className={styles.actionText}>Continue Learning</span>
          </Link>
          <Link to="/assessments" className={`${styles.actionCard} card`}>
            <span className={styles.actionIcon}>📝</span>
            <span className={styles.actionText}>Take Assessment</span>
          </Link>
          <Link to="/simulators" className={`${styles.actionCard} card`}>
            <span className={styles.actionIcon}>🎮</span>
            <span className={styles.actionText}>Practice Sims</span>
          </Link>
          <Link to="/downloads" className={`${styles.actionCard} card`}>
            <span className={styles.actionIcon}>📥</span>
            <span className={styles.actionText}>Offline Content</span>
          </Link>
        </div>
      </motion.section>

      <motion.section
        className={styles.recentActivity}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className={`${styles.sectionTitle} pixel-text`}>RECENT ACTIVITY</h2>
        <div className={styles.activityList}>
          <div className={styles.activityItem}>
            <span className={styles.activityIcon}>✅</span>
            <span className={styles.activityText}>Completed Module 1: Basics</span>
            <span className={styles.activityTime}>2h ago</span>
          </div>
          <div className={styles.activityItem}>
            <span className={styles.activityIcon}>⭐</span>
            <span className={styles.activityText}>Earned "Quick Learner" badge</span>
            <span className={styles.activityTime}>Yesterday</span>
          </div>
          <div className={styles.activityItem}>
            <span className={styles.activityIcon}>📝</span>
            <span className={styles.activityText}>Scored 85% on Assessment 1</span>
            <span className={styles.activityTime}>2 days ago</span>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
