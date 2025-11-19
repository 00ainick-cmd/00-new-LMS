'use client'

import { useEffect, useState } from 'react'
import {
  Activity,
  Cpu,
  Database,
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Pause,
  Play,
  RefreshCw,
  TrendingUp,
  DollarSign,
  Layers,
  GitBranch,
  Radio
} from 'lucide-react'

// Types for the dashboard
interface AgentJob {
  id: string
  agentType: { name: string; category: string }
  status: string
  priority: string
  progress: number
  startedAt: string | null
  createdAt: string
}

interface QueueStat {
  priority: string
  count: number
  oldestJob?: string
}

interface AgentStat {
  agentTypeId: string
  totalJobs: number
  successCount: number
  avgDuration: number
  totalCost: number
  successRate: number
}

interface DashboardData {
  summary: {
    totalJobs: number
    activeJobs: number
    queuedJobs: number
    completedToday: number
    failedToday: number
    successRate: number
    totalCost: number
    totalTokens: number
  }
  queueDepth: QueueStat[]
  agentStats: AgentStat[]
  recentJobs: AgentJob[]
}

// Workflow for trajectory display
interface WorkflowStep {
  name: string
  status: 'completed' | 'active' | 'pending' | 'failed'
  duration?: number
}

export default function MissionControlPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [systemStatus, setSystemStatus] = useState<'nominal' | 'warning' | 'critical'>('nominal')

  // Sample workflow trajectory
  const [trajectory] = useState<WorkflowStep[]>([
    { name: 'Initialize', status: 'completed', duration: 2 },
    { name: 'Content Gen', status: 'completed', duration: 45 },
    { name: 'Quality Check', status: 'active', duration: 12 },
    { name: 'Formatting', status: 'pending' },
    { name: 'Review', status: 'pending' },
    { name: 'Deploy', status: 'pending' },
  ])

  // Countdown timers
  const [countdowns, setCountdowns] = useState([
    { id: '1', name: 'Daily Content Gen', targetTime: new Date(Date.now() + 3600000), type: 'scheduled' },
    { id: '2', name: 'Weekly Report', targetTime: new Date(Date.now() + 86400000), type: 'scheduled' },
    { id: '3', name: 'Assessment Update', targetTime: new Date(Date.now() + 7200000), type: 'scheduled' },
  ])

  useEffect(() => {
    fetchData()
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    const dataInterval = setInterval(fetchData, 5000)

    return () => {
      clearInterval(interval)
      clearInterval(dataInterval)
    }
  }, [])

  async function fetchData() {
    try {
      const response = await fetch('/api/agents/metrics?period=day')
      const result = await response.json()
      if (result.success) {
        setData(result.data)
        // Update system status based on metrics
        if (result.data.summary.failedToday > 5) {
          setSystemStatus('critical')
        } else if (result.data.summary.failedToday > 2 || result.data.summary.queuedJobs > 20) {
          setSystemStatus('warning')
        } else {
          setSystemStatus('nominal')
        }
      }
    } catch (error) {
      console.error('Failed to fetch metrics:', error)
    } finally {
      setLoading(false)
    }
  }

  function formatCountdown(targetTime: Date): string {
    const diff = targetTime.getTime() - currentTime.getTime()
    if (diff <= 0) return 'T-00:00:00'

    const hours = Math.floor(diff / 3600000)
    const minutes = Math.floor((diff % 3600000) / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)

    return `T-${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  function getStatusColor(status: string): string {
    switch (status) {
      case 'RUNNING': return 'text-cyan-400'
      case 'COMPLETED': return 'text-green-400'
      case 'FAILED': return 'text-red-400'
      case 'QUEUED': return 'text-yellow-400'
      case 'PAUSED': return 'text-orange-400'
      default: return 'text-gray-400'
    }
  }

  function getPriorityColor(priority: string): string {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-500/20 text-red-400 border-red-500/50'
      case 'HIGH': return 'bg-orange-500/20 text-orange-400 border-orange-500/50'
      case 'NORMAL': return 'bg-blue-500/20 text-blue-400 border-blue-500/50'
      case 'LOW': return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-cyan-400 text-xl animate-pulse">
          Initializing Mission Control...
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 font-mono">
      {/* Header */}
      <header className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Radio className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-wider text-cyan-400">
                AGENT ORCHESTRA
              </h1>
              <p className="text-xs text-slate-500 tracking-widest">MISSION CONTROL CENTER</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold tabular-nums">
              {currentTime.toLocaleTimeString('en-US', { hour12: false })}
            </div>
            <div className="text-xs text-slate-500">
              {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>

        {/* System Status Bar */}
        <div className={`mt-4 p-3 rounded-lg border ${
          systemStatus === 'nominal' ? 'bg-green-500/10 border-green-500/30' :
          systemStatus === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
          'bg-red-500/10 border-red-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full animate-pulse ${
                systemStatus === 'nominal' ? 'bg-green-400' :
                systemStatus === 'warning' ? 'bg-yellow-400' :
                'bg-red-400'
              }`} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                System Status: {systemStatus}
              </span>
            </div>
            <button
              onClick={fetchData}
              className="p-1 hover:bg-slate-800 rounded transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-4">

        {/* Left Panel - Stats */}
        <div className="col-span-3 space-y-4">
          {/* Primary Metrics */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Primary Metrics
            </h2>
            <div className="space-y-3">
              <MetricRow
                icon={<Activity className="w-4 h-4" />}
                label="Active Processes"
                value={data?.summary.activeJobs || 0}
                color="text-cyan-400"
              />
              <MetricRow
                icon={<Layers className="w-4 h-4" />}
                label="Queue Depth"
                value={data?.summary.queuedJobs || 0}
                color="text-yellow-400"
              />
              <MetricRow
                icon={<CheckCircle className="w-4 h-4" />}
                label="Completed Today"
                value={data?.summary.completedToday || 0}
                color="text-green-400"
              />
              <MetricRow
                icon={<XCircle className="w-4 h-4" />}
                label="Failed Today"
                value={data?.summary.failedToday || 0}
                color="text-red-400"
              />
            </div>
          </div>

          {/* Success Rate Gauge */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Success Rate
            </h2>
            <div className="relative pt-4">
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-slate-800"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${(data?.summary.successRate || 0) * 352} 352`}
                      className="text-cyan-400 transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold">
                      {((data?.summary.successRate || 0) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cost Tracking */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Cost Analysis
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Total Cost</span>
                <span className="text-lg font-bold text-green-400">
                  ${(data?.summary.totalCost || 0).toFixed(4)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Total Tokens</span>
                <span className="text-sm font-mono">
                  {(data?.summary.totalTokens || 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Panel - Main Display */}
        <div className="col-span-6 space-y-4">
          {/* Content Flow Trajectory */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Content Generation Trajectory
            </h2>
            <div className="relative">
              {/* Trajectory Line */}
              <div className="absolute top-6 left-0 right-0 h-0.5 bg-slate-700" />

              {/* Trajectory Points */}
              <div className="relative flex justify-between">
                {trajectory.map((step, index) => (
                  <div key={step.name} className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full border-2 z-10 ${
                      step.status === 'completed' ? 'bg-green-400 border-green-400' :
                      step.status === 'active' ? 'bg-cyan-400 border-cyan-400 animate-pulse' :
                      step.status === 'failed' ? 'bg-red-400 border-red-400' :
                      'bg-slate-900 border-slate-600'
                    }`} />
                    <span className="text-xs mt-2 text-center max-w-16">
                      {step.name}
                    </span>
                    {step.duration && (
                      <span className="text-xs text-slate-500">
                        {step.duration}s
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active Processes */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Active Agent Processes
            </h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {data?.recentJobs.filter(j => j.status === 'RUNNING').map(job => (
                <div key={job.id} className="bg-slate-800/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-cyan-400" />
                      <span className="font-semibold">{job.agentType.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded border ${getPriorityColor(job.priority)}`}>
                      {job.priority}
                    </span>
                  </div>
                  <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
                    <span>{job.progress}%</span>
                    <span>{job.id.slice(0, 8)}</span>
                  </div>
                </div>
              ))}
              {(!data?.recentJobs.some(j => j.status === 'RUNNING')) && (
                <div className="text-center text-slate-500 py-8">
                  No active processes
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Activity Feed
            </h2>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {data?.recentJobs.slice(0, 10).map(job => (
                <div key={job.id} className="flex items-center justify-between text-sm py-1 border-b border-slate-800 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className={getStatusColor(job.status)}>●</span>
                    <span>{job.agentType.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-slate-500 text-xs">
                      {new Date(job.createdAt).toLocaleTimeString()}
                    </span>
                    <span className={`text-xs ${getStatusColor(job.status)}`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Schedules & Queue */}
        <div className="col-span-3 space-y-4">
          {/* Countdown Timers */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Scheduled Operations
            </h2>
            <div className="space-y-3">
              {countdowns.map(timer => (
                <div key={timer.id} className="bg-slate-800/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm font-semibold">{timer.name}</span>
                  </div>
                  <div className="text-xl font-bold text-cyan-400 font-mono">
                    {formatCountdown(timer.targetTime)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Queue Depth by Priority */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Queue Analysis
            </h2>
            <div className="space-y-3">
              {data?.queueDepth.map(queue => (
                <div key={queue.priority} className="flex items-center justify-between">
                  <span className={`text-sm px-2 py-0.5 rounded border ${getPriorityColor(queue.priority)}`}>
                    {queue.priority}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-400 rounded-full"
                        style={{ width: `${Math.min(100, queue.count * 10)}%` }}
                      />
                    </div>
                    <span className="text-sm font-mono w-8 text-right">{queue.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Agent Performance */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Agent Performance
            </h2>
            <div className="space-y-3 max-h-48 overflow-y-auto">
              {data?.agentStats.map(stat => (
                <div key={stat.agentTypeId} className="bg-slate-800/50 rounded p-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold truncate max-w-24">
                      {stat.agentTypeId.slice(0, 8)}
                    </span>
                    <span className={`text-xs ${
                      stat.successRate > 0.9 ? 'text-green-400' :
                      stat.successRate > 0.7 ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {(stat.successRate * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-xs text-slate-500">
                    <span>Jobs: {stat.totalJobs}</span>
                    <span>Avg: {stat.avgDuration.toFixed(0)}s</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-400 rounded-lg p-2 transition-colors">
                <Play className="w-4 h-4" />
                <span className="text-xs">Start</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/50 text-orange-400 rounded-lg p-2 transition-colors">
                <Pause className="w-4 h-4" />
                <span className="text-xs">Pause</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 text-green-400 rounded-lg p-2 transition-colors">
                <GitBranch className="w-4 h-4" />
                <span className="text-xs">Deploy</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-slate-500/20 hover:bg-slate-500/30 border border-slate-500/50 text-slate-400 rounded-lg p-2 transition-colors">
                <Database className="w-4 h-4" />
                <span className="text-xs">Logs</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status Bar */}
      <footer className="mt-6 bg-slate-900/50 border border-slate-800 rounded-lg p-3">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-6">
            <span>Total Jobs: {data?.summary.totalJobs || 0}</span>
            <span>Uptime: 99.9%</span>
            <span>API Latency: 45ms</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Last Updated:</span>
            <span className="text-cyan-400">{currentTime.toLocaleTimeString()}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Helper component for metric rows
function MetricRow({
  icon,
  label,
  value,
  color
}: {
  icon: React.ReactNode
  label: string
  value: number
  color: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className={color}>{icon}</span>
        <span className="text-sm text-slate-400">{label}</span>
      </div>
      <span className={`text-lg font-bold ${color}`}>{value}</span>
    </div>
  )
}
