'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Agent {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: 'CONTENT_CREATION' | 'QUALITY_REVIEW' | 'SYSTEM';
  status: 'IDLE' | 'BUSY' | 'ERROR' | 'OFFLINE';
  icon: string;
  color: string;
  endpoint: string;
  stats: {
    pending: number;
    processing: number;
    completed: number;
    failed: number;
  };
}

const categoryLabels = {
  CONTENT_CREATION: 'CONTENT CREATION AGENTS',
  QUALITY_REVIEW: 'QUALITY & REVIEW AGENTS',
  SYSTEM: 'SYSTEM AGENTS',
};

const statusColors = {
  IDLE: 'text-green-400',
  BUSY: 'text-yellow-400 animate-pulse',
  ERROR: 'text-red-400',
  OFFLINE: 'text-gray-500',
};

const statusIcons = {
  IDLE: '●',
  BUSY: '◐',
  ERROR: '✕',
  OFFLINE: '○',
};

export default function AgentDashboard() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [testInput, setTestInput] = useState('');
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    fetchAgents();
    const interval = setInterval(fetchAgents, 5000); // Refresh every 5s
    return () => clearInterval(interval);
  }, []);

  async function fetchAgents() {
    try {
      // For demo, use a test user ID
      const res = await fetch('/api/admin/agents?userId=demo-admin');
      const data = await res.json();
      if (data.success) {
        setAgents(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch agents:', error);
    } finally {
      setLoading(false);
    }
  }

  async function testAgent(agent: Agent) {
    setTesting(true);
    setTestResult(null);

    try {
      let body = {};
      try {
        body = JSON.parse(testInput || '{}');
      } catch {
        body = { topic: testInput || 'Test topic' };
      }

      const res = await fetch(`${agent.endpoint}?userId=demo-admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      setTestResult(JSON.stringify(data, null, 2));
      fetchAgents(); // Refresh stats
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setTesting(false);
    }
  }

  const groupedAgents = agents.reduce((acc, agent) => {
    if (!acc[agent.category]) {
      acc[agent.category] = [];
    }
    acc[agent.category].push(agent);
    return acc;
  }, {} as Record<string, Agent[]>);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-green-500 animate-pulse">
          INITIALIZING AGENT SYSTEMS...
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
              AGENT CONTROL CENTER
            </h1>
            <p className="text-green-600 text-sm mt-1">
              {agents.length} agents registered • {agents.filter(a => a.status === 'BUSY').length} active
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/agents/workflow"
              className="px-4 py-2 border border-green-700 rounded text-sm hover:bg-green-900/30 transition-colors"
            >
              WORKFLOW BUILDER
            </Link>
            <Link
              href="/admin/agents/queue"
              className="px-4 py-2 border border-green-700 rounded text-sm hover:bg-green-900/30 transition-colors"
            >
              VIEW QUEUE
            </Link>
          </div>
        </div>
      </div>

      {/* Agent Grid by Category */}
      {(['CONTENT_CREATION', 'QUALITY_REVIEW', 'SYSTEM'] as const).map((category) => (
        groupedAgents[category] && (
          <div key={category} className="space-y-4">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-bold text-green-500 tracking-wider">
                {categoryLabels[category]}
              </h2>
              <div className="flex-1 border-t border-green-900/50"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {groupedAgents[category].map((agent) => (
                <div
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  className={`
                    border rounded-lg p-4 cursor-pointer transition-all
                    ${selectedAgent?.id === agent.id
                      ? 'border-green-500 bg-green-900/20'
                      : 'border-green-900 hover:border-green-700 bg-black/30'
                    }
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={statusColors[agent.status]}>
                        {statusIcons[agent.status]}
                      </span>
                      <span className="font-bold text-sm">{agent.name}</span>
                    </div>
                    <span className="text-xs text-green-700">{agent.status}</span>
                  </div>

                  <p className="text-xs text-green-600 mb-4 line-clamp-2">
                    {agent.description}
                  </p>

                  {/* Stats Bar */}
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div className="text-center">
                      <div className="text-yellow-400">{agent.stats.pending}</div>
                      <div className="text-green-800">PEND</div>
                    </div>
                    <div className="text-center">
                      <div className="text-blue-400">{agent.stats.processing}</div>
                      <div className="text-green-800">PROC</div>
                    </div>
                    <div className="text-center">
                      <div className="text-green-400">{agent.stats.completed}</div>
                      <div className="text-green-800">DONE</div>
                    </div>
                    <div className="text-center">
                      <div className="text-red-400">{agent.stats.failed}</div>
                      <div className="text-green-800">FAIL</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      ))}

      {/* Empty State */}
      {agents.length === 0 && (
        <div className="border border-green-900 rounded-lg p-8 text-center">
          <p className="text-green-600 mb-4">No agents found. Initialize the system?</p>
          <button
            onClick={async () => {
              await fetch('/api/admin/agents/seed?userId=demo-admin', { method: 'POST' });
              fetchAgents();
            }}
            className="px-6 py-2 border border-green-500 rounded hover:bg-green-900/30 transition-colors"
          >
            INITIALIZE AGENTS
          </button>
        </div>
      )}

      {/* Agent Test Panel */}
      {selectedAgent && (
        <div className="border border-green-700 rounded-lg p-6 bg-green-900/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-green-400">
              TEST: {selectedAgent.name}
            </h3>
            <button
              onClick={() => setSelectedAgent(null)}
              className="text-green-600 hover:text-green-400"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Input */}
            <div>
              <label className="block text-xs text-green-600 mb-2">
                INPUT (JSON or simple text)
              </label>
              <textarea
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                placeholder='{"topic": "Ohm\'s Law", "gradeLevel": "High School"}'
                className="w-full h-48 bg-black border border-green-900 rounded p-3 text-sm text-green-400 font-mono resize-none focus:border-green-500 focus:outline-none"
              />
              <button
                onClick={() => testAgent(selectedAgent)}
                disabled={testing}
                className={`
                  mt-3 w-full py-2 rounded font-bold text-sm transition-all
                  ${testing
                    ? 'bg-green-900/50 text-green-600 cursor-wait'
                    : 'bg-green-700 text-black hover:bg-green-600'
                  }
                `}
              >
                {testing ? 'PROCESSING...' : 'EXECUTE AGENT'}
              </button>
            </div>

            {/* Output */}
            <div>
              <label className="block text-xs text-green-600 mb-2">
                OUTPUT
              </label>
              <pre className="w-full h-64 bg-black border border-green-900 rounded p-3 text-xs text-green-400 font-mono overflow-auto">
                {testResult || '> Awaiting execution...'}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
