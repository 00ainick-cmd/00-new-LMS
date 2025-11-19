'use client';

import { useState } from 'react';
import {
  UserPlus,
  Search,
  Filter,
  Download,
  MoreVertical,
  Mail,
  Trash2,
  Edit,
  GraduationCap,
  CheckCircle,
  Clock,
  XCircle,
  ChevronDown,
  Upload
} from 'lucide-react';
import { mockEmployees, mockDepartments, mockTrainingPaths } from '@/data/mockData';
import { Employee } from '@/types';

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showExportModal, setShowExportModal] = useState(false);

  const filteredEmployees = mockEmployees.filter(emp => {
    const matchesSearch =
      emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = !selectedDepartment || emp.departmentId === selectedDepartment;
    const matchesStatus = !selectedStatus || emp.status === selectedStatus;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const toggleAllUsers = () => {
    if (selectedUsers.length === filteredEmployees.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredEmployees.map(e => e.id));
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage employees, assign training, and track progress</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowExportModal(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Add Employee
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="input pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="input w-full md:w-48"
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            {mockDepartments.map(dept => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </select>
          <select
            className="input w-full md:w-40"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedUsers.length > 0 && (
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6 flex items-center justify-between">
          <span className="text-sm font-medium text-primary-800">
            {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAssignModal(true)}
              className="btn-secondary text-sm py-1.5"
            >
              <GraduationCap className="w-4 h-4 mr-1 inline" />
              Assign Training
            </button>
            <button className="btn-secondary text-sm py-1.5">
              <Mail className="w-4 h-4 mr-1 inline" />
              Send Email
            </button>
            <button className="btn-secondary text-sm py-1.5 text-red-600 hover:bg-red-50">
              <Trash2 className="w-4 h-4 mr-1 inline" />
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="card p-0">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th className="w-12">
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={selectedUsers.length === filteredEmployees.length && filteredEmployees.length > 0}
                    onChange={toggleAllUsers}
                  />
                </th>
                <th>Employee</th>
                <th>Department</th>
                <th>Role</th>
                <th>Training Progress</th>
                <th>Required Completions</th>
                <th>Status</th>
                <th className="w-12">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEmployees.map((employee) => {
                const dept = mockDepartments.find(d => d.id === employee.departmentId);
                const progressPercent = Math.round((employee.completedCourses / 20) * 100);
                const requiredCompleted = Math.min(employee.completedCourses, 5);

                return (
                  <tr key={employee.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="rounded"
                        checked={selectedUsers.includes(employee.id)}
                        onChange={() => toggleUserSelection(employee.id)}
                      />
                    </td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-primary-700">
                            {employee.firstName[0]}{employee.lastName[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {employee.firstName} {employee.lastName}
                          </p>
                          <p className="text-xs text-gray-500">{employee.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-gray-600">{dept?.name || 'Unassigned'}</td>
                    <td>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        employee.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                        employee.role === 'manager' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {employee.role}
                      </span>
                    </td>
                    <td>
                      <div className="w-32">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-gray-600">{employee.completedCourses}/20</span>
                          <span className="font-medium">{progressPercent}%</span>
                        </div>
                        <div className="xp-bar">
                          <div className="xp-fill" style={{ width: `${progressPercent}%` }} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div
                            key={i}
                            className={`w-4 h-4 rounded-full flex items-center justify-center ${
                              i <= requiredCompleted ? 'bg-green-500' : 'bg-gray-200'
                            }`}
                          >
                            {i <= requiredCompleted && (
                              <CheckCircle className="w-3 h-3 text-white" />
                            )}
                          </div>
                        ))}
                        <span className="text-xs text-gray-500 ml-1">{requiredCompleted}/5</span>
                      </div>
                    </td>
                    <td>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                        employee.status === 'active' ? 'bg-green-100 text-green-800' :
                        employee.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {employee.status === 'active' && <CheckCircle className="w-3 h-3" />}
                        {employee.status === 'pending' && <Clock className="w-3 h-3" />}
                        {employee.status === 'inactive' && <XCircle className="w-3 h-3" />}
                        {employee.status}
                      </span>
                    </td>
                    <td>
                      <div className="relative group">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <MoreVertical className="w-4 h-4 text-gray-500" />
                        </button>
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                            <Edit className="w-4 h-4" />
                            Edit Details
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                            <GraduationCap className="w-4 h-4" />
                            Assign Training
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Send Reminder
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            Download Report
                          </button>
                          <hr className="my-1" />
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-2">
                            <Trash2 className="w-4 h-4" />
                            Remove Employee
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Showing {filteredEmployees.length} of {mockEmployees.length} employees
          </p>
          <div className="flex items-center gap-2">
            <button className="btn-secondary py-1.5 px-3 text-sm" disabled>
              Previous
            </button>
            <button className="btn-secondary py-1.5 px-3 text-sm">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Employee</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">First Name</label>
                  <input type="text" className="input" placeholder="John" />
                </div>
                <div>
                  <label className="label">Last Name</label>
                  <input type="text" className="input" placeholder="Smith" />
                </div>
              </div>
              <div>
                <label className="label">Email Address</label>
                <input type="email" className="input" placeholder="john.smith@company.com" />
              </div>
              <div>
                <label className="label">Job Title</label>
                <input type="text" className="input" placeholder="Avionics Technician" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Department</label>
                  <select className="input">
                    <option value="">Select...</option>
                    {mockDepartments.map(dept => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Role</label>
                  <select className="input">
                    <option value="employee">Employee</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Initial Training Path</label>
                <select className="input">
                  <option value="">None</option>
                  {mockTrainingPaths.map(path => (
                    <option key={path.id} value={path.id}>{path.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="sendInvite" className="rounded" defaultChecked />
                <label htmlFor="sendInvite" className="text-sm text-gray-700">
                  Send invitation email
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button className="btn-primary">Add Employee</button>
            </div>
          </div>
        </div>
      )}

      {/* Assign Training Modal */}
      {showAssignModal && (
        <div className="modal-overlay" onClick={() => setShowAssignModal(false)}>
          <div className="modal-content max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Assign Training Path</h2>
            <p className="text-sm text-gray-600 mb-4">
              Assign training to {selectedUsers.length} selected employee{selectedUsers.length !== 1 ? 's' : ''}
            </p>
            <div className="space-y-4">
              <div>
                <label className="label">Training Path</label>
                <select className="input">
                  <option value="">Select training path...</option>
                  {mockTrainingPaths.map(path => (
                    <option key={path.id} value={path.id}>
                      {path.name} {path.isRequired && '(Required)'}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Due Date</label>
                <input type="date" className="input" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="markRequired" className="rounded" />
                <label htmlFor="markRequired" className="text-sm text-gray-700">
                  Mark as required for compliance
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="sendNotification" className="rounded" defaultChecked />
                <label htmlFor="sendNotification" className="text-sm text-gray-700">
                  Send notification to employees
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowAssignModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button className="btn-primary">Assign Training</button>
            </div>
          </div>
        </div>
      )}

      {/* Export Report Modal */}
      {showExportModal && (
        <div className="modal-overlay" onClick={() => setShowExportModal(false)}>
          <div className="modal-content max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Export Compliance Report</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Report Type</label>
                <select className="input">
                  <option value="compliance">Compliance Summary</option>
                  <option value="progress">Training Progress</option>
                  <option value="certifications">Certifications</option>
                  <option value="full">Full Employee Report</option>
                </select>
              </div>
              <div>
                <label className="label">Department</label>
                <select className="input">
                  <option value="">All Departments</option>
                  {mockDepartments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Date Range</label>
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" className="input" />
                  <input type="date" className="input" />
                </div>
              </div>
              <div>
                <label className="label">Format</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="format" value="pdf" defaultChecked />
                    <span className="text-sm">PDF</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="format" value="csv" />
                    <span className="text-sm">CSV</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="format" value="xlsx" />
                    <span className="text-sm">Excel</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowExportModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button className="btn-primary flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
