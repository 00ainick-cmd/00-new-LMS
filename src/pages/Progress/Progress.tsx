import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getAllProgress } from '../../utils/db';
import styles from './Progress.module.css';

interface ProgressData {
  totalModules: number;
  completedModules: number;
  totalTime: number;
  streak: number;
  weeklyActivity: number[];
  skillLevels: {
    name: string;
    level: number;
    maxLevel: number;
  }[];
}

export default function Progress() {
  const [data, setData] = useState<ProgressData>({
    totalModules: 8,
    completedModules: 3,
    totalTime: 245,
    streak: 5,
    weeklyActivity: [2, 3, 1, 4, 2, 0, 1],
    skillLevels: [
      { name: 'Fundamentals', level: 8, maxLevel: 10 },
      { name: 'Advanced', level: 4, maxLevel: 10 },
      { name: 'Projects', level: 2, maxLevel: 10 },
      { name: 'Testing', level: 1, maxLevel: 10 }
    ]
  });

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const progress = await getAllProgress();
    const completed = progress.filter(p => p.completed).length;
    setData(prev => ({ ...prev, completedModules: Math.max(completed, prev.completedModules) }));
  };

  const completionPercentage = Math.round((data.completedModules / data.totalModules) * 100);
  const maxActivity = Math.max(...data.weeklyActivity, 1);
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className={styles.progress}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text glow`}>YOUR PROGRESS</h1>
      </div>

      {/* Overall Progress */}
      <motion.div
        className={`${styles.card} ${styles.overallCard}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.progressRing}>
          <svg viewBox="0 0 100 100">
            <circle
              className={styles.ringBg}
              cx="50"
              cy="50"
              r="40"
            />
            <circle
              className={styles.ringFill}
              cx="50"
              cy="50"
              r="40"
              strokeDasharray={`${completionPercentage * 2.51} 251`}
            />
          </svg>
          <div className={styles.ringText}>
            <span className={styles.ringValue}>{completionPercentage}%</span>
            <span className={styles.ringLabel}>Complete</span>
          </div>
        </div>
        <div className={styles.overallStats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{data.completedModules}/{data.totalModules}</span>
            <span className={styles.statLabel}>Modules</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{data.totalTime}m</span>
            <span className={styles.statLabel}>Total Time</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{data.streak}🔥</span>
            <span className={styles.statLabel}>Streak</span>
          </div>
        </div>
      </motion.div>

      {/* Weekly Activity */}
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className={`${styles.cardTitle} pixel-text`}>WEEKLY ACTIVITY</h3>
        <div className={styles.activityChart}>
          {data.weeklyActivity.map((activity, index) => (
            <div key={index} className={styles.activityBar}>
              <div
                className={styles.barFill}
                style={{ height: `${(activity / maxActivity) * 100}%` }}
              />
              <span className={styles.barLabel}>{days[index]}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Skill Levels */}
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className={`${styles.cardTitle} pixel-text`}>SKILL LEVELS</h3>
        <div className={styles.skills}>
          {data.skillLevels.map((skill) => (
            <div key={skill.name} className={styles.skill}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillLevel}>Lvl {skill.level}</span>
              </div>
              <div className={styles.skillBar}>
                <div
                  className={styles.skillFill}
                  style={{ width: `${(skill.level / skill.maxLevel) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Achievements Table - Cards on Mobile */}
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className={`${styles.cardTitle} pixel-text`}>RECENT ACHIEVEMENTS</h3>

        {/* Desktop Table */}
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Achievement</th>
                <th>Date</th>
                <th>Points</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Completed Module 1</td>
                <td>Nov 17</td>
                <td>+100</td>
              </tr>
              <tr>
                <td>Perfect Quiz Score</td>
                <td>Nov 16</td>
                <td>+50</td>
              </tr>
              <tr>
                <td>5 Day Streak</td>
                <td>Nov 15</td>
                <td>+25</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className={styles.mobileCards}>
          <div className={styles.achievementCard}>
            <div className={styles.achievementMain}>
              <span className={styles.achievementName}>Completed Module 1</span>
              <span className={styles.achievementPoints}>+100</span>
            </div>
            <span className={styles.achievementDate}>Nov 17</span>
          </div>
          <div className={styles.achievementCard}>
            <div className={styles.achievementMain}>
              <span className={styles.achievementName}>Perfect Quiz Score</span>
              <span className={styles.achievementPoints}>+50</span>
            </div>
            <span className={styles.achievementDate}>Nov 16</span>
          </div>
          <div className={styles.achievementCard}>
            <div className={styles.achievementMain}>
              <span className={styles.achievementName}>5 Day Streak</span>
              <span className={styles.achievementPoints}>+25</span>
            </div>
            <span className={styles.achievementDate}>Nov 15</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
