'use client';

import { useState } from 'react';
import {
  Trophy,
  Medal,
  Flame,
  Zap,
  TrendingUp,
  Crown,
  Star,
  Target,
  Calendar
} from 'lucide-react';
import { mockEmployees, mockDepartments, mockDashboardStats } from '@/data/mockData';

export default function LeaderboardPage() {
  const [timeFrame, setTimeFrame] = useState<'week' | 'month' | 'all'>('month');
  const [category, setCategory] = useState<'xp' | 'courses' | 'streak'>('xp');

  // Sort employees by selected category
  const sortedEmployees = [...mockEmployees].sort((a, b) => {
    switch (category) {
      case 'xp':
        return b.totalXP - a.totalXP;
      case 'courses':
        return b.completedCourses - a.completedCourses;
      case 'streak':
        return b.currentStreak - a.currentStreak;
      default:
        return 0;
    }
  });

  const topThree = sortedEmployees.slice(0, 3);
  const rest = sortedEmployees.slice(3);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Company Leaderboard</h1>
          <p className="text-gray-600">Compete with colleagues and climb the ranks!</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={timeFrame}
            onChange={(e) => setTimeFrame(e.target.value as typeof timeFrame)}
            className="input py-2 w-32"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="all">All Time</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            className="input py-2 w-40"
          >
            <option value="xp">Total XP</option>
            <option value="courses">Courses Completed</option>
            <option value="streak">Current Streak</option>
          </select>
        </div>
      </div>

      {/* Company High Score */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-xl p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-6 h-6 text-arcade-yellow" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                Company High Score
              </span>
            </div>
            <div className="score-display text-5xl mb-2">
              {mockDashboardStats.companyHighScore.toLocaleString()}
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-arcade-neon">Industry Rank: #12</span>
              <span className="text-gray-400">|</span>
              <span className="text-arcade-cyan">Top 5%</span>
            </div>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-arcade-yellow to-arcade-orange flex items-center justify-center mb-2">
              <Crown className="w-12 h-12 text-white" />
            </div>
            <span className="text-sm text-gray-400">Excellence Award</span>
          </div>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {/* Second Place */}
        <div className="card mt-8 text-center relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="font-bold text-gray-700">2</span>
            </div>
          </div>
          <div className="pt-4">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl font-bold text-primary-700">
                {topThree[1]?.firstName[0]}{topThree[1]?.lastName[0]}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900">
              {topThree[1]?.firstName} {topThree[1]?.lastName}
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              {mockDepartments.find(d => d.id === topThree[1]?.departmentId)?.name}
            </p>
            <div className="score-display text-xl">
              {category === 'xp' && topThree[1]?.totalXP.toLocaleString()}
              {category === 'courses' && topThree[1]?.completedCourses}
              {category === 'streak' && `${topThree[1]?.currentStreak}d`}
            </div>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Medal className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-500">Silver</span>
            </div>
          </div>
        </div>

        {/* First Place */}
        <div className="card text-center relative bg-gradient-to-br from-yellow-50 to-white border-arcade-yellow/30">
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="w-12 h-12 rounded-full bg-arcade-yellow flex items-center justify-center shadow-lg shadow-arcade-yellow/30">
              <Crown className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="pt-6">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 ring-4 ring-arcade-yellow/30">
              <span className="text-2xl font-bold text-primary-700">
                {topThree[0]?.firstName[0]}{topThree[0]?.lastName[0]}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 text-lg">
              {topThree[0]?.firstName} {topThree[0]?.lastName}
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              {mockDepartments.find(d => d.id === topThree[0]?.departmentId)?.name}
            </p>
            <div className="score-display text-2xl">
              {category === 'xp' && topThree[0]?.totalXP.toLocaleString()}
              {category === 'courses' && topThree[0]?.completedCourses}
              {category === 'streak' && `${topThree[0]?.currentStreak}d`}
            </div>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Trophy className="w-4 h-4 text-arcade-yellow" />
              <span className="text-xs text-arcade-yellow font-medium">Champion</span>
            </div>
          </div>
        </div>

        {/* Third Place */}
        <div className="card mt-12 text-center relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center">
              <span className="font-bold text-white">3</span>
            </div>
          </div>
          <div className="pt-4">
            <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-lg font-bold text-primary-700">
                {topThree[2]?.firstName[0]}{topThree[2]?.lastName[0]}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900">
              {topThree[2]?.firstName} {topThree[2]?.lastName}
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              {mockDepartments.find(d => d.id === topThree[2]?.departmentId)?.name}
            </p>
            <div className="score-display text-lg">
              {category === 'xp' && topThree[2]?.totalXP.toLocaleString()}
              {category === 'courses' && topThree[2]?.completedCourses}
              {category === 'streak' && `${topThree[2]?.currentStreak}d`}
            </div>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Medal className="w-4 h-4 text-amber-600" />
              <span className="text-xs text-amber-600">Bronze</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of Leaderboard */}
      <div className="card">
        <h2 className="card-header">Full Rankings</h2>
        <div className="space-y-2">
          {rest.map((employee, index) => {
            const dept = mockDepartments.find(d => d.id === employee.departmentId);
            const rank = index + 4;

            return (
              <div
                key={employee.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-8 text-center">
                  <span className="text-lg font-bold text-gray-400">{rank}</span>
                </div>
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-700">
                    {employee.firstName[0]}{employee.lastName[0]}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {employee.firstName} {employee.lastName}
                  </p>
                  <p className="text-sm text-gray-500">{dept?.name}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="level-badge">{employee.level}</div>
                    <span className="text-xs text-gray-500">Level</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <Flame className={`w-4 h-4 ${employee.currentStreak >= 7 ? 'text-arcade-orange' : 'text-gray-400'}`} />
                      <span className="font-medium">{employee.currentStreak}</span>
                    </div>
                    <span className="text-xs text-gray-500">Streak</span>
                  </div>
                  <div className="w-24 text-right">
                    <span className="font-mono font-bold text-arcade-neon">
                      {category === 'xp' && employee.totalXP.toLocaleString()}
                      {category === 'courses' && employee.completedCourses}
                      {category === 'streak' && `${employee.currentStreak}d`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements Section */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-arcade-neon/20 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-arcade-neon" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Speed Demon</h3>
              <p className="text-sm text-gray-500">Fastest course completion</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Jennifer Taylor</span>
            <span className="text-sm text-arcade-neon">23 min</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-arcade-orange/20 rounded-lg flex items-center justify-center">
              <Flame className="w-5 h-5 text-arcade-orange" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">On Fire</h3>
              <p className="text-sm text-gray-500">Longest active streak</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Robert Thomas</span>
            <span className="text-sm text-arcade-orange">45 days</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-arcade-cyan/20 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-arcade-cyan" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Perfect Score</h3>
              <p className="text-sm text-gray-500">100% on all quizzes</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Mike Wilson</span>
            <span className="text-sm text-arcade-cyan">15 perfect</span>
          </div>
        </div>
      </div>
    </div>
  );
}
