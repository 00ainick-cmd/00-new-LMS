import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSwipe } from '../../hooks/useSwipe';
import styles from './AssessmentTake.module.css';

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

const sampleQuestions: Question[] = [
  {
    id: '1',
    text: 'What is the primary benefit of using a Learning Management System?',
    options: [
      'Entertainment',
      'Centralized learning and tracking',
      'Social networking',
      'Gaming'
    ],
    correctAnswer: 1
  },
  {
    id: '2',
    text: 'Which feature helps with offline learning?',
    options: [
      'Video streaming',
      'Live chat',
      'Content downloading',
      'Social sharing'
    ],
    correctAnswer: 2
  },
  {
    id: '3',
    text: 'What indicates a PWA is installable?',
    options: [
      'Blue background',
      'Service worker and manifest',
      'Large file size',
      'Multiple tabs'
    ],
    correctAnswer: 1
  },
  {
    id: '4',
    text: 'What is the purpose of responsive design?',
    options: [
      'Faster loading',
      'Better security',
      'Adapt to different screen sizes',
      'More animations'
    ],
    correctAnswer: 2
  },
  {
    id: '5',
    text: 'Which gesture is commonly used for navigation on mobile?',
    options: [
      'Double click',
      'Right click',
      'Swipe',
      'Scroll wheel'
    ],
    correctAnswer: 2
  }
];

export default function AssessmentTake() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [questions] = useState<Question[]>(sampleQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(sampleQuestions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [direction, setDirection] = useState(0);

  // Timer
  useEffect(() => {
    if (isCompleted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isCompleted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentIndex < questions.length - 1) {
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

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) {
        correct++;
      }
    });
    const finalScore = Math.round((correct / questions.length) * 100);
    setScore(finalScore);
    setIsCompleted(true);
  };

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

  if (isCompleted) {
    return (
      <div className={styles.assessment}>
        <motion.div
          className={styles.results}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <h2 className={`${styles.resultsTitle} pixel-text`}>ASSESSMENT COMPLETE</h2>
          <div className={`${styles.scoreCircle} ${score >= 70 ? styles.passed : styles.failed}`}>
            <span className={styles.scoreValue}>{score}%</span>
          </div>
          <p className={styles.scoreMessage}>
            {score >= 70 ? 'Congratulations! You passed!' : 'Keep practicing and try again!'}
          </p>
          <div className={styles.resultsStats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Correct</span>
              <span className={styles.statValue}>{Math.round(score * questions.length / 100)}/{questions.length}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Time</span>
              <span className={styles.statValue}>{formatTime(15 * 60 - timeLeft)}</span>
            </div>
          </div>
          <div className={styles.resultsActions}>
            <button className="btn" onClick={() => navigate('/assessments')}>
              Back to Assessments
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/badges')}>
              View Badges
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={styles.assessment} {...swipeHandlers}>
      <div className={styles.header}>
        <button className={styles.exitBtn} onClick={() => navigate('/assessments')}>
          ✕
        </button>
        <div className={styles.timer}>
          <span className={`${styles.time} ${timeLeft < 60 ? styles.warning : ''}`}>
            {formatTime(timeLeft)}
          </span>
        </div>
        <div className={styles.progress}>
          {currentIndex + 1}/{questions.length}
        </div>
      </div>

      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3 }}
          className={styles.questionContainer}
        >
          <div className={styles.questionNumber}>Question {currentIndex + 1}</div>
          <h2 className={styles.questionText}>{questions[currentIndex].text}</h2>

          <div className={styles.options}>
            {questions[currentIndex].options.map((option, index) => (
              <button
                key={index}
                className={`${styles.option} ${answers[currentIndex] === index ? styles.selected : ''}`}
                onClick={() => handleAnswer(index)}
              >
                <span className={styles.optionLetter}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className={styles.optionText}>{option}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className={styles.navigation}>
        <button
          className={`btn ${styles.navBtn}`}
          onClick={goToPrevious}
          disabled={currentIndex === 0}
        >
          ← Prev
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={answers.some(a => a === null)}
          >
            Submit
          </button>
        ) : (
          <button
            className={`btn ${styles.navBtn}`}
            onClick={goToNext}
          >
            Next →
          </button>
        )}
      </div>

      <div className={styles.questionDots}>
        {questions.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''} ${answers[index] !== null ? styles.answeredDot : ''}`}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}
