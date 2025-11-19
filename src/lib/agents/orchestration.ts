// Intelligent Orchestration Engine
// Learns optimal patterns, parameters, and automatically adjusts workflows

import { prisma } from '@/lib/prisma'
import {
  OrchestrationPattern,
  PatternMatch,
  LearningInput,
  AgentMetric,
  AgentJobStatus,
} from '@/types/agents'

interface PatternConditions {
  topic?: string
  contentType?: string
  agentCombination?: string[]
  timeOfDay?: string
  dayOfWeek?: number
}

interface PatternConfiguration {
  agents?: string[]
  parameters?: Record<string, unknown>
  sequence?: string[]
  concurrency?: number
}

interface PatternPerformance {
  successRate: number
  avgDuration: number
  avgCost: number
  qualityScore: number
  sampleSize: number
}

export class IntelligentOrchestration {
  private minConfidenceThreshold: number = 0.7
  private minSampleSize: number = 10
  private learningRate: number = 0.1

  constructor(config?: {
    minConfidenceThreshold?: number
    minSampleSize?: number
    learningRate?: number
  }) {
    if (config?.minConfidenceThreshold) this.minConfidenceThreshold = config.minConfidenceThreshold
    if (config?.minSampleSize) this.minSampleSize = config.minSampleSize
    if (config?.learningRate) this.learningRate = config.learningRate
  }

  // Find optimal pattern for a given context
  async findOptimalPattern(context: Record<string, unknown>): Promise<PatternMatch | null> {
    // Get all active patterns
    const patterns = await prisma.orchestrationPattern.findMany({
      where: { isActive: true },
      orderBy: { confidence: 'desc' },
    })

    let bestMatch: PatternMatch | null = null
    let highestScore = 0

    for (const pattern of patterns) {
      const score = this.calculateMatchScore(pattern, context)

      if (score > highestScore && pattern.confidence >= this.minConfidenceThreshold) {
        highestScore = score
        const performance = pattern.performance as PatternPerformance

        bestMatch = {
          patternId: pattern.id,
          confidence: pattern.confidence * score,
          recommendation: this.generateRecommendation(pattern),
          expectedImprovement: this.calculateExpectedImprovement(performance),
        }
      }
    }

    return bestMatch
  }

  // Calculate how well a pattern matches the context
  private calculateMatchScore(pattern: OrchestrationPattern, context: Record<string, unknown>): number {
    const conditions = pattern.conditions as PatternConditions
    let score = 0
    let totalWeight = 0

    // Topic match
    if (conditions.topic && context.topic) {
      totalWeight += 3
      if (conditions.topic === context.topic) score += 3
      else if (this.isRelatedTopic(conditions.topic, context.topic as string)) score += 1
    }

    // Content type match
    if (conditions.contentType && context.contentType) {
      totalWeight += 2
      if (conditions.contentType === context.contentType) score += 2
    }

    // Time-based match
    if (conditions.timeOfDay) {
      totalWeight += 1
      const currentHour = new Date().getHours()
      const timeMatch = this.matchTimeOfDay(currentHour, conditions.timeOfDay)
      if (timeMatch) score += 1
    }

    // Day of week match
    if (conditions.dayOfWeek !== undefined) {
      totalWeight += 1
      const currentDay = new Date().getDay()
      if (conditions.dayOfWeek === currentDay) score += 1
    }

    return totalWeight > 0 ? score / totalWeight : 0
  }

  // Check if topics are related
  private isRelatedTopic(topic1: string, topic2: string): boolean {
    const topicGroups: Record<string, string[]> = {
      programming: ['javascript', 'python', 'java', 'typescript', 'coding'],
      data: ['analytics', 'statistics', 'machine-learning', 'data-science'],
      design: ['ui', 'ux', 'graphics', 'visual'],
      business: ['management', 'leadership', 'strategy', 'marketing'],
    }

    for (const group of Object.values(topicGroups)) {
      if (group.includes(topic1.toLowerCase()) && group.includes(topic2.toLowerCase())) {
        return true
      }
    }

    return false
  }

  // Match time of day
  private matchTimeOfDay(hour: number, timeOfDay: string): boolean {
    switch (timeOfDay) {
      case 'morning': return hour >= 6 && hour < 12
      case 'afternoon': return hour >= 12 && hour < 17
      case 'evening': return hour >= 17 && hour < 21
      case 'night': return hour >= 21 || hour < 6
      default: return false
    }
  }

  // Generate recommendation text
  private generateRecommendation(pattern: OrchestrationPattern): string {
    const config = pattern.configuration as PatternConfiguration
    const perf = pattern.performance as PatternPerformance

    let recommendation = `Use pattern "${pattern.name}"`

    if (config.agents?.length) {
      recommendation += ` with agents: ${config.agents.join(', ')}`
    }

    recommendation += `. Expected success rate: ${(perf.successRate * 100).toFixed(1)}%`
    recommendation += `, avg duration: ${perf.avgDuration.toFixed(0)}s`

    return recommendation
  }

  // Calculate expected improvement
  private calculateExpectedImprovement(performance: PatternPerformance): number {
    // Compare to baseline (50% success, 120s duration, quality 0.5)
    const baselineSuccess = 0.5
    const baselineDuration = 120
    const baselineQuality = 0.5

    const successImprovement = (performance.successRate - baselineSuccess) / baselineSuccess
    const durationImprovement = (baselineDuration - performance.avgDuration) / baselineDuration
    const qualityImprovement = (performance.qualityScore - baselineQuality) / baselineQuality

    return (successImprovement + durationImprovement + qualityImprovement) / 3
  }

  // Learn from job outcome
  async learn(input: LearningInput): Promise<void> {
    const job = await prisma.agentJob.findUnique({
      where: { id: input.jobId },
      include: { agentType: true },
    })

    if (!job) return

    // Update agent metrics
    await this.updateAgentMetrics(job.agentTypeId, input)

    // Find or create pattern
    const pattern = await this.findOrCreatePattern(job, input)

    // Update pattern performance
    await this.updatePatternPerformance(pattern.id, input)
  }

  // Update agent metrics
  private async updateAgentMetrics(agentTypeId: string, input: LearningInput): Promise<void> {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const existingMetric = await prisma.agentMetric.findUnique({
      where: {
        agentTypeId_date: {
          agentTypeId,
          date: today,
        },
      },
    })

    if (existingMetric) {
      // Update existing metric
      const newTotal = existingMetric.totalJobs + 1
      const newSuccess = existingMetric.successCount + (input.outcome === 'success' ? 1 : 0)
      const newFailure = existingMetric.failureCount + (input.outcome === 'failure' ? 1 : 0)
      const newAvgDuration = (existingMetric.avgDuration * existingMetric.totalJobs + input.metrics.duration) / newTotal
      const newTotalCost = existingMetric.totalCost + input.metrics.cost
      const newAvgCost = newTotalCost / newTotal

      await prisma.agentMetric.update({
        where: { id: existingMetric.id },
        data: {
          totalJobs: newTotal,
          successCount: newSuccess,
          failureCount: newFailure,
          avgDuration: newAvgDuration,
          totalCost: newTotalCost,
          avgCost: newAvgCost,
        },
      })
    } else {
      // Create new metric
      await prisma.agentMetric.create({
        data: {
          agentTypeId,
          date: today,
          totalJobs: 1,
          successCount: input.outcome === 'success' ? 1 : 0,
          failureCount: input.outcome === 'failure' ? 1 : 0,
          avgDuration: input.metrics.duration,
          totalCost: input.metrics.cost,
          avgCost: input.metrics.cost,
        },
      })
    }
  }

  // Find or create pattern
  private async findOrCreatePattern(
    job: { agentTypeId: string; input: unknown },
    input: LearningInput
  ): Promise<OrchestrationPattern> {
    const context = input.context
    const patternName = this.generatePatternName(context)

    let pattern = await prisma.orchestrationPattern.findUnique({
      where: { name: patternName },
    })

    if (!pattern) {
      pattern = await prisma.orchestrationPattern.create({
        data: {
          name: patternName,
          description: `Auto-generated pattern for ${patternName}`,
          patternType: 'combination',
          conditions: {
            topic: context.topic,
            contentType: context.contentType,
          },
          configuration: {
            agents: [job.agentTypeId],
            parameters: job.input,
          },
          performance: {
            successRate: 0,
            avgDuration: 0,
            avgCost: 0,
            qualityScore: 0,
            sampleSize: 0,
          },
          confidence: 0,
        },
      })
    }

    return pattern
  }

  // Generate pattern name from context
  private generatePatternName(context: Record<string, unknown>): string {
    const parts: string[] = []

    if (context.topic) parts.push(context.topic as string)
    if (context.contentType) parts.push(context.contentType as string)
    if (context.agentType) parts.push(context.agentType as string)

    return parts.length > 0 ? parts.join('-').toLowerCase().replace(/\s+/g, '-') : 'default-pattern'
  }

  // Update pattern performance
  private async updatePatternPerformance(patternId: string, input: LearningInput): Promise<void> {
    const pattern = await prisma.orchestrationPattern.findUnique({
      where: { id: patternId },
    })

    if (!pattern) return

    const perf = pattern.performance as PatternPerformance
    const newSampleSize = perf.sampleSize + 1

    // Exponential moving average for smoother updates
    const alpha = this.learningRate

    const newSuccessRate = perf.successRate * (1 - alpha) + (input.outcome === 'success' ? 1 : 0) * alpha
    const newAvgDuration = perf.avgDuration * (1 - alpha) + input.metrics.duration * alpha
    const newAvgCost = perf.avgCost * (1 - alpha) + input.metrics.cost * alpha
    const newQualityScore = input.metrics.quality !== undefined
      ? perf.qualityScore * (1 - alpha) + input.metrics.quality * alpha
      : perf.qualityScore

    // Calculate confidence based on sample size and consistency
    const confidence = Math.min(1, newSampleSize / this.minSampleSize) * newSuccessRate

    await prisma.orchestrationPattern.update({
      where: { id: patternId },
      data: {
        performance: {
          successRate: newSuccessRate,
          avgDuration: newAvgDuration,
          avgCost: newAvgCost,
          qualityScore: newQualityScore,
          sampleSize: newSampleSize,
        },
        confidence,
        usageCount: { increment: 1 },
        lastUsed: new Date(),
      },
    })
  }

  // Get best parameters for a topic
  async getBestParameters(topic: string, agentTypeId: string): Promise<Record<string, unknown> | null> {
    const patterns = await prisma.orchestrationPattern.findMany({
      where: {
        isActive: true,
        confidence: { gte: this.minConfidenceThreshold },
      },
      orderBy: { confidence: 'desc' },
    })

    for (const pattern of patterns) {
      const conditions = pattern.conditions as PatternConditions
      const config = pattern.configuration as PatternConfiguration

      if (conditions.topic === topic && config.agents?.includes(agentTypeId)) {
        return config.parameters || {}
      }
    }

    return null
  }

  // Get student preference patterns
  async getStudentPreferences(userId: string): Promise<OrchestrationPattern[]> {
    // Get user's learning history
    const progress = await prisma.userProgress.findMany({
      where: { userId },
      include: { module: { include: { course: true } } },
      orderBy: { lastAccessed: 'desc' },
      take: 50,
    })

    // Extract preferences from history
    const categories = new Map<string, number>()
    const totalTime = new Map<string, number>()

    for (const p of progress) {
      const category = p.module.course.category
      categories.set(category, (categories.get(category) || 0) + 1)
      totalTime.set(category, (totalTime.get(category) || 0) + p.timeSpent)
    }

    // Find patterns matching top categories
    const topCategories = [...categories.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([cat]) => cat)

    return prisma.orchestrationPattern.findMany({
      where: {
        isActive: true,
        conditions: {
          path: ['topic'],
          string_contains: topCategories[0] || '',
        },
      },
      orderBy: { confidence: 'desc' },
      take: 5,
    })
  }

  // Get content effectiveness metrics
  async getContentEffectiveness(contentType: string, contentId: string): Promise<{
    completionRate: number
    avgTimeSpent: number
    assessmentPassRate: number
    engagementScore: number
  }> {
    // This would analyze actual user interactions with the content
    // For now, return mock metrics
    const versions = await prisma.contentVersion.findMany({
      where: { contentType, contentId },
      orderBy: { version: 'desc' },
      take: 1,
    })

    // In production, calculate from actual user progress data
    return {
      completionRate: 0.75,
      avgTimeSpent: 1200, // 20 minutes
      assessmentPassRate: 0.82,
      engagementScore: 0.68,
    }
  }

  // Automatically adjust workflow based on patterns
  async optimizeWorkflow(workflowId: string): Promise<{
    suggestions: string[]
    confidence: number
  }> {
    const workflow = await prisma.agentWorkflow.findUnique({
      where: { id: workflowId },
      include: {
        steps: { include: { agentType: true }, orderBy: { orderIndex: 'asc' } },
        executions: { orderBy: { createdAt: 'desc' }, take: 20 },
      },
    })

    if (!workflow) {
      throw new Error(`Workflow not found: ${workflowId}`)
    }

    const suggestions: string[] = []
    let confidence = 0

    // Analyze execution history
    const executions = workflow.executions
    const successCount = executions.filter(e => e.status === 'COMPLETED').length
    const successRate = executions.length > 0 ? successCount / executions.length : 0

    if (successRate < 0.8 && executions.length >= 5) {
      suggestions.push(`Low success rate (${(successRate * 100).toFixed(0)}%). Consider reviewing failing steps.`)
    }

    // Check for bottleneck steps
    for (const step of workflow.steps) {
      const stepMetrics = await prisma.agentMetric.findMany({
        where: { agentTypeId: step.agentTypeId },
        orderBy: { date: 'desc' },
        take: 7,
      })

      if (stepMetrics.length > 0) {
        const avgDuration = stepMetrics.reduce((sum, m) => sum + m.avgDuration, 0) / stepMetrics.length
        if (avgDuration > step.timeout * 0.8) {
          suggestions.push(`Step "${step.name}" often approaches timeout. Consider increasing timeout or optimizing.`)
        }
      }
    }

    // Find better patterns
    for (const step of workflow.steps) {
      const pattern = await this.findOptimalPattern({
        agentType: step.agentType.name,
        contentType: workflow.config && (workflow.config as Record<string, unknown>).contentType,
      })

      if (pattern && pattern.confidence > 0.8) {
        suggestions.push(pattern.recommendation)
        confidence = Math.max(confidence, pattern.confidence)
      }
    }

    return {
      suggestions,
      confidence: confidence || (executions.length > 0 ? successRate : 0),
    }
  }

  // Deactivate underperforming patterns
  async prunePatterns(): Promise<number> {
    const result = await prisma.orchestrationPattern.updateMany({
      where: {
        isActive: true,
        confidence: { lt: 0.3 },
        usageCount: { lt: this.minSampleSize },
        updatedAt: { lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }, // 30 days old
      },
      data: { isActive: false },
    })

    return result.count
  }
}

// Singleton instance
let orchestrationInstance: IntelligentOrchestration | null = null

export function getOrchestration(config?: {
  minConfidenceThreshold?: number
  minSampleSize?: number
  learningRate?: number
}): IntelligentOrchestration {
  if (!orchestrationInstance) {
    orchestrationInstance = new IntelligentOrchestration(config)
  }
  return orchestrationInstance
}

export default IntelligentOrchestration
