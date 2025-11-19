// Central Agent Scheduler Service
// Handles job scheduling, priority queues, rate limiting, and resource allocation

import { prisma } from '@/lib/prisma'
import {
  AgentJob,
  AgentJobStatus,
  AgentPriority,
  CreateJobInput,
  SchedulerConfig,
  RateLimitConfig,
  QueueDepthStat,
  JobStatusUpdate,
} from '@/types/agents'

// Default scheduler configuration
const DEFAULT_CONFIG: SchedulerConfig = {
  maxConcurrentJobs: 10,
  defaultTimeout: 300, // 5 minutes
  rateLimits: [
    { type: 'api_calls', limit: 100, windowSeconds: 60 },
    { type: 'tokens', limit: 100000, windowSeconds: 3600 },
    { type: 'concurrent_jobs', limit: 10, windowSeconds: 1 },
  ],
  priorities: [
    { priority: 'CRITICAL', weight: 4, maxConcurrent: 5 },
    { priority: 'HIGH', weight: 3, maxConcurrent: 4 },
    { priority: 'NORMAL', weight: 2, maxConcurrent: 3 },
    { priority: 'LOW', weight: 1, maxConcurrent: 2 },
  ],
}

export class AgentScheduler {
  private config: SchedulerConfig
  private isRunning: boolean = false
  private processingInterval: NodeJS.Timeout | null = null

  constructor(config?: Partial<SchedulerConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config }
  }

  // Start the scheduler
  async start(): Promise<void> {
    if (this.isRunning) {
      console.log('Scheduler is already running')
      return
    }

    this.isRunning = true
    console.log('Agent Scheduler started')

    // Process queue every second
    this.processingInterval = setInterval(() => {
      this.processQueue()
    }, 1000)

    // Check scheduled tasks every minute
    setInterval(() => {
      this.checkScheduledTasks()
    }, 60000)
  }

  // Stop the scheduler
  stop(): void {
    this.isRunning = false
    if (this.processingInterval) {
      clearInterval(this.processingInterval)
      this.processingInterval = null
    }
    console.log('Agent Scheduler stopped')
  }

  // Create a new job
  async createJob(input: CreateJobInput): Promise<AgentJob> {
    // Validate agent type exists
    const agentType = await prisma.agentType.findUnique({
      where: { id: input.agentTypeId },
    })

    if (!agentType) {
      throw new Error(`Agent type not found: ${input.agentTypeId}`)
    }

    if (!agentType.isActive) {
      throw new Error(`Agent type is not active: ${agentType.name}`)
    }

    // Create the job
    const job = await prisma.agentJob.create({
      data: {
        agentTypeId: input.agentTypeId,
        workflowId: input.workflowId,
        priority: input.priority || 'NORMAL',
        input: input.input,
        scheduledFor: input.scheduledFor,
        parentJobId: input.parentJobId,
        metadata: input.metadata,
        status: input.scheduledFor && input.scheduledFor > new Date() ? 'PENDING' : 'QUEUED',
      },
    })

    console.log(`Job created: ${job.id} (${agentType.name})`)
    return job
  }

  // Queue a job for immediate processing
  async queueJob(jobId: string): Promise<AgentJob> {
    const job = await prisma.agentJob.update({
      where: { id: jobId },
      data: { status: 'QUEUED' },
    })

    console.log(`Job queued: ${job.id}`)
    return job
  }

  // Cancel a job
  async cancelJob(jobId: string): Promise<AgentJob> {
    const job = await prisma.agentJob.findUnique({
      where: { id: jobId },
    })

    if (!job) {
      throw new Error(`Job not found: ${jobId}`)
    }

    if (['COMPLETED', 'FAILED', 'CANCELLED'].includes(job.status)) {
      throw new Error(`Cannot cancel job with status: ${job.status}`)
    }

    const updatedJob = await prisma.agentJob.update({
      where: { id: jobId },
      data: { status: 'CANCELLED' },
    })

    console.log(`Job cancelled: ${job.id}`)
    return updatedJob
  }

  // Process the job queue
  private async processQueue(): Promise<void> {
    if (!this.isRunning) return

    try {
      // Check rate limits
      const canProcess = await this.checkRateLimits()
      if (!canProcess) return

      // Get current running jobs count
      const runningJobs = await prisma.agentJob.count({
        where: { status: 'RUNNING' },
      })

      if (runningJobs >= this.config.maxConcurrentJobs) return

      // Get next job from queue based on priority
      const nextJob = await this.getNextJob()
      if (!nextJob) return

      // Start processing the job
      await this.startJob(nextJob.id)
    } catch (error) {
      console.error('Error processing queue:', error)
    }
  }

  // Get the next job to process based on priority
  private async getNextJob(): Promise<AgentJob | null> {
    // Priority-weighted job selection
    const priorities: AgentPriority[] = ['CRITICAL', 'HIGH', 'NORMAL', 'LOW']

    for (const priority of priorities) {
      const priorityConfig = this.config.priorities.find(p => p.priority === priority)
      if (!priorityConfig) continue

      // Check current running jobs for this priority
      const runningCount = await prisma.agentJob.count({
        where: { status: 'RUNNING', priority },
      })

      if (runningCount >= priorityConfig.maxConcurrent) continue

      // Get next queued job for this priority
      const job = await prisma.agentJob.findFirst({
        where: {
          status: 'QUEUED',
          priority,
          OR: [
            { scheduledFor: null },
            { scheduledFor: { lte: new Date() } },
          ],
        },
        orderBy: { createdAt: 'asc' },
      })

      if (job) return job
    }

    return null
  }

  // Start a job
  private async startJob(jobId: string): Promise<void> {
    await prisma.agentJob.update({
      where: { id: jobId },
      data: {
        status: 'RUNNING',
        startedAt: new Date(),
      },
    })

    console.log(`Job started: ${jobId}`)
    // Actual job execution would be triggered here via the executor
  }

  // Check rate limits
  private async checkRateLimits(): Promise<boolean> {
    for (const limit of this.config.rateLimits) {
      const allocation = await prisma.resourceAllocation.findFirst({
        where: { resourceType: limit.type },
      })

      if (!allocation) continue

      // Check if window has expired
      const windowEnd = new Date(allocation.windowStart.getTime() + allocation.windowDuration * 1000)

      if (new Date() > windowEnd) {
        // Reset the window
        await prisma.resourceAllocation.update({
          where: { id: allocation.id },
          data: {
            windowStart: new Date(),
            currentUsage: 0,
          },
        })
        continue
      }

      if (allocation.currentUsage >= allocation.limit) {
        console.log(`Rate limit reached for ${limit.type}`)
        return false
      }
    }

    return true
  }

  // Update resource usage
  async updateResourceUsage(resourceType: string, amount: number, priority: AgentPriority = 'NORMAL'): Promise<void> {
    await prisma.resourceAllocation.upsert({
      where: {
        resourceType_priority: {
          resourceType,
          priority,
        },
      },
      update: {
        currentUsage: { increment: amount },
      },
      create: {
        resourceType,
        priority,
        limit: this.config.rateLimits.find(r => r.type === resourceType)?.limit || 1000,
        currentUsage: amount,
        windowDuration: this.config.rateLimits.find(r => r.type === resourceType)?.windowSeconds || 3600,
      },
    })
  }

  // Check scheduled tasks
  private async checkScheduledTasks(): Promise<void> {
    const now = new Date()

    // Find tasks that need to run
    const dueTasks = await prisma.scheduledTask.findMany({
      where: {
        isActive: true,
        nextRun: { lte: now },
      },
    })

    for (const task of dueTasks) {
      try {
        console.log(`Running scheduled task: ${task.name}`)

        // Create job for the task
        if (task.workflowId) {
          // Start workflow
          await this.startWorkflow(task.workflowId)
        } else if (task.agentTypeId) {
          // Create single agent job
          await this.createJob({
            agentTypeId: task.agentTypeId,
            input: task.config as Record<string, unknown> || {},
          })
        }

        // Update task with next run time
        const nextRun = this.calculateNextRun(task.cronExpr)
        await prisma.scheduledTask.update({
          where: { id: task.id },
          data: {
            lastRun: now,
            nextRun,
            runCount: { increment: 1 },
          },
        })
      } catch (error) {
        console.error(`Error running scheduled task ${task.name}:`, error)
        await prisma.scheduledTask.update({
          where: { id: task.id },
          data: { failCount: { increment: 1 } },
        })
      }
    }
  }

  // Start a workflow
  async startWorkflow(workflowId: string): Promise<string> {
    const workflow = await prisma.agentWorkflow.findUnique({
      where: { id: workflowId },
      include: { steps: { orderBy: { orderIndex: 'asc' } } },
    })

    if (!workflow) {
      throw new Error(`Workflow not found: ${workflowId}`)
    }

    // Create workflow execution
    const execution = await prisma.workflowExecution.create({
      data: {
        workflowId,
        status: 'RUNNING',
        startedAt: new Date(),
        context: {},
      },
    })

    // Create job for first step
    if (workflow.steps.length > 0) {
      const firstStep = workflow.steps[0]
      await this.createJob({
        agentTypeId: firstStep.agentTypeId,
        workflowId,
        input: firstStep.config as Record<string, unknown> || {},
        metadata: {
          executionId: execution.id,
          stepIndex: 0,
          stepId: firstStep.id,
        },
      })
    }

    return execution.id
  }

  // Calculate next run time from cron expression
  private calculateNextRun(cronExpr: string): Date {
    // Simple cron parser - in production use a proper cron library
    // Format: minute hour day month weekday
    const parts = cronExpr.split(' ')
    const now = new Date()
    const next = new Date(now)

    // For simplicity, just add appropriate interval based on pattern
    if (cronExpr === '* * * * *') {
      next.setMinutes(next.getMinutes() + 1)
    } else if (cronExpr.startsWith('*/')) {
      const interval = parseInt(parts[0].slice(2))
      next.setMinutes(next.getMinutes() + interval)
    } else if (cronExpr === '0 * * * *') {
      next.setHours(next.getHours() + 1, 0, 0, 0)
    } else if (cronExpr === '0 0 * * *') {
      next.setDate(next.getDate() + 1)
      next.setHours(0, 0, 0, 0)
    } else {
      // Default: run in 1 hour
      next.setHours(next.getHours() + 1)
    }

    return next
  }

  // Get queue statistics
  async getQueueStats(): Promise<QueueDepthStat[]> {
    const priorities: AgentPriority[] = ['CRITICAL', 'HIGH', 'NORMAL', 'LOW']
    const stats: QueueDepthStat[] = []

    for (const priority of priorities) {
      const count = await prisma.agentJob.count({
        where: { status: 'QUEUED', priority },
      })

      const oldest = await prisma.agentJob.findFirst({
        where: { status: 'QUEUED', priority },
        orderBy: { createdAt: 'asc' },
        select: { createdAt: true },
      })

      stats.push({
        priority,
        count,
        oldestJob: oldest?.createdAt,
      })
    }

    return stats
  }

  // Update job status
  async updateJobStatus(
    jobId: string,
    status: AgentJobStatus,
    progress?: number,
    output?: Record<string, unknown>,
    error?: string
  ): Promise<JobStatusUpdate> {
    const updateData: Record<string, unknown> = { status }

    if (progress !== undefined) updateData.progress = progress
    if (output) updateData.output = output
    if (error) updateData.error = error
    if (status === 'COMPLETED' || status === 'FAILED') {
      updateData.completedAt = new Date()
    }

    await prisma.agentJob.update({
      where: { id: jobId },
      data: updateData,
    })

    return {
      jobId,
      status,
      progress: progress || 0,
      message: error,
      timestamp: new Date(),
    }
  }

  // Retry a failed job
  async retryJob(jobId: string): Promise<AgentJob> {
    const job = await prisma.agentJob.findUnique({
      where: { id: jobId },
    })

    if (!job) {
      throw new Error(`Job not found: ${jobId}`)
    }

    if (job.status !== 'FAILED') {
      throw new Error(`Can only retry failed jobs, current status: ${job.status}`)
    }

    if (job.retryCount >= job.maxRetries) {
      throw new Error(`Max retries exceeded for job: ${jobId}`)
    }

    const updatedJob = await prisma.agentJob.update({
      where: { id: jobId },
      data: {
        status: 'QUEUED',
        retryCount: { increment: 1 },
        error: null,
        progress: 0,
      },
    })

    console.log(`Job retry queued: ${jobId} (attempt ${updatedJob.retryCount + 1}/${job.maxRetries})`)
    return updatedJob
  }
}

// Singleton instance
let schedulerInstance: AgentScheduler | null = null

export function getScheduler(config?: Partial<SchedulerConfig>): AgentScheduler {
  if (!schedulerInstance) {
    schedulerInstance = new AgentScheduler(config)
  }
  return schedulerInstance
}

export default AgentScheduler
