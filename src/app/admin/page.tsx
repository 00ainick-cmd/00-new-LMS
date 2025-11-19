'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Factory,
  BookOpen,
  Users,
  Trophy,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Zap,
  FileText,
  Gamepad2
} from 'lucide-react'

interface DashboardStats {
  totalCourses: number
  totalModules: number
  totalUsers: number
  totalAssessments: number
  recentActivity: {
    type: string
    message: string
    time: string
  }[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCourses: 0,
    totalModules: 0,
    totalUsers: 0,
    totalAssessments: 0,
    recentActivity: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch courses
        const coursesRes = await fetch('/api/courses')
        const coursesData = await coursesRes.json()

        // Fetch users
        const usersRes = await fetch('/api/users')
        const usersData = await usersRes.json()

        // Calculate stats
        const courses = coursesData.data || []
        const users = usersData.data || []

        const moduleCount = courses.reduce((acc: number, course: { modules: unknown[] }) =>
          acc + (course.modules?.length || 0), 0)

        setStats({
          totalCourses: courses.length,
          totalModules: moduleCount,
          totalUsers: users.length,
          totalAssessments: Math.floor(moduleCount * 0.8), // Estimate
          recentActivity: [
            { type: 'course', message: 'New course generated: "Circuit Analysis"', time: '2 hours ago' },
            { type: 'user', message: 'New user registered: john.doe@example.com', time: '4 hours ago' },
            { type: 'assessment', message: 'Assessment completed by 12 students', time: '6 hours ago' },
            { type: 'badge', message: 'Badge "Quick Learner" earned by 5 users', time: '1 day ago' },
          ]
        })
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      label: 'Total Courses',
      value: stats.totalCourses,
      icon: BookOpen,
      color: 'from-cyan-500 to-blue-500',
      change: '+12%'
    },
    {
      label: 'Total Modules',
      value: stats.totalModules,
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
      change: '+8%'
    },
    {
      label: 'Active Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'from-green-500 to-emerald-500',
      change: '+24%'
    },
    {
      label: 'Assessments',
      value: stats.totalAssessments,
      icon: Trophy,
      color: 'from-orange-500 to-yellow-500',
      change: '+15%'
    },
  ]

  const quickActions = [
    {
      title: 'Content Factory',
      description: 'Generate courses with AI agents',
      icon: Factory,
      href: '/admin/content-factory',
      color: 'bg-gradient-to-r from-cyan-500 to-purple-500'
    },
    {
      title: 'Manage Courses',
      description: 'Edit and organize courses',
      icon: BookOpen,
      href: '/admin/courses',
      color: 'bg-gradient-to-r from-green-500 to-emerald-500'
    },
    {
      title: 'User Management',
      description: 'Manage students and admins',
      icon: Users,
      href: '/admin/users',
      color: 'bg-gradient-to-r from-orange-500 to-yellow-500'
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome back! Here&apos;s what&apos;s happening with your LMS.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="flex items-center gap-1 text-sm text-green-400">
                <TrendingUp size={14} />
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className="group bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center mb-4`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-cyan-400 transition-colors">
                {action.title}
              </h3>
              <p className="text-sm text-gray-400 mb-4">{action.description}</p>
              <div className="flex items-center text-cyan-400 text-sm font-medium">
                Get Started
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity & Content Factory Promo */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="text-cyan-400" size={20} />
            Recent Activity
          </h2>
          <div className="space-y-4">
            {stats.recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start gap-3 pb-4 border-b border-gray-700 last:border-0">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                  ${activity.type === 'course' ? 'bg-cyan-500/20 text-cyan-400' :
                    activity.type === 'user' ? 'bg-green-500/20 text-green-400' :
                    activity.type === 'assessment' ? 'bg-purple-500/20 text-purple-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }
                `}>
                  {activity.type === 'course' && <BookOpen size={14} />}
                  {activity.type === 'user' && <Users size={14} />}
                  {activity.type === 'assessment' && <CheckCircle size={14} />}
                  {activity.type === 'badge' && <Trophy size={14} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Factory Promo */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-cyan-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg">
                <Factory className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Content Factory</h2>
                <p className="text-sm text-gray-400">AI-Powered Course Generation</p>
              </div>
            </div>

            <p className="text-gray-300 mb-6">
              Generate complete courses automatically using AI agents. Create lesson plans,
              assessments, and interactive content in minutes instead of hours.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <Zap className="text-yellow-400" size={16} />
                <span>Instant Generation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Gamepad2 className="text-purple-400" size={16} />
                <span>Retro Games</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <FileText className="text-cyan-400" size={16} />
                <span>NEETS Modules</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="text-green-400" size={16} />
                <span>Auto Assessments</span>
              </div>
            </div>

            <Link
              href="/admin/content-factory"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
            >
              Launch Content Factory
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold mb-4">System Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 bg-gray-900 rounded-lg">
            <CheckCircle className="text-green-400" size={20} />
            <div>
              <p className="font-medium">Database</p>
              <p className="text-sm text-green-400">Operational</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-900 rounded-lg">
            <CheckCircle className="text-green-400" size={20} />
            <div>
              <p className="font-medium">API Services</p>
              <p className="text-sm text-green-400">All Systems Go</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-900 rounded-lg">
            <AlertCircle className="text-yellow-400" size={20} />
            <div>
              <p className="font-medium">AI Agents</p>
              <p className="text-sm text-yellow-400">Demo Mode</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
