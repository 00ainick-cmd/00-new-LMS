'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Agent {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  color: string;
}

interface WorkflowStep {
  agentId: string;
  name: string;
  agent?: Agent;
  inputMapping?: Record<string, string>;
  configuration?: Record<string, unknown>;
}

interface Workflow {
  id: string;
  name: string;
  description: string;
  status: string;
  isTemplate: boolean;
  steps: (WorkflowStep & { agent: Agent })[];
  createdBy: {
    firstName: string | null;
    lastName: string | null;
    email: string;
  };
  _count: {
    runs: number;
  };
}

const examplePipeline: WorkflowStep[] = [
  { agentId: '', name: '5E Lesson Plan Designer' },
  { agentId: '', name: 'NEETS Module Generator' },
  { agentId: '', name: 'Part 145 Expert Reviewer' },
  { agentId: '', name: 'Aligned Quiz Generator' },
  { agentId: '', name: 'Avionics Material Generator' },
  { agentId: '', name: 'Technical Simulation Designer' },
  { agentId: '', name: 'CAET Strategic Game Selector' },
  { agentId: '', name: 'AEA Guide Brand Mirror' },
];

export default function WorkflowBuilder() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSteps, setCurrentSteps] = useState<WorkflowStep[]>([]);
  const [workflowName, setWorkflowName] = useState('');
  const [workflowDescription, setWorkflowDescription] = useState('');
  const [isTemplate, setIsTemplate] = useState(false);
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState<string | null>(null);
  const [runResult, setRunResult] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [agentsRes, workflowsRes] = await Promise.all([
        fetch('/api/admin/agents?userId=demo-admin'),
        fetch('/api/admin/agents/workflows?userId=demo-admin'),
      ]);

      const agentsData = await agentsRes.json();
      const workflowsData = await workflowsRes.json();

      if (agentsData.success) {
        setAgents(agentsData.data);
      }
      if (workflowsData.success) {
        setWorkflows(workflowsData.data);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  }

  function addStep() {
    if (agents.length === 0) return;
    setCurrentSteps([...currentSteps, { agentId: agents[0].id, name: agents[0].name }]);
  }

  function removeStep(index: number) {
    setCurrentSteps(currentSteps.filter((_, i) => i !== index));
  }

  function updateStep(index: number, agentId: string) {
    const agent = agents.find(a => a.id === agentId);
    if (!agent) return;

    const newSteps = [...currentSteps];
    newSteps[index] = { agentId, name: agent.name };
    setCurrentSteps(newSteps);
  }

  function moveStep(index: number, direction: 'up' | 'down') {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= currentSteps.length) return;

    const newSteps = [...currentSteps];
    [newSteps[index], newSteps[newIndex]] = [newSteps[newIndex], newSteps[index]];
    setCurrentSteps(newSteps);
  }

  async function saveWorkflow() {
    if (!workflowName || currentSteps.length === 0) return;

    setSaving(true);
    try {
      const res = await fetch('/api/admin/agents/workflows?userId=demo-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: workflowName,
          description: workflowDescription,
          isTemplate,
          steps: currentSteps,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setWorkflowName('');
        setWorkflowDescription('');
        setCurrentSteps([]);
        setIsTemplate(false);
        fetchData();
      }
    } catch (error) {
      console.error('Failed to save workflow:', error);
    } finally {
      setSaving(false);
    }
  }

  async function runWorkflow(workflowId: string) {
    setRunning(workflowId);
    setRunResult(null);

    try {
      const res = await fetch(`/api/admin/agents/workflows/${workflowId}/run?userId=demo-admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: { topic: 'Electrical Safety Fundamentals' },
        }),
      });

      const data = await res.json();
      setRunResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setRunResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setRunning(null);
    }
  }

  function loadExamplePipeline() {
    const mappedSteps = examplePipeline.map(step => {
      const agent = agents.find(a => a.name === step.name);
      return {
        agentId: agent?.id || '',
        name: step.name,
      };
    }).filter(step => step.agentId);

    setCurrentSteps(mappedSteps);
    setWorkflowName('Create Complete Module');
    setWorkflowDescription('Full pipeline to generate a complete training module with all materials');
    setIsTemplate(true);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-green-500 animate-pulse">
          LOADING WORKFLOW SYSTEMS...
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
              WORKFLOW BUILDER
            </h1>
            <p className="text-green-600 text-sm mt-1">
              Chain agents together to create automated pipelines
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

      <div className="grid grid-cols-2 gap-6">
        {/* Workflow Builder Panel */}
        <div className="border border-green-900 rounded-lg p-6 bg-black/30">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-green-400">
              BUILD WORKFLOW
            </h2>
            <button
              onClick={loadExamplePipeline}
              className="text-xs text-green-600 hover:text-green-400"
            >
              LOAD EXAMPLE
            </button>
          </div>

          {/* Workflow Name/Description */}
          <div className="space-y-3 mb-4">
            <input
              type="text"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              placeholder="Workflow Name"
              className="w-full bg-black border border-green-900 rounded px-3 py-2 text-sm text-green-400 focus:border-green-500 focus:outline-none"
            />
            <textarea
              value={workflowDescription}
              onChange={(e) => setWorkflowDescription(e.target.value)}
              placeholder="Description"
              className="w-full bg-black border border-green-900 rounded px-3 py-2 text-sm text-green-400 h-20 resize-none focus:border-green-500 focus:outline-none"
            />
            <label className="flex items-center gap-2 text-sm text-green-600">
              <input
                type="checkbox"
                checked={isTemplate}
                onChange={(e) => setIsTemplate(e.target.checked)}
                className="accent-green-500"
              />
              Save as template
            </label>
          </div>

          {/* Steps */}
          <div className="space-y-2 mb-4 max-h-80 overflow-y-auto">
            {currentSteps.map((step, index) => (
              <div
                key={index}
                className="flex items-center gap-2 border border-green-900 rounded p-2"
              >
                <span className="text-xs text-green-700 w-6">{index + 1}.</span>
                <select
                  value={step.agentId}
                  onChange={(e) => updateStep(index, e.target.value)}
                  className="flex-1 bg-black border border-green-800 rounded px-2 py-1 text-xs text-green-400"
                >
                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => moveStep(index, 'up')}
                  disabled={index === 0}
                  className="text-green-600 hover:text-green-400 disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  onClick={() => moveStep(index, 'down')}
                  disabled={index === currentSteps.length - 1}
                  className="text-green-600 hover:text-green-400 disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  onClick={() => removeStep(index)}
                  className="text-red-600 hover:text-red-400"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={addStep}
              disabled={agents.length === 0}
              className="flex-1 py-2 border border-green-700 rounded text-sm hover:bg-green-900/30 transition-colors"
            >
              + ADD STEP
            </button>
            <button
              onClick={saveWorkflow}
              disabled={saving || !workflowName || currentSteps.length === 0}
              className={`
                flex-1 py-2 rounded font-bold text-sm transition-all
                ${saving || !workflowName || currentSteps.length === 0
                  ? 'bg-green-900/50 text-green-600 cursor-not-allowed'
                  : 'bg-green-700 text-black hover:bg-green-600'
                }
              `}
            >
              {saving ? 'SAVING...' : 'SAVE WORKFLOW'}
            </button>
          </div>
        </div>

        {/* Saved Workflows Panel */}
        <div className="border border-green-900 rounded-lg p-6 bg-black/30">
          <h2 className="text-lg font-bold text-green-400 mb-4">
            SAVED WORKFLOWS
          </h2>

          {workflows.length === 0 ? (
            <div className="text-center text-green-600 py-8">
              No workflows saved yet
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {workflows.map((workflow) => (
                <div
                  key={workflow.id}
                  className="border border-green-900 rounded p-3 hover:border-green-700 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-green-400">
                      {workflow.name}
                      {workflow.isTemplate && (
                        <span className="ml-2 text-xs text-yellow-400">[TEMPLATE]</span>
                      )}
                    </span>
                    <span className="text-xs text-green-700">
                      {workflow._count.runs} runs
                    </span>
                  </div>

                  {workflow.description && (
                    <p className="text-xs text-green-600 mb-2 line-clamp-2">
                      {workflow.description}
                    </p>
                  )}

                  <div className="flex items-center gap-1 mb-3 flex-wrap">
                    {workflow.steps.map((step, i) => (
                      <span key={i} className="text-xs">
                        <span className="text-green-500">{step.agent.name}</span>
                        {i < workflow.steps.length - 1 && (
                          <span className="text-green-700 mx-1">→</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => runWorkflow(workflow.id)}
                    disabled={running === workflow.id}
                    className={`
                      w-full py-1.5 rounded text-xs font-bold transition-all
                      ${running === workflow.id
                        ? 'bg-yellow-900/50 text-yellow-400 animate-pulse'
                        : 'bg-green-900/50 text-green-400 hover:bg-green-900'
                      }
                    `}
                  >
                    {running === workflow.id ? 'EXECUTING...' : 'RUN WORKFLOW'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Run Result */}
      {runResult && (
        <div className="border border-green-700 rounded-lg p-6 bg-green-900/10">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-green-400">
              EXECUTION RESULT
            </h3>
            <button
              onClick={() => setRunResult(null)}
              className="text-green-600 hover:text-green-400"
            >
              ✕
            </button>
          </div>
          <pre className="bg-black border border-green-900 rounded p-4 text-xs text-green-400 font-mono overflow-auto max-h-96">
            {runResult}
          </pre>
        </div>
      )}
    </div>
  );
}
