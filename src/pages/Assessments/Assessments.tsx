import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Assessments.module.css';

interface Assessment {
  id: string;
  title: string;
  moduleId: string;
  questions: number;
  timeLimit: string;
  passingScore: number;
  attempts: number;
  bestScore: number | null;
  status: 'available' | 'completed' | 'locked';
}

const sampleAssessments: Assessment[] = [
  {
    id: '1',
    title: 'Getting Started Quiz',
    moduleId: '1',
    questions: 10,
    timeLimit: '15 min',
    passingScore: 70,
    attempts: 2,
    bestScore: 85,
    status: 'completed'
  },
  {
    id: '2',
    title: 'Core Concepts Test',
    moduleId: '2',
    questions: 15,
    timeLimit: '20 min',
    passingScore: 75,
    attempts: 1,
    bestScore: 60,
    status: 'available'
  },
  {
    id: '3',
    title: 'Advanced Techniques Exam',
    moduleId: '3',
    questions: 20,
    timeLimit: '30 min',
    passingScore: 80,
    attempts: 0,
    bestScore: null,
    status: 'available'
  },
  {
    id: '4',
    title: 'Final Assessment',
    moduleId: '4',
    questions: 25,
    timeLimit: '45 min',
    passingScore: 85,
    attempts: 0,
    bestScore: null,
    status: 'locked'
  }
];

export default function Assessments() {
  const [assessments] = useState<Assessment[]>(sampleAssessments);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'var(--color-success)';
      case 'available': return 'var(--color-accent-tertiary)';
      case 'locked': return 'var(--color-text-muted)';
      default: return 'var(--color-text-secondary)';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✓';
      case 'available': return '▶';
      case 'locked': return '🔒';
      default: return '•';
    }
  };

  return (
    <div className={styles.assessments}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text glow`}>ASSESSMENTS</h1>
        <p className={styles.subtitle}>Test your knowledge and earn badges</p>
      </div>

      <div className={styles.list}>
        {assessments.map((assessment, index) => (
          <motion.div
            key={assessment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {assessment.status === 'locked' ? (
              <div className={`${styles.card} ${styles.locked}`}>
                <div className={styles.cardContent}>
                  <div className={styles.statusBadge} style={{ color: getStatusColor(assessment.status) }}>
                    {getStatusIcon(assessment.status)} {assessment.status}
                  </div>
                  <h3 className={styles.cardTitle}>{assessment.title}</h3>
                  <div className={styles.cardMeta}>
                    <span>📝 {assessment.questions} questions</span>
                    <span>⏱️ {assessment.timeLimit}</span>
                  </div>
                  <div className={styles.cardFooter}>
                    <span className={styles.passingScore}>Pass: {assessment.passingScore}%</span>
                    <span className={styles.lockMessage}>Complete previous modules</span>
                  </div>
                </div>
              </div>
            ) : (
              <Link to={`/assessments/${assessment.id}`} className={styles.card}>
                <div className={styles.cardContent}>
                  <div className={styles.statusBadge} style={{ color: getStatusColor(assessment.status) }}>
                    {getStatusIcon(assessment.status)} {assessment.status}
                  </div>
                  <h3 className={styles.cardTitle}>{assessment.title}</h3>
                  <div className={styles.cardMeta}>
                    <span>📝 {assessment.questions} questions</span>
                    <span>⏱️ {assessment.timeLimit}</span>
                  </div>
                  <div className={styles.cardFooter}>
                    <span className={styles.passingScore}>Pass: {assessment.passingScore}%</span>
                    {assessment.bestScore !== null && (
                      <span className={`${styles.bestScore} ${assessment.bestScore >= assessment.passingScore ? styles.passed : styles.failed}`}>
                        Best: {assessment.bestScore}%
                      </span>
                    )}
                    {assessment.attempts > 0 && (
                      <span className={styles.attempts}>{assessment.attempts} attempts</span>
                    )}
                  </div>
                </div>
                <div className={styles.cardArrow}>→</div>
              </Link>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
