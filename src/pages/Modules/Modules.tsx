import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSwipe } from '../../hooks/useSwipe';
import { useOffline } from '../../contexts/OfflineContext';
import { getAllModules, getProgress } from '../../utils/db';
import styles from './Modules.module.css';

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  isDownloaded: boolean;
}

// Sample modules data
const sampleModules: Module[] = [
  {
    id: '1',
    title: 'Getting Started',
    description: 'Learn the fundamentals and set up your environment',
    duration: '30 min',
    difficulty: 'Beginner',
    progress: 100,
    isDownloaded: false
  },
  {
    id: '2',
    title: 'Core Concepts',
    description: 'Understanding the core principles and best practices',
    duration: '45 min',
    difficulty: 'Beginner',
    progress: 60,
    isDownloaded: false
  },
  {
    id: '3',
    title: 'Advanced Techniques',
    description: 'Master advanced patterns and optimization strategies',
    duration: '60 min',
    difficulty: 'Intermediate',
    progress: 0,
    isDownloaded: false
  },
  {
    id: '4',
    title: 'Real-World Projects',
    description: 'Apply your knowledge to practical projects',
    duration: '90 min',
    difficulty: 'Intermediate',
    progress: 0,
    isDownloaded: false
  },
  {
    id: '5',
    title: 'Performance Optimization',
    description: 'Learn to optimize for speed and efficiency',
    duration: '50 min',
    difficulty: 'Advanced',
    progress: 0,
    isDownloaded: false
  },
  {
    id: '6',
    title: 'Testing Strategies',
    description: 'Implement comprehensive testing practices',
    duration: '55 min',
    difficulty: 'Advanced',
    progress: 0,
    isDownloaded: false
  }
];

export default function Modules() {
  const { online } = useOffline();
  const [modules, setModules] = useState<Module[]>(sampleModules);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'swipe'>('grid');
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    loadModules();
  }, []);

  const loadModules = async () => {
    const downloadedModules = await getAllModules();
    const updatedModules = await Promise.all(
      sampleModules.map(async (module) => {
        const progress = await getProgress(module.id);
        const downloaded = downloadedModules.find(m => m.id === module.id);
        return {
          ...module,
          progress: progress?.progress || module.progress,
          isDownloaded: !!downloaded
        };
      })
    );
    setModules(updatedModules);
  };

  const goToNext = () => {
    if (currentIndex < modules.length - 1) {
      setDirection(1);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const swipeHandlers = useSwipe({
    onSwipeLeft: goToNext,
    onSwipeRight: goToPrevious
  });

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0
    })
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'var(--color-success)';
      case 'Intermediate': return 'var(--color-warning)';
      case 'Advanced': return 'var(--color-error)';
      default: return 'var(--color-text-secondary)';
    }
  };

  return (
    <div className={styles.modules}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text glow`}>MODULES</h1>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.toggleBtn} ${viewMode === 'grid' ? styles.active : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"/>
            </svg>
          </button>
          <button
            className={`${styles.toggleBtn} ${viewMode === 'swipe' ? styles.active : ''}`}
            onClick={() => setViewMode('swipe')}
            aria-label="Swipe view"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/>
            </svg>
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <motion.div
          className={styles.grid}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/modules/${module.id}`}
                className={`${styles.moduleCard} card ${!online && !module.isDownloaded ? styles.disabled : ''}`}
              >
                <div className={styles.cardHeader}>
                  <span
                    className={styles.difficulty}
                    style={{ color: getDifficultyColor(module.difficulty) }}
                  >
                    {module.difficulty}
                  </span>
                  {module.isDownloaded && (
                    <span className={styles.downloadedIcon} title="Available offline">
                      📥
                    </span>
                  )}
                </div>
                <h3 className={styles.cardTitle}>{module.title}</h3>
                <p className={styles.cardDescription}>{module.description}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.duration}>⏱️ {module.duration}</span>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className={styles.swipeContainer} {...swipeHandlers}>
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className={styles.swipeCard}
            >
              <Link
                to={`/modules/${modules[currentIndex].id}`}
                className={`${styles.moduleCardLarge} card`}
              >
                <div className={styles.cardHeader}>
                  <span
                    className={styles.difficulty}
                    style={{ color: getDifficultyColor(modules[currentIndex].difficulty) }}
                  >
                    {modules[currentIndex].difficulty}
                  </span>
                  <span className={styles.moduleNumber}>
                    {currentIndex + 1} / {modules.length}
                  </span>
                </div>
                <h3 className={`${styles.cardTitleLarge} pixel-text`}>
                  {modules[currentIndex].title}
                </h3>
                <p className={styles.cardDescriptionLarge}>
                  {modules[currentIndex].description}
                </p>
                <div className={styles.cardMetaLarge}>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Duration</span>
                    <span className={styles.metaValue}>{modules[currentIndex].duration}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Progress</span>
                    <span className={styles.metaValue}>{modules[currentIndex].progress}%</span>
                  </div>
                </div>
                <div className={styles.progressBarLarge}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${modules[currentIndex].progress}%` }}
                  />
                </div>
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className={styles.swipeHint}>
            <span>← Swipe to navigate →</span>
          </div>

          <div className={styles.swipeDots}>
            {modules.map((_, index) => (
              <button
                key={index}
                className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                aria-label={`Go to module ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
