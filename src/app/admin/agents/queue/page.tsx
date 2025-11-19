'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Job {
  id: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  progress: number;
  priority: number;
  input: Record<string, unknown>;
  output: Record<string, unknown> | null;
  error: string | null;
  attempts: number;
  maxAttempts: number;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  agent: {
    id: string;
    name: string;
    slug: string;
    color: string;
  };
  createdBy: {
    firstName: string | null;
    lastName: string | null;
  };
  content: Array<{
    id: string;
    title: string;
    contentType: string;
    version: number;
  }>;
}

interface QueueStats {
  pending: number;
  processing: number;
  completed: number;
  failed: number;
  totalToday: number;
}

const statusColors = {
  PENDING: 'text-yellow-400 bg-yellow-900/30',
  PROCESSING: 'text-blue-400 bg-blue-900/30 animate-pulse',
  COMPLETED: 'text-green-400 bg-green-900/30',
  FAILED: 'text-red-400 bg-red-900/30',
  CANCELLED: 'text-gray-400 bg-gray-900/30',
};

export default function QueuePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [stats, setStats] = useState<QueueStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  useEffect(() => {
    fetchJobs();
    const interval = setInterval(fetchJobs, 3000); // Refresh every 3s
    return () => clearInterval(interval);
  }, [filter]);

  async function fetchJobs() {
    try {
      const statusParam = filter !== 'all' ? `&status=${filter}` : '';
      const res = await fetch(`/api/admin/agents/jobs?userId=demo-admin${statusParam}`);
      const data = await res.json();
      if (data.success) {
        setJobs(data.data.jobs);
        setStats(data.data.stats);
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setLoading(false);
    }
  }

  async function cancelJob(jobId: string) {
    try {
      await fetch(`/api/admin/agents/jobs/${jobId}?userId=demo-admin`, {
        method: 'DELETE',
      });
      fetchJobs();
    } catch (error) {
      console.error('Failed to cancel job:', error);
    }
  }

  function formatTime(date: string | null) {
    if (!date) return '-';
    return new Date(date).toLocaleTimeString();
  }

  function formatDuration(start: string | null, end: string | null) {
    if (!start) return '-';
    const startTime = new Date(start).getTime();
    const endTime = end ? new Date(end).getTime() : Date.now();
    const duration = Math.round((endTime - startTime) / 1000);
    if (duration < 60) return `${duration}s`;
    return `${Math.floor(duration / 60)}m ${duration % 60}s`;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-green-500 animate-pulse">
          LOADING QUEUE DATA...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border border-green-900 rounded-lg p-6 bg-black/50">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-green-400 tracking-wider">
              JOB QUEUE
            </h1>
            <p className="text-green-600 text-sm mt-1">
              Monitor and manage content generation jobs
            </p>
          </div>
          <Link
            href="/admin/agents"
            className="px-4 py-2 border border-green-700 rounded text-sm hover:bg-green-900/30 transition-colors"
          >
            ← BACK TO AGENTS
          </Link>
        </div>
      </div>

      {/* Stats Panel */}
      {stats && (
        <div className="grid grid-cols-5 gap-4">
          <div className="border border-yellow-900/50 rounded-lg p-4 bg-yellow-900/10 text-center">
            <div className="text-3xl font-bold text-yellow-400">{stats.pending}</div>
            <div className="text-xs text-yellow-600 mt-1">PENDING</div>
          </div>
          <div className="border border-blue-900/50 rounded-lg p-4 bg-blue-900/10 text-center">
            <div className="text-3xl font-bold text-blue-400">{stats.processing}</div>
            <div className="text-xs text-blue-600 mt-1">PROCESSING</div>
          </div>
          <div className="border border-green-900/50 rounded-lg p-4 bg-green-900/10 text-center">
            <div className="text-3xl font-bold text-green-400">{stats.completed}</div>
            <div className="text-xs text-green-600 mt-1">COMPLETED</div>
          </div>
          <div className="border border-red-900/50 rounded-lg p-4 bg-red-900/10 text-center">
            <div className="text-3xl font-bold text-red-400">{stats.failed}</div>
            <div className="text-xs text-red-600 mt-1">FAILED</div>
          </div>
          <div className="border border-green-900/50 rounded-lg p-4 bg-green-900/10 text-center">
            <div className="text-3xl font-bold text-green-400">{stats.totalToday}</div>
            <div className="text-xs text-green-600 mt-1">TODAY</div>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex gap-2">
        {['all', 'PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`
              px-4 py-2 rounded text-sm transition-colors
              ${filter === status
                ? 'bg-green-700 text-black'
                : 'border border-green-900 text-green-600 hover:border-green-700'
              }
            `}
          >
            {status === 'all' ? 'ALL' : status}
          </button>
        ))}
      </div>

      {/* Jobs Table */}
      <div className="border border-green-900 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-green-900/20 text-xs text-green-600">
              <th className="px-4 py-3 text-left">STATUS</th>
              <th className="px-4 py-3 text-left">AGENT</th>
              <th className="px-4 py-3 text-left">PROGRESS</th>
              <th className="px-4 py-3 text-left">CREATED</th>
              <th className="px-4 py-3 text-left">DURATION</th>
              <th className="px-4 py-3 text-left">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {jobs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-green-600">
                  No jobs found
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className="border-t border-green-900/50 hover:bg-green-900/10 cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs ${statusColors[job.status]}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-green-400">{job.agent.name}</div>
                    <div className="text-xs text-green-700">
                      {job.createdBy.firstName || 'System'}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="w-24">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-green-900 rounded overflow-hidden">
                          <div
                            className="h-full bg-green-500 transition-all"
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-green-600">{job.progress}%</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-green-600">
                    {formatTime(job.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-xs text-green-600">
                    {formatDuration(job.startedAt, job.completedAt)}
                  </td>
                  <td className="px-4 py-3">
                    {job.status === 'PENDING' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          cancelJob(job.id);
                        }}
                        className="text-xs text-red-500 hover:text-red-400"
                      >
                        CANCEL
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="border border-green-700 rounded-lg p-6 bg-black max-w-3xl w-full max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-green-400">
                JOB DETAILS: {selectedJob.agent.name}
              </h3>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-green-600 hover:text-green-400"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs text-green-700 mb-1">Status</div>
                <span className={`px-2 py-1 rounded text-xs ${statusColors[selectedJob.status]}`}>
                  {selectedJob.status}
                </span>
              </div>
              <div>
                <div className="text-xs text-green-700 mb-1">Progress</div>
                <div className="text-sm text-green-400">{selectedJob.progress}%</div>
              </div>
              <div>
                <div className="text-xs text-green-700 mb-1">Attempts</div>
                <div className="text-sm text-green-400">
                  {selectedJob.attempts} / {selectedJob.maxAttempts}
                </div>
              </div>
              <div>
                <div className="text-xs text-green-700 mb-1">Priority</div>
                <div className="text-sm text-green-400">{selectedJob.priority}</div>
              </div>
            </div>

            {selectedJob.error && (
              <div className="mb-4">
                <div className="text-xs text-red-600 mb-1">Error</div>
                <div className="bg-red-900/20 border border-red-900 rounded p-3 text-xs text-red-400">
                  {selectedJob.error}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-green-700 mb-1">Input</div>
                <pre className="bg-black border border-green-900 rounded p-3 text-xs text-green-400 font-mono overflow-auto max-h-40">
                  {JSON.stringify(selectedJob.input, null, 2)}
                </pre>
              </div>
              <div>
                <div className="text-xs text-green-700 mb-1">Output</div>
                <pre className="bg-black border border-green-900 rounded p-3 text-xs text-green-400 font-mono overflow-auto max-h-40">
                  {selectedJob.output
                    ? JSON.stringify(selectedJob.output, null, 2)
                    : '> No output yet'}
                </pre>
              </div>
            </div>

            {selectedJob.content.length > 0 && (
              <div className="mt-4">
                <div className="text-xs text-green-700 mb-1">Generated Content</div>
                <div className="space-y-2">
                  {selectedJob.content.map((content) => (
                    <div
                      key={content.id}
                      className="flex items-center justify-between border border-green-900 rounded p-2"
                    >
                      <span className="text-sm text-green-400">{content.title}</span>
                      <span className="text-xs text-green-700">v{content.version}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
