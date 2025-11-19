'use client';

import { useState, useEffect, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { Assessment, Question, MissedQuestion, POINT_VALUES, DAILY_DOUBLES_COUNT } from '@/types';
import { formatScore, getRandomIndices, shuffleArray } from '@/lib/utils';
import { Volume2, VolumeX, Star, Clock } from 'lucide-react';
import Image from 'next/image';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function AssessmentPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { playSound, stopSound } = useSound();

  const {
    currentScore,
    answeredQuestions,
    dailyDoubles,
    isInFinalJeopardy,
    currentQuestionId,
    showQuestion,
    timeRemaining,
    isTimerRunning,
    trebekMode,
    soundEnabled,
    initGame,
    setCurrentQuestion,
    answerQuestion,
    setTimeRemaining,
    startTimer,
    stopTimer,
    enterFinalJeopardy,
    setFinalJeopardyWager,
    setFinalJeopardyAnswer,
    answerFinalJeopardy,
    toggleSound,
    toggleTrebekMode,
    missedQuestions,
    gameStartTime,
  } = useGameStore();

  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isDailyDouble, setIsDailyDouble] = useState(false);
  const [dailyDoubleWager, setDailyDoubleWager] = useState(0);
  const [showDailyDoubleModal, setShowDailyDoubleModal] = useState(false);
  const [shortAnswer, setShortAnswer] = useState('');
  const [finalJeopardyQuestion, setFinalJeopardyQuestion] = useState<Question | null>(null);
  const [finalWager, setFinalWager] = useState(0);
  const [finalAnswer, setFinalAnswer] = useState('');
  const [showFinalResult, setShowFinalResult] = useState(false);

  // Fetch assessment
  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const response = await fetch(`/api/assessments/${resolvedParams.id}`);
        if (response.ok) {
          const data = await response.json();
          setAssessment(data);

          // Initialize game with random daily doubles
          const totalQuestions = data.categories.reduce(
            (acc: number, cat: { questions: Question[] }) => acc + cat.questions.length,
            0
          );
          const ddIndices = getRandomIndices(totalQuestions, DAILY_DOUBLES_COUNT);

          let questionIndex = 0;
          const ddQuestionIds: string[] = [];

          data.categories.forEach((category: { questions: Question[] }) => {
            category.questions.forEach((question: Question) => {
              if (ddIndices.includes(questionIndex)) {
                ddQuestionIds.push(question.id);
              }
              questionIndex++;
            });
          });

          initGame(resolvedParams.id, ddQuestionIds);
        }
      } catch (error) {
        console.error('Failed to fetch assessment:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssessment();
  }, [resolvedParams.id, initGame]);

  // Timer effect
  useEffect(() => {
    if (!isTimerRunning || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(timeRemaining - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimerRunning, timeRemaining, setTimeRemaining]);

  // Time up handler
  useEffect(() => {
    if (timeRemaining === 0 && isTimerRunning) {
      stopTimer();
      playSound('timesup');
      handleTimeUp();
    }
  }, [timeRemaining, isTimerRunning, stopTimer, playSound]);

  const handleTimeUp = useCallback(() => {
    if (currentQuestionId && assessment) {
      const question = findQuestion(currentQuestionId);
      if (question) {
        const correctAnswer = question.answers.find(a => a.isCorrect);
        const points = isDailyDouble ? dailyDoubleWager : question.pointValue;

        const missed: MissedQuestion = {
          questionId: question.id,
          questionText: question.text,
          userAnswer: 'Time expired',
          correctAnswer: correctAnswer?.text || '',
          explanation: question.explanation,
          pointValue: points,
        };

        answerQuestion(question.id, false, points, missed);
        setShowResult(true);

        setTimeout(() => {
          setShowResult(false);
          setIsDailyDouble(false);
          checkGameEnd();
        }, 3000);
      }
    }
  }, [currentQuestionId, assessment, isDailyDouble, dailyDoubleWager]);

  const findQuestion = (questionId: string): Question | null => {
    if (!assessment) return null;
    for (const category of assessment.categories) {
      const question = category.questions.find(q => q.id === questionId);
      if (question) return question;
    }
    return null;
  };

  const handleCellClick = (question: Question) => {
    if (answeredQuestions.has(question.id)) return;

    setSelectedAnswer(null);
    setShortAnswer('');

    if (dailyDoubles.includes(question.id)) {
      setIsDailyDouble(true);
      setShowDailyDoubleModal(true);
      setDailyDoubleWager(Math.max(currentScore, 500));
      playSound('dailydouble');
    } else {
      setCurrentQuestion(question.id);
      startTimer();
      playSound('buzzer');
    }
  };

  const handleDailyDoubleWagerSubmit = () => {
    setShowDailyDoubleModal(false);
    setCurrentQuestion(
      assessment?.categories
        .flatMap(c => c.questions)
        .find(q => dailyDoubles.includes(q.id) && !answeredQuestions.has(q.id))?.id || null
    );
    startTimer();
  };

  const handleAnswerSelect = (answerId: string) => {
    setSelectedAnswer(answerId);
  };

  const handleSubmitAnswer = () => {
    if (!currentQuestionId) return;

    const question = findQuestion(currentQuestionId);
    if (!question) return;

    stopTimer();
    stopSound();

    let isCorrect = false;
    let userAnswerText = '';

    if (question.type === 'short_answer') {
      const correctAnswer = question.answers[0]?.text.toLowerCase().trim();
      userAnswerText = shortAnswer;
      isCorrect = shortAnswer.toLowerCase().trim() === correctAnswer;
    } else {
      const selectedAnswerObj = question.answers.find(a => a.id === selectedAnswer);
      userAnswerText = selectedAnswerObj?.text || '';
      isCorrect = selectedAnswerObj?.isCorrect || false;
    }

    const points = isDailyDouble ? dailyDoubleWager : question.pointValue;

    if (isCorrect) {
      playSound('correct');
    } else {
      playSound('incorrect');
      const correctAnswer = question.answers.find(a => a.isCorrect);
      const missed: MissedQuestion = {
        questionId: question.id,
        questionText: question.text,
        userAnswer: userAnswerText,
        correctAnswer: correctAnswer?.text || '',
        explanation: question.explanation,
        pointValue: points,
      };
      answerQuestion(question.id, false, points, missed);
    }

    if (isCorrect) {
      answerQuestion(question.id, true, points);
    }

    setShowResult(true);

    setTimeout(() => {
      setShowResult(false);
      setIsDailyDouble(false);
      checkGameEnd();
    }, 3000);
  };

  const checkGameEnd = () => {
    if (!assessment) return;

    const totalQuestions = assessment.categories.reduce(
      (acc, cat) => acc + cat.questions.length,
      0
    );

    if (answeredQuestions.size >= totalQuestions - 1) {
      // All regular questions answered, start Final Jeopardy
      enterFinalJeopardy();
      playSound('finaljeopardy');

      // Create a final jeopardy question (use last unanswered or create one)
      const allQuestions = assessment.categories.flatMap(c => c.questions);
      const unanswered = allQuestions.find(q => !answeredQuestions.has(q.id));
      setFinalJeopardyQuestion(unanswered || allQuestions[0]);
    }
  };

  const handleFinalJeopardyWager = () => {
    setFinalJeopardyWager(finalWager);
    setTimeRemaining(30);
    startTimer();
    playSound('thinking');
  };

  const handleFinalJeopardySubmit = () => {
    if (!finalJeopardyQuestion) return;

    stopTimer();
    stopSound();

    const correctAnswer = finalJeopardyQuestion.answers.find(a => a.isCorrect);
    const isCorrect = finalAnswer.toLowerCase().trim() === correctAnswer?.text.toLowerCase().trim();

    answerFinalJeopardy(isCorrect);

    if (!isCorrect) {
      const missed: MissedQuestion = {
        questionId: finalJeopardyQuestion.id,
        questionText: finalJeopardyQuestion.text,
        userAnswer: finalAnswer,
        correctAnswer: correctAnswer?.text || '',
        explanation: finalJeopardyQuestion.explanation,
        pointValue: finalWager,
      };
      useGameStore.setState(state => ({
        missedQuestions: [...state.missedQuestions, missed],
      }));
    }

    setShowFinalResult(true);

    setTimeout(() => {
      // Navigate to results
      const timeSpent = Math.floor((Date.now() - gameStartTime) / 1000);
      const totalQuestions = assessment?.categories.reduce(
        (acc, cat) => acc + cat.questions.length,
        0
      ) || 0;
      const maxScore = assessment?.categories.reduce(
        (acc, cat) => acc + cat.questions.reduce((qacc, q) => qacc + q.pointValue, 0),
        0
      ) || 0;

      router.push(
        `/assessment/${resolvedParams.id}/results?score=${currentScore + (isCorrect ? finalWager : -finalWager)}&maxScore=${maxScore}&correct=${totalQuestions - missedQuestions.length}&total=${totalQuestions}&time=${timeSpent}&missed=${encodeURIComponent(JSON.stringify(missedQuestions))}`
      );
    }, 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-white">Loading assessment...</div>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-red-500">Assessment not found</div>
      </div>
    );
  }

  const currentQuestion = currentQuestionId ? findQuestion(currentQuestionId) : null;

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold text-jeopardy-gold font-jeopardy">
          {assessment.title}
        </h1>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTrebekMode}
            className={`px-3 py-1 rounded text-sm ${trebekMode ? 'bg-jeopardy-gold text-black' : 'bg-gray-700 text-white'}`}
          >
            <Star className="w-4 h-4 inline mr-1" />
            Trebek Mode
          </button>
          <button onClick={toggleSound} className="text-white">
            {soundEnabled ? <Volume2 /> : <VolumeX />}
          </button>
        </div>
      </div>

      {/* Score Display */}
      <div className="flex justify-center mb-6">
        <div className="led-display">
          <span className={currentScore >= 0 ? 'led-positive' : 'led-negative'}>
            {formatScore(currentScore)}
          </span>
        </div>
      </div>

      {/* Final Jeopardy */}
      {isInFinalJeopardy && !showFinalResult && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="question-modal p-8 rounded-lg max-w-2xl w-full mx-4">
            <h2 className="text-4xl font-bold text-jeopardy-gold text-center mb-6 font-jeopardy">
              FINAL JEOPARDY!
            </h2>

            {!useGameStore.getState().finalJeopardyWager ? (
              <div className="text-center">
                <p className="text-white mb-4">Current Score: {formatScore(currentScore)}</p>
                <p className="text-gray-300 mb-4">Enter your wager (0 to {Math.max(currentScore, 0)}):</p>
                <input
                  type="number"
                  min="0"
                  max={Math.max(currentScore, 0)}
                  value={finalWager}
                  onChange={e => setFinalWager(Math.min(Number(e.target.value), Math.max(currentScore, 0)))}
                  className="admin-input text-center text-2xl w-48 mb-4"
                />
                <br />
                <button
                  onClick={handleFinalJeopardyWager}
                  className="jeopardy-button px-6 py-3 rounded-lg"
                >
                  Lock In Wager
                </button>
              </div>
            ) : (
              <div>
                <p className="question-text text-2xl text-center mb-6">
                  {finalJeopardyQuestion?.text}
                </p>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Clock className={`w-5 h-5 ${timeRemaining <= 5 ? 'text-red-500 timer-critical' : 'text-white'}`} />
                  <span className={`text-xl ${timeRemaining <= 5 ? 'text-red-500' : 'text-white'}`}>
                    {timeRemaining}s
                  </span>
                </div>
                <input
                  type="text"
                  value={finalAnswer}
                  onChange={e => setFinalAnswer(e.target.value)}
                  className="admin-input w-full text-center text-xl mb-4"
                  placeholder="What is..."
                />
                <div className="text-center">
                  <button
                    onClick={handleFinalJeopardySubmit}
                    className="jeopardy-button px-6 py-3 rounded-lg"
                  >
                    Submit Final Answer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Daily Double Modal */}
      {showDailyDoubleModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="question-modal p-8 rounded-lg text-center daily-double">
            <h2 className="text-5xl font-bold text-jeopardy-gold mb-6 font-jeopardy animate-pulse">
              DAILY DOUBLE!
            </h2>
            <p className="text-white mb-4">Current Score: {formatScore(currentScore)}</p>
            <p className="text-gray-300 mb-4">Enter your wager:</p>
            <input
              type="number"
              min="0"
              max={Math.max(currentScore, 1000)}
              value={dailyDoubleWager}
              onChange={e => setDailyDoubleWager(Math.min(Number(e.target.value), Math.max(currentScore, 1000)))}
              className="admin-input text-center text-2xl w-48 mb-4"
            />
            <br />
            <button
              onClick={handleDailyDoubleWagerSubmit}
              className="jeopardy-button px-6 py-3 rounded-lg"
            >
              Lock In Wager
            </button>
          </div>
        </div>
      )}

      {/* Question Modal */}
      {showQuestion && currentQuestion && !showDailyDoubleModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="question-modal p-8 rounded-lg max-w-2xl w-full mx-4">
            {/* Timer */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <Clock className={`w-5 h-5 ${timeRemaining <= 5 ? 'text-red-500 timer-critical' : 'text-white'}`} />
              <span className={`text-xl ${timeRemaining <= 5 ? 'text-red-500' : 'text-white'}`}>
                {timeRemaining}s
              </span>
            </div>

            {/* Point Value */}
            <div className="text-center mb-4">
              <span className="text-jeopardy-gold text-2xl font-bold">
                {isDailyDouble ? `Daily Double: $${dailyDoubleWager}` : `$${currentQuestion.pointValue}`}
              </span>
            </div>

            {/* Question Image */}
            {currentQuestion.imageUrl && (
              <div className="mb-4 flex justify-center">
                <Image
                  src={currentQuestion.imageUrl}
                  alt="Question image"
                  width={300}
                  height={200}
                  className="rounded-lg"
                />
              </div>
            )}

            {/* Question Text */}
            <p className="question-text text-2xl text-center mb-6">
              {currentQuestion.text}
            </p>

            {/* Answers */}
            {!showResult && (
              <div className="space-y-3">
                {currentQuestion.type === 'short_answer' ? (
                  <input
                    type="text"
                    value={shortAnswer}
                    onChange={e => setShortAnswer(e.target.value)}
                    className="admin-input w-full text-center text-xl"
                    placeholder="What is..."
                    autoFocus
                  />
                ) : (
                  currentQuestion.answers.map(answer => (
                    <button
                      key={answer.id}
                      onClick={() => handleAnswerSelect(answer.id)}
                      className={`w-full p-4 rounded-lg text-left text-lg transition-all ${
                        selectedAnswer === answer.id
                          ? 'bg-jeopardy-gold text-black'
                          : 'bg-slate-700 text-white hover:bg-slate-600'
                      }`}
                    >
                      {answer.text}
                    </button>
                  ))
                )}
                <div className="text-center mt-4">
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!selectedAnswer && !shortAnswer}
                    className="jeopardy-button px-6 py-3 rounded-lg disabled:opacity-50"
                  >
                    Submit Answer
                  </button>
                </div>
              </div>
            )}

            {/* Result */}
            {showResult && (
              <div className="text-center">
                <p className={`text-3xl font-bold mb-4 ${
                  currentQuestion.answers.find(a => a.id === selectedAnswer)?.isCorrect ||
                  (currentQuestion.type === 'short_answer' &&
                    shortAnswer.toLowerCase().trim() === currentQuestion.answers[0]?.text.toLowerCase().trim())
                    ? 'text-green-500'
                    : 'text-red-500'
                }`}>
                  {currentQuestion.answers.find(a => a.id === selectedAnswer)?.isCorrect ||
                  (currentQuestion.type === 'short_answer' &&
                    shortAnswer.toLowerCase().trim() === currentQuestion.answers[0]?.text.toLowerCase().trim())
                    ? 'CORRECT!'
                    : 'INCORRECT'}
                </p>
                {!(currentQuestion.answers.find(a => a.id === selectedAnswer)?.isCorrect ||
                  (currentQuestion.type === 'short_answer' &&
                    shortAnswer.toLowerCase().trim() === currentQuestion.answers[0]?.text.toLowerCase().trim())) && (
                  <p className="text-white">
                    Correct answer: {currentQuestion.answers.find(a => a.isCorrect)?.text}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Jeopardy Board */}
      <div className="jeopardy-board rounded-lg overflow-hidden">
        {/* Category Headers */}
        <div className="grid grid-cols-6 gap-1 p-1">
          {assessment.categories.map(category => (
            <div
              key={category.id}
              className="jeopardy-cell p-4 text-center"
            >
              <span className="jeopardy-category text-sm md:text-base lg:text-lg">
                {category.name}
              </span>
            </div>
          ))}
        </div>

        {/* Questions Grid */}
        {POINT_VALUES.map(value => (
          <div key={value} className="grid grid-cols-6 gap-1 p-1">
            {assessment.categories.map(category => {
              const question = category.questions.find(q => q.pointValue === value);
              if (!question) return <div key={`empty-${category.id}-${value}`} className="jeopardy-cell p-4" />;

              const isAnswered = answeredQuestions.has(question.id);

              return (
                <button
                  key={question.id}
                  onClick={() => handleCellClick(question)}
                  disabled={isAnswered || showQuestion}
                  className={`jeopardy-cell p-4 md:p-6 lg:p-8 ${isAnswered ? 'answered' : 'cursor-pointer'}`}
                >
                  {!isAnswered && (
                    <span className="jeopardy-value text-xl md:text-2xl lg:text-3xl">
                      ${value}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Trebek Memorial */}
      {trebekMode && (
        <div className="trebek-memorial">
          <p>&quot;The answer is... always in the form of a question.&quot;</p>
          <p className="text-sm mt-2">In memory of Alex Trebek (1940-2020)</p>
        </div>
      )}
    </div>
  );
}
