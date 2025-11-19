'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Play, Trophy } from 'lucide-react';

interface Assessment {
  id: string;
  title: string;
  description?: string;
  trainingModule?: string;
  categories: { id: string }[];
  createdAt: string;
}

interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  createdAt: string;
}

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [leaderboard, setLeaderboard] = useState<Record<string, LeaderboardEntry[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [assessmentsRes, leaderboardRes] = await Promise.all([
          fetch('/api/assessments'),
          fetch('/api/leaderboard'),
        ]);

        if (assessmentsRes.ok) {
          const data = await assessmentsRes.json();
          setAssessments(data);
        }

        if (leaderboardRes.ok) {
          const data: LeaderboardEntry[] = await leaderboardRes.json();
          // Group by assessment
          const grouped: Record<string, LeaderboardEntry[]> = {};
          data.forEach((entry: LeaderboardEntry & { assessmentId: string }) => {
            if (!grouped[entry.assessmentId]) {
              grouped[entry.assessmentId] = [];
            }
            grouped[entry.assessmentId].push(entry);
          });
          setLeaderboard(grouped);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-white">Loading assessments...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-jeopardy-gold font-jeopardy">
            Assessments
          </h1>
          <Link
            href="/admin/assessments/create"
            className="jeopardy-button px-6 py-3 rounded-lg"
          >
            Create New
          </Link>
        </div>

        {assessments.length === 0 ? (
          <div className="bg-slate-800/50 rounded-lg p-8 text-center">
            <p className="text-gray-400 text-lg mb-4">No assessments available yet.</p>
            <Link
              href="/admin/assessments/create"
              className="jeopardy-button px-6 py-3 rounded-lg inline-block"
            >
              Create Your First Assessment
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {assessments.map(assessment => (
              <div
                key={assessment.id}
                className="bg-slate-800/50 rounded-lg p-6 flex flex-col md:flex-row gap-6"
              >
                {/* Assessment Info */}
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {assessment.title}
                  </h2>
                  {assessment.description && (
                    <p className="text-gray-400 mb-3">{assessment.description}</p>
                  )}
                  {assessment.trainingModule && (
                    <p className="text-sm text-blue-400 mb-3">
                      Module: {assessment.trainingModule}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{assessment.categories.length} categories</span>
                    <span>{assessment.categories.length * 5} questions</span>
                  </div>
                  <Link
                    href={`/assessment/${assessment.id}`}
                    className="jeopardy-button px-4 py-2 rounded-lg mt-4 inline-flex items-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Play
                  </Link>
                </div>

                {/* Leaderboard */}
                <div className="w-full md:w-64 bg-slate-900/50 rounded-lg p-4">
                  <h3 className="text-sm font-bold text-jeopardy-gold mb-3 flex items-center gap-2">
                    <Trophy className="w-4 h-4" />
                    Top Scores
                  </h3>
                  {leaderboard[assessment.id]?.length ? (
                    <div className="space-y-2">
                      {leaderboard[assessment.id].slice(0, 5).map((entry, index) => (
                        <div
                          key={entry.id}
                          className="flex justify-between items-center text-sm"
                        >
                          <span className="text-gray-400">
                            {index + 1}. {entry.playerName}
                          </span>
                          <span className={index === 0 ? 'text-jeopardy-gold' : 'text-white'}>
                            ${entry.score.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No scores yet</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
