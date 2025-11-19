// Agent Orchestra System Types

import {
  AgentJob,
  AgentType,
  AgentWorkflow,
  WorkflowStep,
  WorkflowExecution,
  AgentMessage,
  AgentArtifact,
  ContentVersion,
  AgentMetric,
  AgentCostRecord,
  OrchestrationPattern,
  ResourceAllocation,
  ScheduledTask,
  AgentJobStatus,
  AgentPriority,
  ApprovalStatus,
} from '@prisma/client'

// Re-export Prisma types
export {
  AgentJob,
  AgentType,
  AgentWorkflow,
  WorkflowStep,
  WorkflowExecution,
  AgentMessage,
  AgentArtifact,
  ContentVersion,
  AgentMetric,
  AgentCostRecord,
  OrchestrationPattern,
  ResourceAllocation,
  ScheduledTask,
  AgentJobStatus,
  AgentPriority,
  ApprovalStatus,
}

// Extended types with relations
export type AgentTypeWithJobs = AgentType & {
  jobs: AgentJob[]
  metrics: AgentMetric[]
}

export type AgentJobWithRelations = AgentJob & {
  agentType: AgentType
  workflow?: AgentWorkflow | null
  messages: AgentMessage[]
  artifacts: AgentArtifact[]
  costRecords: AgentCostRecord[]
  childJobs?: AgentJob[]
}

export type AgentWorkflowWithSteps = AgentWorkflow & {
  steps: (WorkflowStep & { agentType: AgentType })[]
  executions: WorkflowExecution[]
}

export type ContentVersionWithArtifact = ContentVersion & {
  artifact?: AgentArtifact | null
  previous?: ContentVersion | null
}

// Job creation input
export interface CreateJobInput {
  agentTypeId: string
  workflowId?: string
  priority?: AgentPriority
  input: Record<string, unknown>
  scheduledFor?: Date
  parentJobId?: string
  metadata?: Record<string, unknown>
}

// Workflow creation input
export interface CreateWorkflowInput {
  name: string
  description?: string
  schedule?: string
  trigger?: WorkflowTrigger
  config?: Record<string, unknown>
  steps: CreateWorkflowStepInput[]
}

export interface CreateWorkflowStepInput {
  agentTypeId: string
  name: string
  orderIndex: number
  config?: Record<string, unknown>
  conditions?: StepCondition[]
  timeout?: number
  retryPolicy?: RetryPolicy
}

// Workflow trigger types
export interface WorkflowTrigger {
  type: 'event' | 'schedule' | 'manual' | 'webhook'
  event?: string
  conditions?: Record<string, unknown>
}

// Step conditions
export interface StepCondition {
  type: 'previous_success' | 'output_match' | 'custom'
  field?: string
  operator?: 'equals' | 'contains' | 'greater_than' | 'less_than'
  value?: unknown
  expression?: string
}

// Retry policy
export interface RetryPolicy {
  maxRetries: number
  backoffType: 'fixed' | 'exponential'
  initialDelay: number // seconds
  maxDelay?: number // seconds
}

// Agent message types
export interface AgentMessagePayload {
  action: string
  data: Record<string, unknown>
  context?: Record<string, unknown>
}

// Communication bus message
export interface BusMessage {
  id: string
  type: 'request' | 'response' | 'event' | 'error' | 'broadcast'
  from: string
  to?: string
  correlationId?: string
  payload: AgentMessagePayload
  timestamp: Date
}

// Artifact types
export interface ArtifactContent {
  type: 'text' | 'json' | 'html' | 'markdown' | 'binary'
  data: string | Record<string, unknown>
  encoding?: string
}

// Version diff
export interface VersionDiff {
  type: 'added' | 'removed' | 'modified'
  path: string
  oldValue?: unknown
  newValue?: unknown
}

// Dashboard statistics
export interface AgentDashboardStats {
  totalJobs: number
  activeJobs: number
  queuedJobs: number
  completedToday: number
  failedToday: number
  successRate: number
  avgDuration: number
  totalCostToday: number
  agentStats: AgentTypeStats[]
  recentJobs: AgentJobWithRelations[]
  queueDepth: QueueDepthStat[]
}

export interface AgentTypeStats {
  agentType: AgentType
  jobCount: number
  successRate: number
  avgDuration: number
  totalCost: number
}

export interface QueueDepthStat {
  priority: AgentPriority
  count: number
  oldestJob?: Date
}

// Real-time updates
export interface JobStatusUpdate {
  jobId: string
  status: AgentJobStatus
  progress: number
  message?: string
  timestamp: Date
}

// Scheduler types
export interface SchedulerConfig {
  maxConcurrentJobs: number
  defaultTimeout: number
  rateLimits: RateLimitConfig[]
  priorities: PriorityConfig[]
}

export interface RateLimitConfig {
  type: string
  limit: number
  windowSeconds: number
}

export interface PriorityConfig {
  priority: AgentPriority
  weight: number
  maxConcurrent: number
}

// Orchestration learning
export interface PatternMatch {
  patternId: string
  confidence: number
  recommendation: string
  expectedImprovement: number
}

export interface LearningInput {
  jobId: string
  outcome: 'success' | 'failure'
  metrics: {
    duration: number
    cost: number
    quality?: number
  }
  context: Record<string, unknown>
}

// Cost tracking
export interface CostSummary {
  period: 'hour' | 'day' | 'week' | 'month'
  totalCost: number
  byProvider: Record<string, number>
  byModel: Record<string, number>
  byAgent: Record<string, number>
  breakdown: CostBreakdown[]
}

export interface CostBreakdown {
  date: Date
  cost: number
  tokenCount: number
  jobCount: number
}

// Git integration
export interface GitConfig {
  repoPath: string
  branch: string
  remote?: string
  autoCommit: boolean
  commitPrefix?: string
}

export interface GitCommitInfo {
  hash: string
  message: string
  author: string
  date: Date
  files: string[]
}

// Approval workflow
export interface ApprovalRequest {
  versionId: string
  requestedBy: string
  reviewers: string[]
  deadline?: Date
  notes?: string
}

export interface ApprovalDecision {
  versionId: string
  decision: ApprovalStatus
  reviewerId: string
  comments?: string
  timestamp: Date
}

// API Response types
export interface AgentApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  metadata?: {
    timestamp: Date
    requestId?: string
  }
}

// Event types for real-time updates
export type AgentEventType =
  | 'job:created'
  | 'job:started'
  | 'job:progress'
  | 'job:completed'
  | 'job:failed'
  | 'workflow:started'
  | 'workflow:step_completed'
  | 'workflow:completed'
  | 'message:sent'
  | 'artifact:created'
  | 'version:created'
  | 'version:approved'
  | 'version:deployed'

export interface AgentEvent {
  type: AgentEventType
  payload: Record<string, unknown>
  timestamp: Date
}

// Mission Control display types
export interface MissionControlData {
  systemStatus: 'nominal' | 'warning' | 'critical'
  activeProcesses: ProcessDisplay[]
  trajectoryData: TrajectoryPoint[]
  countdowns: CountdownTimer[]
  alerts: SystemAlert[]
  metrics: MissionMetrics
}

export interface ProcessDisplay {
  id: string
  name: string
  status: AgentJobStatus
  progress: number
  startTime: Date
  estimatedCompletion?: Date
  resourceUsage: {
    cpu: number
    memory: number
    tokens: number
  }
}

export interface TrajectoryPoint {
  stage: string
  status: 'completed' | 'active' | 'pending' | 'failed'
  timestamp?: Date
  data?: Record<string, unknown>
}

export interface CountdownTimer {
  id: string
  name: string
  targetTime: Date
  type: 'scheduled' | 'deadline' | 'timeout'
  priority: AgentPriority
}

export interface SystemAlert {
  id: string
  severity: 'info' | 'warning' | 'error' | 'critical'
  message: string
  timestamp: Date
  acknowledged: boolean
}

export interface MissionMetrics {
  uptime: number
  jobsProcessed: number
  successRate: number
  avgResponseTime: number
  queueDepth: number
  resourceUtilization: number
  costEfficiency: number
}
