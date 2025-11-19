'use client';

import { useState } from 'react';
import {
  GraduationCap,
  Plus,
  Edit,
  Trash2,
  Users,
  Clock,
  CheckCircle,
  ChevronRight,
  AlertCircle,
  Calendar
} from 'lucide-react';
import { mockTrainingPaths, mockCourses, mockDepartments } from '@/data/mockData';

export default function TrainingPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Training Paths</h1>
          <p className="text-gray-600">Configure and manage training curricula for your team</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Training Path
        </button>
      </div>

      {/* Training Paths Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {mockTrainingPaths.map((path) => (
          <div key={path.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  path.isRequired ? 'bg-red-100' : 'bg-primary-100'
                }`}>
                  <GraduationCap className={`w-5 h-5 ${
                    path.isRequired ? 'text-red-600' : 'text-primary-600'
                  }`} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{path.name}</h3>
                  {path.isRequired && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                      Required
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 hover:bg-gray-100 rounded">
                  <Edit className="w-4 h-4 text-gray-500" />
                </button>
                <button className="p-1.5 hover:bg-gray-100 rounded">
                  <Trash2 className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">{path.description}</p>

            <div className="space-y-3 mb-4">
              {path.courses.slice(0, 3).map((courseId, index) => {
                const course = mockCourses.find(c => c.id === courseId);
                return course ? (
                  <div key={courseId} className="flex items-center gap-3 text-sm">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{course.title}</span>
                    <span className="text-gray-400 ml-auto">{course.duration}m</span>
                  </div>
                ) : null;
              })}
              {path.courses.length > 3 && (
                <p className="text-xs text-gray-500 pl-9">
                  +{path.courses.length - 3} more courses
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  45 assigned
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {path.courses.length * 60}m total
                </span>
              </div>
              {path.dueDate && (
                <span className="text-xs text-amber-600 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Due {path.dueDate.toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Available Courses */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="card-header mb-0">Available Courses</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            Browse Catalog
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Category</th>
                <th>Duration</th>
                <th>XP Reward</th>
                <th>Assigned</th>
                <th>Completion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockCourses.map((course) => {
                const completionRate = 60 + Math.floor(Math.random() * 35);
                return (
                  <tr key={course.id}>
                    <td>
                      <div>
                        <p className="font-medium text-gray-900">{course.title}</p>
                        <p className="text-xs text-gray-500">{course.description.slice(0, 50)}...</p>
                      </div>
                    </td>
                    <td>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                        {course.category}
                      </span>
                    </td>
                    <td>
                      <span className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-4 h-4" />
                        {course.duration}m
                      </span>
                    </td>
                    <td>
                      <span className="font-mono text-sm text-arcade-neon">
                        +{course.xpReward} XP
                      </span>
                    </td>
                    <td className="text-gray-600">
                      {20 + Math.floor(Math.random() * 100)} users
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500"
                            style={{ width: `${completionRate}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{completionRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Training Path Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Training Path</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Training Path Name</label>
                <input type="text" className="input" placeholder="e.g., Advanced Safety Training" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input h-20" placeholder="Brief description of this training path..." />
              </div>
              <div>
                <label className="label">Select Courses</label>
                <div className="border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
                  {mockCourses.map((course) => (
                    <label key={course.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{course.title}</p>
                        <p className="text-xs text-gray-500">{course.duration}m • {course.xpReward} XP</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Assign to Departments</label>
                <select className="input" multiple>
                  {mockDepartments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-gray-700">Required for compliance</span>
                </label>
              </div>
              <div>
                <label className="label">Due Date (Optional)</label>
                <input type="date" className="input" />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowCreateModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button className="btn-primary">Create Training Path</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
