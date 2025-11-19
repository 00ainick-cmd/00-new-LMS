'use client';

import { useState } from 'react';
import {
  Users,
  Trophy,
  Target,
  AlertTriangle,
  TrendingUp,
  Zap,
  UserPlus,
  ChevronRight,
  Star,
  Award,
  Flame
} from 'lucide-react';
import { mockDashboardStats, mockDepartments, mockEmployees } from '@/data/mockData';

export default function CompanyDashboard() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const stats = mockDashboardStats;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Company Dashboard</h1>
          <p className="text-gray-600">Monitor your team's training progress and compliance</p>
        </div>
        <button
          onClick={() => setShowInviteModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          Invite Employees
        </button>
      </div>

      {/* Company High Score Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-xl p-6 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%239C92AC\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
        <div className="relative flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-arcade-yellow" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Company High Score</span>
            </div>
            <div className="score-display text-4xl mb-1">{stats.companyHighScore.toLocaleString()}</div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-arcade-neon flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +12,450 this week
              </span>
              <span className="text-arcade-cyan">
                Industry Rank: #12
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 text-sm mb-2">Weekly Challenge</div>
            <div className="text-white font-medium">Complete 50 Courses</div>
            <div className="w-48 h-2 bg-gray-700 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-arcade-neon to-arcade-cyan w-3/4 transition-all duration-500" />
            </div>
            <div className="text-xs text-gray-400 mt-1">38/50 completed</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Seat Usage */}
        <div className="card stat-card-glow">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-primary-600" />
            <span className="text-sm font-medium text-gray-500">Seats</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {stats.seatUsage.used}/{stats.seatUsage.total}
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-600 transition-all duration-500"
              style={{ width: `${(stats.seatUsage.used / stats.seatUsage.total) * 100}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {stats.seatUsage.available} seats available
          </p>
        </div>

        {/* Completion Rate */}
        <div className="card stat-card-glow">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 text-arcade-neon" />
            <span className="text-sm font-medium text-gray-500">Completion</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {Math.round((stats.completion.completedCourses / stats.completion.totalCourses) * 100)}%
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-arcade-neon to-arcade-cyan transition-all duration-500"
              style={{ width: `${(stats.completion.completedCourses / stats.completion.totalCourses) * 100}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {stats.completion.completedCourses} of {stats.completion.totalCourses} courses
          </p>
        </div>

        {/* Compliance */}
        <div className="card stat-card-glow">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-8 h-8 text-green-600" />
            <span className="text-sm font-medium text-gray-500">Compliance</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {stats.compliance.compliantPercentage}%
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-500"
              style={{ width: `${stats.compliance.compliantPercentage}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {stats.compliance.expiringCerts} certs expiring soon
          </p>
        </div>

        {/* Average Score */}
        <div className="card stat-card-glow">
          <div className="flex items-center justify-between mb-4">
            <Zap className="w-8 h-8 text-arcade-yellow" />
            <span className="text-sm font-medium text-gray-500">Avg Score</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {stats.completion.averageScore}%
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${star <= Math.round(stats.completion.averageScore / 20) ? 'text-arcade-yellow fill-arcade-yellow' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Excellent performance
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Department Progress */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="card-header mb-0">Department Progress</h2>
            <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {mockDepartments.map((dept) => {
              const progress = 65 + Math.random() * 30;
              const xp = Math.floor(10000 + Math.random() * 15000);
              return (
                <div key={dept.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-gray-900">{dept.name}</h3>
                      <p className="text-sm text-gray-500">{dept.employeeCount} employees</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono text-arcade-neon">{xp.toLocaleString()} XP</div>
                      <div className="text-xs text-gray-500">{Math.round(progress)}% complete</div>
                    </div>
                  </div>
                  <div className="xp-bar">
                    <div className="xp-fill" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Performers Leaderboard */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="card-header mb-0">Top Performers</h2>
            <Trophy className="w-5 h-5 text-arcade-yellow" />
          </div>
          <div className="space-y-3">
            {stats.topPerformers.map((performer, index) => (
              <div
                key={performer.employeeId}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index === 0 ? 'bg-arcade-yellow text-gray-900' :
                  index === 1 ? 'bg-gray-300 text-gray-700' :
                  index === 2 ? 'bg-amber-600 text-white' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {performer.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">
                    {performer.employeeName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{performer.department}</p>
                </div>
                <div className="text-right">
                  <div className="level-badge text-xs">{performer.level}</div>
                  <p className="text-xs text-gray-500 mt-1">{performer.xp.toLocaleString()} XP</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-1">
            View Full Leaderboard
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Employee Progress Grid */}
      <div className="card mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="card-header mb-0">Employee Progress Grid</h2>
          <div className="flex items-center gap-2">
            <select className="input py-1 px-2 text-sm w-40">
              <option>All Departments</option>
              {mockDepartments.map(dept => (
                <option key={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Level</th>
                <th>XP</th>
                <th>Courses</th>
                <th>Streak</th>
                <th>High Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockEmployees.map((employee) => {
                const dept = mockDepartments.find(d => d.id === employee.departmentId);
                return (
                  <tr key={employee.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-primary-700">
                            {employee.firstName[0]}{employee.lastName[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{employee.firstName} {employee.lastName}</p>
                          <p className="text-xs text-gray-500">{employee.jobTitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-gray-600">{dept?.name || 'N/A'}</td>
                    <td>
                      <div className="level-badge">{employee.level}</div>
                    </td>
                    <td>
                      <span className="font-mono text-sm text-arcade-neon">
                        {employee.totalXP.toLocaleString()}
                      </span>
                    </td>
                    <td>{employee.completedCourses}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <Flame className={`w-4 h-4 ${employee.currentStreak >= 7 ? 'text-arcade-orange' : 'text-gray-400'}`} />
                        <span>{employee.currentStreak}d</span>
                      </div>
                    </td>
                    <td>
                      <span className="font-medium">{employee.highScore}%</span>
                    </td>
                    <td>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        employee.status === 'active' ? 'bg-green-100 text-green-800' :
                        employee.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alerts Section */}
      {(stats.compliance.expiringCerts > 0 || stats.compliance.overdueTraining > 0) && (
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-amber-800">Attention Required</h3>
              <ul className="mt-2 text-sm text-amber-700 space-y-1">
                {stats.compliance.expiringCerts > 0 && (
                  <li>{stats.compliance.expiringCerts} certifications expiring within 30 days</li>
                )}
                {stats.compliance.overdueTraining > 0 && (
                  <li>{stats.compliance.overdueTraining} employees with overdue training</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Invite Modal */}
      {showInviteModal && (
        <div className="modal-overlay" onClick={() => setShowInviteModal(false)}>
          <div className="modal-content max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Invite Employees</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Email Addresses</label>
                <textarea
                  className="input h-32"
                  placeholder="Enter email addresses, one per line or comma-separated..."
                />
              </div>
              <div>
                <label className="label">Department</label>
                <select className="input">
                  <option value="">Select department...</option>
                  {mockDepartments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Training Path</label>
                <select className="input">
                  <option value="">Assign training path...</option>
                  <option value="tp-001">Part 145 Fundamentals</option>
                  <option value="tp-002">Human Factors Training</option>
                  <option value="tp-003">Advanced Avionics</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="sendWelcome" className="rounded" defaultChecked />
                <label htmlFor="sendWelcome" className="text-sm text-gray-700">
                  Send welcome email with login instructions
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowInviteModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button className="btn-primary">
                Send Invitations
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
