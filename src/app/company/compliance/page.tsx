'use client';

import { useState } from 'react';
import {
  FileCheck,
  Download,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  Calendar,
  Filter,
  Search,
  FileText,
  Shield,
  Award,
  ChevronDown,
  Eye,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { mockEmployees, mockDepartments, mockCertifications, mockAuditLogs } from '@/data/mockData';
import { format } from 'date-fns';

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'certifications' | 'reports' | 'audit'>('overview');
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  // Calculate compliance stats
  const totalEmployees = mockEmployees.length;
  const compliantEmployees = mockEmployees.filter(e => e.completedCourses >= 5).length;
  const expiringCerts = mockCertifications.filter(c => c.status === 'expiring_soon').length;
  const expiredCerts = mockCertifications.filter(c => c.status === 'expired').length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compliance & Reporting</h1>
          <p className="text-gray-600">Track certifications and generate Part 145 compliance reports</p>
        </div>
        <button
          onClick={() => setShowGenerateModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <FileText className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {/* Compliance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <Shield className="w-8 h-8 text-green-600" />
            <span className="status-compliant">Good</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {Math.round((compliantEmployees / totalEmployees) * 100)}%
          </div>
          <p className="text-sm text-gray-600">Overall Compliance</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <Award className="w-8 h-8 text-primary-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {mockCertifications.filter(c => c.status === 'valid').length}
          </div>
          <p className="text-sm text-gray-600">Valid Certifications</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <Clock className="w-8 h-8 text-yellow-600" />
            {expiringCerts > 0 && <span className="status-warning">Action Needed</span>}
          </div>
          <div className="text-2xl font-bold text-gray-900">{expiringCerts}</div>
          <p className="text-sm text-gray-600">Expiring Soon (30 days)</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <XCircle className="w-8 h-8 text-red-600" />
            {expiredCerts > 0 && <span className="status-expired">Critical</span>}
          </div>
          <div className="text-2xl font-bold text-gray-900">{expiredCerts}</div>
          <p className="text-sm text-gray-600">Expired Certifications</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-8">
          {[
            { id: 'overview', label: 'Overview', icon: FileCheck },
            { id: 'certifications', label: 'Certifications', icon: Award },
            { id: 'reports', label: 'Reports', icon: FileText },
            { id: 'audit', label: 'Audit Trail', icon: RefreshCw },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Department Compliance */}
          <div className="card">
            <h3 className="card-header">Department Compliance</h3>
            <div className="space-y-4">
              {mockDepartments.map((dept) => {
                const deptEmployees = mockEmployees.filter(e => e.departmentId === dept.id);
                const compliant = deptEmployees.filter(e => e.completedCourses >= 5).length;
                const percentage = deptEmployees.length > 0 ? Math.round((compliant / deptEmployees.length) * 100) : 0;

                return (
                  <div key={dept.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{dept.name}</p>
                      <p className="text-sm text-gray-500">{compliant}/{deptEmployees.length} compliant</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            percentage >= 90 ? 'bg-green-500' :
                            percentage >= 70 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className={`text-sm font-medium ${
                        percentage >= 90 ? 'text-green-600' :
                        percentage >= 70 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {percentage}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Expiration Timeline */}
          <div className="card">
            <h3 className="card-header">Upcoming Expirations</h3>
            <div className="space-y-3">
              {mockCertifications
                .filter(cert => cert.status === 'expiring_soon' || cert.status === 'expired')
                .map((cert) => {
                  const employee = mockEmployees.find(e => e.id === cert.employeeId);
                  return (
                    <div
                      key={cert.id}
                      className={`p-3 rounded-lg border ${
                        cert.status === 'expired' ? 'bg-red-50 border-red-200' : 'bg-yellow-50 border-yellow-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">
                            {employee?.firstName} {employee?.lastName}
                          </p>
                          <p className="text-sm text-gray-600">{cert.certificateNumber}</p>
                        </div>
                        <div className="text-right">
                          <span className={cert.status === 'expired' ? 'status-expired' : 'status-warning'}>
                            {cert.status === 'expired' ? 'Expired' : 'Expiring'}
                          </span>
                          <p className="text-xs text-gray-500 mt-1">
                            {cert.expiresAt && format(cert.expiresAt, 'MMM d, yyyy')}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              {mockCertifications.filter(c => c.status !== 'valid').length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                  <p>All certifications are up to date!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'certifications' && (
        <div className="card p-0">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search certifications..."
                  className="input pl-10"
                />
              </div>
              <select className="input w-40">
                <option value="">All Status</option>
                <option value="valid">Valid</option>
                <option value="expiring_soon">Expiring Soon</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Certificate Number</th>
                  <th>Course</th>
                  <th>Issued Date</th>
                  <th>Expiration</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockCertifications.map((cert) => {
                  const employee = mockEmployees.find(e => e.id === cert.employeeId);
                  return (
                    <tr key={cert.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-primary-700">
                              {employee?.firstName[0]}{employee?.lastName[0]}
                            </span>
                          </div>
                          <span className="font-medium">
                            {employee?.firstName} {employee?.lastName}
                          </span>
                        </div>
                      </td>
                      <td className="font-mono text-sm">{cert.certificateNumber}</td>
                      <td>Part 145 Regulations</td>
                      <td>{format(cert.issuedAt, 'MMM d, yyyy')}</td>
                      <td>{cert.expiresAt ? format(cert.expiresAt, 'MMM d, yyyy') : 'No expiration'}</td>
                      <td>
                        <span className={
                          cert.status === 'valid' ? 'status-compliant' :
                          cert.status === 'expiring_soon' ? 'status-warning' :
                          'status-expired'
                        }>
                          {cert.status === 'valid' && <CheckCircle className="w-3 h-3 mr-1 inline" />}
                          {cert.status === 'expiring_soon' && <Clock className="w-3 h-3 mr-1 inline" />}
                          {cert.status === 'expired' && <XCircle className="w-3 h-3 mr-1 inline" />}
                          {cert.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedCertificate(cert.id)}
                            className="p-1 hover:bg-gray-100 rounded"
                            title="View"
                          >
                            <Eye className="w-4 h-4 text-gray-500" />
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded" title="Download">
                            <Download className="w-4 h-4 text-gray-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Part 145 Compliance Report',
              description: 'Complete compliance status for regulatory submission',
              icon: Shield,
              lastGenerated: '2024-01-15',
            },
            {
              title: 'Training Summary Report',
              description: 'Overview of all training completion and progress',
              icon: FileCheck,
              lastGenerated: '2024-01-14',
            },
            {
              title: 'Certification Status Report',
              description: 'List of all certifications and their status',
              icon: Award,
              lastGenerated: '2024-01-10',
            },
            {
              title: 'Expiration Forecast Report',
              description: 'Upcoming certification expirations by month',
              icon: Calendar,
              lastGenerated: '2024-01-08',
            },
            {
              title: 'Department Analysis Report',
              description: 'Compliance breakdown by department',
              icon: FileText,
              lastGenerated: '2024-01-05',
            },
            {
              title: 'Audit Trail Report',
              description: 'Complete log of all compliance-related activities',
              icon: RefreshCw,
              lastGenerated: '2024-01-02',
            },
          ].map((report, index) => (
            <div key={index} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <report.icon className="w-8 h-8 text-primary-600" />
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Download className="w-4 h-4 text-gray-500" />
                </button>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{report.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{report.description}</p>
              <p className="text-xs text-gray-500">
                Last generated: {format(new Date(report.lastGenerated), 'MMM d, yyyy')}
              </p>
              <button className="w-full mt-4 btn-secondary text-sm">
                Generate New
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'audit' && (
        <div className="card p-0">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search audit logs..."
                  className="input pl-10"
                />
              </div>
              <select className="input w-48">
                <option value="">All Actions</option>
                <option value="USER_CREATED">User Created</option>
                <option value="COURSE_COMPLETED">Course Completed</option>
                <option value="REPORT_GENERATED">Report Generated</option>
                <option value="TRAINING_ASSIGNED">Training Assigned</option>
                <option value="CERTIFICATE_ISSUED">Certificate Issued</option>
              </select>
              <input type="date" className="input w-40" />
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {mockAuditLogs.map((log) => {
              const user = mockEmployees.find(e => e.id === log.userId);
              return (
                <div key={log.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        log.action.includes('COMPLETED') || log.action.includes('ISSUED') ? 'bg-green-100' :
                        log.action.includes('CREATED') || log.action.includes('ASSIGNED') ? 'bg-blue-100' :
                        'bg-gray-100'
                      }`}>
                        {log.action.includes('COMPLETED') || log.action.includes('ISSUED') ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : log.action.includes('CREATED') ? (
                          <Users className="w-4 h-4 text-blue-600" />
                        ) : log.action.includes('REPORT') ? (
                          <FileText className="w-4 h-4 text-gray-600" />
                        ) : (
                          <RefreshCw className="w-4 h-4 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{log.details}</p>
                        <p className="text-sm text-gray-500">
                          by {user?.firstName} {user?.lastName}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-900">
                        {format(log.timestamp, 'MMM d, yyyy')}
                      </p>
                      <p className="text-xs text-gray-500">
                        {format(log.timestamp, 'h:mm a')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="modal-overlay" onClick={() => setShowGenerateModal(false)}>
          <div className="modal-content max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Generate Compliance Report</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Report Type</label>
                <select className="input">
                  <option value="part145">Part 145 Compliance Report</option>
                  <option value="training">Training Summary Report</option>
                  <option value="certification">Certification Status Report</option>
                  <option value="audit">Audit Trail Report</option>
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
              <div className="flex items-center gap-2">
                <input type="checkbox" id="includeSignature" className="rounded" />
                <label htmlFor="includeSignature" className="text-sm text-gray-700">
                  Include digital signature for regulatory submission
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowGenerateModal(false)} className="btn-secondary">
                Cancel
              </button>
              <button className="btn-primary flex items-center gap-2">
                <Download className="w-4 h-4" />
                Generate Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Preview Modal */}
      {selectedCertificate && (
        <div className="modal-overlay" onClick={() => setSelectedCertificate(null)}>
          <div className="modal-content max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-center border-2 border-gray-200 rounded-lg p-8 bg-gradient-to-br from-white to-gray-50">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Certificate of Completion</h2>
              <p className="text-gray-600 mb-6">This certifies that</p>
              <p className="text-xl font-semibold text-primary-600 mb-6">John Smith</p>
              <p className="text-gray-600 mb-2">has successfully completed</p>
              <p className="text-lg font-medium text-gray-900 mb-6">Part 145 Regulations Overview</p>
              <div className="flex items-center justify-center gap-8 text-sm text-gray-500 mb-6">
                <div>
                  <p className="font-medium text-gray-900">Issue Date</p>
                  <p>January 15, 2024</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Certificate #</p>
                  <p>CERT-2024-001</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Expires</p>
                  <p>January 15, 2025</p>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <p className="text-xs text-gray-500">SkyTech Aviation Services - EASA.145.1234</p>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setSelectedCertificate(null)} className="btn-secondary">
                Close
              </button>
              <button className="btn-primary flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Import Users icon for audit log
import { Users } from 'lucide-react';
