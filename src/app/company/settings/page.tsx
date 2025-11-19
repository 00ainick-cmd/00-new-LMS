'use client';

import { useState } from 'react';
import {
  Building2,
  Palette,
  Bell,
  Shield,
  Users,
  CreditCard,
  Save
} from 'lucide-react';
import { mockCompany, mockDepartments } from '@/data/mockData';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('company');

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Manage your company and platform settings</p>
      </div>

      <div className="flex gap-8">
        {/* Settings Navigation */}
        <div className="w-64 flex-shrink-0">
          <div className="card p-2">
            {[
              { id: 'company', label: 'Company Profile', icon: Building2 },
              { id: 'branding', label: 'Branding', icon: Palette },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'security', label: 'Security', icon: Shield },
              { id: 'departments', label: 'Departments', icon: Users },
              { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === item.id
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeTab === 'company' && (
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Company Profile</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Company Name</label>
                  <input type="text" className="input" defaultValue={mockCompany.name} />
                </div>
                <div>
                  <label className="label">Part 145 Certificate Number</label>
                  <input type="text" className="input" defaultValue={mockCompany.part145Number} />
                </div>
                <div>
                  <label className="label">Address</label>
                  <textarea className="input h-20" defaultValue={mockCompany.address} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Phone</label>
                    <input type="tel" className="input" defaultValue={mockCompany.phone} />
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input type="email" className="input" defaultValue={mockCompany.email} />
                  </div>
                </div>
                <div className="pt-4">
                  <button className="btn-primary flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'branding' && (
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Branding Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="label">Company Logo</label>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                      <Building2 className="w-8 h-8 text-gray-400" />
                    </div>
                    <button className="btn-secondary">Upload Logo</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="label">Primary Color</label>
                    <div className="flex items-center gap-3">
                      <input type="color" className="w-12 h-12 rounded-lg cursor-pointer" defaultValue="#2563eb" />
                      <input type="text" className="input flex-1" defaultValue="#2563eb" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Arcade Accent Color</label>
                    <div className="flex items-center gap-3">
                      <input type="color" className="w-12 h-12 rounded-lg cursor-pointer" defaultValue="#00ff88" />
                      <input type="text" className="input flex-1" defaultValue="#00ff88" />
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <button className="btn-primary flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Notification Settings</h2>
              <div className="space-y-4">
                {[
                  { label: 'Course completion notifications', description: 'Notify admins when employees complete courses' },
                  { label: 'Certification expiration alerts', description: 'Alert before certifications expire' },
                  { label: 'Compliance report reminders', description: 'Monthly compliance report reminders' },
                  { label: 'New user welcome emails', description: 'Send welcome emails to new employees' },
                  { label: 'Training assignment notifications', description: 'Notify users of new training assignments' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={index < 3} />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                ))}
                <div className="pt-4">
                  <button className="btn-primary flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'departments' && (
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Departments</h2>
                <button className="btn-primary text-sm">Add Department</button>
              </div>
              <div className="space-y-3">
                {mockDepartments.map((dept) => (
                  <div key={dept.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{dept.name}</p>
                      <p className="text-sm text-gray-500">{dept.employeeCount} employees</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="btn-secondary py-1.5 px-3 text-sm">Edit</button>
                      <button className="btn-secondary py-1.5 px-3 text-sm text-red-600 hover:bg-red-50">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Billing & Plans</h2>
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-primary-900">Enterprise Plan</p>
                    <p className="text-sm text-primary-700">150 seats • Unlimited courses</p>
                  </div>
                  <button className="btn-primary text-sm">Upgrade Plan</button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Seat Usage</p>
                    <p className="text-sm text-gray-500">127 of 150 seats used</p>
                  </div>
                  <button className="text-sm text-primary-600 font-medium">Add Seats</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Next Billing Date</p>
                    <p className="text-sm text-gray-500">February 1, 2024</p>
                  </div>
                  <span className="text-sm text-gray-600">$2,999/month</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Security Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                    <p className="text-sm text-gray-500">Require 2FA for all admin accounts</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Session Timeout</p>
                    <p className="text-sm text-gray-500">Automatically log out inactive users</p>
                  </div>
                  <select className="input w-32">
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>2 hours</option>
                    <option>4 hours</option>
                  </select>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Password Policy</p>
                    <p className="text-sm text-gray-500">Minimum password requirements</p>
                  </div>
                  <button className="text-sm text-primary-600 font-medium">Configure</button>
                </div>
                <div className="pt-4">
                  <button className="btn-primary flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
