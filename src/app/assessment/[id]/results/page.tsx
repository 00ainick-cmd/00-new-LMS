'use client';

import { useState, useEffect, use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { formatScore, formatTime } from '@/lib/utils';
import { MissedQuestion } from '@/types';
import { Trophy, RefreshCw, Award, ChevronDown, ChevronUp, Send } from 'lucide-react';
import Image from 'next/image';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ResultsPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();

  const [playerName, setPlayerName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [assessment, setAssessment] = useState<{ badgeThreshold: number; badgeName?: string; badgeImage?: string } | null>(null);

  const score = Number(searchParams.get('score') || 0);
  const maxScore = Number(searchParams.get('maxScore') || 0);
  const correct = Number(searchParams.get('correct') || 0);
  const total = Number(searchParams.get('total') || 0);
  const timeSpent = Number(searchParams.get('time') || 0);
  const missedQuestions: MissedQuestion[] = JSON.parse(
    decodeURIComponent(searchParams.get('missed') || '[]')
  );

  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  const earnedBadge = assessment ? percentage >= assessment.badgeThreshold : false;

  // Fetch assessment for badge info
  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const response = await fetch(`/api/assessments/${resolvedParams.id}`);
        if (response.ok) {
          const data = await response.json();
          setAssessment(data);
        }
      } catch (error) {
        console.error('Failed to fetch assessment:', error);
      }
    };

    fetchAssessment();
  }, [resolvedParams.id]);

  // Show confetti for good scores
  useEffect(() => {
    if (percentage >= 60) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [percentage]);

  const handleSubmitScore = async () => {
    if (!playerName.trim()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          playerName: playerName.trim(),
          score,
          assessmentId: resolvedParams.id,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error('Failed to submit score:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    router.push(`/assessment/${resolvedParams.id}`);
  };

  return (
    <div className="min-h-screen p-8">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              <div
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96E6A1'][
                    Math.floor(Math.random() * 5)
                  ],
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto">
        {/* Congratulations Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold congratulations-text mb-4">
            {percentage >= 80 ? 'OUTSTANDING!' : percentage >= 60 ? 'CONGRATULATIONS!' : 'GAME OVER'}
          </h1>
          <p className="text-xl text-gray-300">
            {percentage >= 80
              ? 'You truly are a champion!'
              : percentage >= 60
              ? 'Great job completing the assessment!'
              : 'Better luck next time!'}
          </p>
        </div>

        {/* Score Display */}
        <div className="bg-slate-800/80 rounded-lg p-8 mb-6">
          <div className="text-center mb-6">
            <div className="led-display inline-block mb-4">
              <span className={score >= 0 ? 'led-positive text-4xl' : 'led-negative text-4xl'}>
                {formatScore(score)}
              </span>
            </div>
            <p className="text-gray-400">Final Score</p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-white">{correct}/{total}</p>
              <p className="text-gray-400 text-sm">Correct</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{percentage}%</p>
              <p className="text-gray-400 text-sm">Accuracy</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">{formatTime(timeSpent)}</p>
              <p className="text-gray-400 text-sm">Time</p>
            </div>
          </div>
        </div>

        {/* Badge Earned */}
        {earnedBadge && assessment?.badgeName && (
          <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/50 rounded-lg p-6 mb-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Award className="w-8 h-8 text-jeopardy-gold" />
              <h2 className="text-2xl font-bold text-jeopardy-gold">Badge Earned!</h2>
            </div>
            {assessment.badgeImage && (
              <Image
                src={assessment.badgeImage}
                alt={assessment.badgeName}
                width={100}
                height={100}
                className="mx-auto mb-3"
              />
            )}
            <p className="text-white text-xl">{assessment.badgeName}</p>
          </div>
        )}

        {/* Submit to Leaderboard */}
        <div className="bg-slate-800/80 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-jeopardy-gold" />
            Post to Leaderboard
          </h2>
          {submitted ? (
            <p className="text-green-400 text-center">Score submitted successfully!</p>
          ) : (
            <div className="flex gap-3">
              <input
                type="text"
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
                className="admin-input flex-1"
                placeholder="Enter your name"
                maxLength={30}
              />
              <button
                onClick={handleSubmitScore}
                disabled={!playerName.trim() || isSubmitting}
                className="jeopardy-button px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                Submit
              </button>
            </div>
          )}
        </div>

        {/* Missed Questions */}
        {missedQuestions.length > 0 && (
          <div className="bg-slate-800/80 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Questions Missed ({missedQuestions.length})
            </h2>
            <div className="space-y-3">
              {missedQuestions.map((question) => (
                <div
                  key={question.questionId}
                  className="bg-slate-900/50 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedQuestion(
                        expandedQuestion === question.questionId ? null : question.questionId
                      )
                    }
                    className="w-full p-4 text-left flex justify-between items-center hover:bg-slate-700/50 transition-colors"
                  >
                    <div className="flex-1">
                      <span className="text-jeopardy-gold font-bold mr-2">
                        ${question.pointValue}
                      </span>
                      <span className="text-white">{question.questionText}</span>
                    </div>
                    {expandedQuestion === question.questionId ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  {expandedQuestion === question.questionId && (
                    <div className="p-4 border-t border-slate-700">
                      <div className="mb-3">
                        <p className="text-sm text-gray-400">Your answer:</p>
                        <p className="text-red-400">{question.userAnswer || 'No answer'}</p>
                      </div>
                      <div className="mb-3">
                        <p className="text-sm text-gray-400">Correct answer:</p>
                        <p className="text-green-400">{question.correctAnswer}</p>
                      </div>
                      {question.explanation && (
                        <div>
                          <p className="text-sm text-gray-400">Explanation:</p>
                          <p className="text-white">{question.explanation}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleRetry}
            className="jeopardy-button px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Play Again
          </button>
          <button
            onClick={() => router.push('/assessments')}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-bold transition-colors"
          >
            View All Assessments
          </button>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear forwards;
        }
      `}</style>
    </div>
  );
}
