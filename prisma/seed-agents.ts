// Seed data for Agent Orchestra System
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function seedAgents() {
  console.log('Seeding Agent Orchestra data...')

  // Create Agent Types
  const agentTypes = await Promise.all([
    prisma.agentType.upsert({
      where: { name: 'content-generator' },
      update: {},
      create: {
        name: 'content-generator',
        description: 'Generates educational content for courses and modules',
        category: 'content',
        capabilities: ['text_generation', 'markdown_formatting', 'code_examples'],
        defaultConfig: {
          model: 'gpt-4',
          maxTokens: 4000,
          temperature: 0.7,
        },
        costPerRun: 0.05,
        avgDuration: 60,
      },
    }),
    prisma.agentType.upsert({
      where: { name: 'assessment-creator' },
      update: {},
      create: {
        name: 'assessment-creator',
        description: 'Creates quizzes and assessments for modules',
        category: 'assessment',
        capabilities: ['question_generation', 'answer_validation', 'difficulty_scaling'],
        defaultConfig: {
          model: 'gpt-4',
          maxTokens: 2000,
          questionsPerBatch: 10,
        },
        costPerRun: 0.03,
        avgDuration: 45,
      },
    }),
    prisma.agentType.upsert({
      where: { name: 'code-reviewer' },
      update: {},
      create: {
        name: 'code-reviewer',
        description: 'Reviews and provides feedback on code examples',
        category: 'quality',
        capabilities: ['code_analysis', 'bug_detection', 'style_checking'],
        defaultConfig: {
          model: 'gpt-4',
          maxTokens: 3000,
        },
        costPerRun: 0.04,
        avgDuration: 30,
      },
    }),
    prisma.agentType.upsert({
      where: { name: 'quality-checker' },
      update: {},
      create: {
        name: 'quality-checker',
        description: 'Validates content quality and accuracy',
        category: 'quality',
        capabilities: ['fact_checking', 'grammar_check', 'coherence_analysis'],
        defaultConfig: {
          model: 'gpt-3.5-turbo',
          maxTokens: 2000,
        },
        costPerRun: 0.02,
        avgDuration: 20,
      },
    }),
    prisma.agentType.upsert({
      where: { name: 'summarizer' },
      update: {},
      create: {
        name: 'summarizer',
        description: 'Creates summaries and key points from content',
        category: 'content',
        capabilities: ['summarization', 'key_extraction', 'outline_creation'],
        defaultConfig: {
          model: 'gpt-3.5-turbo',
          maxTokens: 1000,
        },
        costPerRun: 0.01,
        avgDuration: 15,
      },
    }),
    prisma.agentType.upsert({
      where: { name: 'translator' },
      update: {},
      create: {
        name: 'translator',
        description: 'Translates content to different languages',
        category: 'localization',
        capabilities: ['translation', 'cultural_adaptation', 'terminology_mapping'],
        defaultConfig: {
          model: 'gpt-4',
          maxTokens: 4000,
          preserveFormatting: true,
        },
        costPerRun: 0.06,
        avgDuration: 90,
      },
    }),
    prisma.agentType.upsert({
      where: { name: 'analytics-agent' },
      update: {},
      create: {
        name: 'analytics-agent',
        description: 'Analyzes learning patterns and generates insights',
        category: 'analytics',
        capabilities: ['data_analysis', 'trend_detection', 'report_generation'],
        defaultConfig: {
          model: 'gpt-4',
          maxTokens: 3000,
        },
        costPerRun: 0.04,
        avgDuration: 45,
      },
    }),
  ])

  console.log(`Created ${agentTypes.length} agent types`)

  // Create Sample Workflows
  const contentWorkflow = await prisma.agentWorkflow.upsert({
    where: { name: 'full-content-generation' },
    update: {},
    create: {
      name: 'full-content-generation',
      description: 'Complete content generation pipeline',
      schedule: '0 0 * * *', // Daily at midnight
      trigger: {
        type: 'schedule',
        event: 'daily_content_refresh',
      },
      config: {
        contentType: 'module',
        autoDeploy: false,
      },
    },
  })

  // Add workflow steps
  const contentGen = agentTypes.find(a => a.name === 'content-generator')!
  const qualityCheck = agentTypes.find(a => a.name === 'quality-checker')!
  const summarizer = agentTypes.find(a => a.name === 'summarizer')!

  await Promise.all([
    prisma.workflowStep.upsert({
      where: { id: 'step-content-gen' },
      update: {},
      create: {
        id: 'step-content-gen',
        workflowId: contentWorkflow.id,
        agentTypeId: contentGen.id,
        name: 'Generate Content',
        orderIndex: 0,
        config: { includeExamples: true },
        timeout: 120,
      },
    }),
    prisma.workflowStep.upsert({
      where: { id: 'step-quality-check' },
      update: {},
      create: {
        id: 'step-quality-check',
        workflowId: contentWorkflow.id,
        agentTypeId: qualityCheck.id,
        name: 'Quality Check',
        orderIndex: 1,
        timeout: 60,
      },
    }),
    prisma.workflowStep.upsert({
      where: { id: 'step-summarize' },
      update: {},
      create: {
        id: 'step-summarize',
        workflowId: contentWorkflow.id,
        agentTypeId: summarizer.id,
        name: 'Create Summary',
        orderIndex: 2,
        timeout: 30,
      },
    }),
  ])

  console.log('Created content generation workflow with steps')

  // Create Assessment Workflow
  const assessmentWorkflow = await prisma.agentWorkflow.upsert({
    where: { name: 'assessment-generation' },
    update: {},
    create: {
      name: 'assessment-generation',
      description: 'Generate assessments for modules',
      schedule: '0 2 * * 1', // Weekly on Monday at 2am
      trigger: {
        type: 'event',
        event: 'module_completed',
      },
      config: {
        questionsPerModule: 10,
        difficultyLevels: ['easy', 'medium', 'hard'],
      },
    },
  })

  const assessmentCreator = agentTypes.find(a => a.name === 'assessment-creator')!

  await prisma.workflowStep.upsert({
    where: { id: 'step-assessment-create' },
    update: {},
    create: {
      id: 'step-assessment-create',
      workflowId: assessmentWorkflow.id,
      agentTypeId: assessmentCreator.id,
      name: 'Create Assessment',
      orderIndex: 0,
      config: { includeExplanations: true },
      timeout: 90,
    },
  })

  console.log('Created assessment generation workflow')

  // Create Sample Scheduled Tasks
  await Promise.all([
    prisma.scheduledTask.upsert({
      where: { name: 'daily-content-refresh' },
      update: {},
      create: {
        name: 'daily-content-refresh',
        description: 'Refresh and update course content daily',
        cronExpr: '0 0 * * *',
        workflowId: contentWorkflow.id,
        config: { priority: 'NORMAL' },
        nextRun: new Date(Date.now() + 3600000),
      },
    }),
    prisma.scheduledTask.upsert({
      where: { name: 'weekly-assessments' },
      update: {},
      create: {
        name: 'weekly-assessments',
        description: 'Generate new assessments weekly',
        cronExpr: '0 2 * * 1',
        workflowId: assessmentWorkflow.id,
        config: { priority: 'HIGH' },
        nextRun: new Date(Date.now() + 86400000),
      },
    }),
    prisma.scheduledTask.upsert({
      where: { name: 'analytics-report' },
      update: {},
      create: {
        name: 'analytics-report',
        description: 'Generate analytics reports',
        cronExpr: '0 6 * * *',
        agentTypeId: agentTypes.find(a => a.name === 'analytics-agent')!.id,
        config: { reportType: 'daily_summary' },
        nextRun: new Date(Date.now() + 7200000),
      },
    }),
  ])

  console.log('Created scheduled tasks')

  // Create Resource Allocations
  await Promise.all([
    prisma.resourceAllocation.upsert({
      where: { resourceType_priority: { resourceType: 'api_calls', priority: 'NORMAL' } },
      update: {},
      create: {
        resourceType: 'api_calls',
        priority: 'NORMAL',
        limit: 100,
        windowDuration: 60,
      },
    }),
    prisma.resourceAllocation.upsert({
      where: { resourceType_priority: { resourceType: 'tokens', priority: 'NORMAL' } },
      update: {},
      create: {
        resourceType: 'tokens',
        priority: 'NORMAL',
        limit: 100000,
        windowDuration: 3600,
      },
    }),
    prisma.resourceAllocation.upsert({
      where: { resourceType_priority: { resourceType: 'concurrent_jobs', priority: 'NORMAL' } },
      update: {},
      create: {
        resourceType: 'concurrent_jobs',
        priority: 'NORMAL',
        limit: 10,
        windowDuration: 1,
      },
    }),
  ])

  console.log('Created resource allocations')

  // Create Sample Orchestration Patterns
  await Promise.all([
    prisma.orchestrationPattern.upsert({
      where: { name: 'javascript-content' },
      update: {},
      create: {
        name: 'javascript-content',
        description: 'Optimized pattern for JavaScript tutorials',
        patternType: 'combination',
        conditions: {
          topic: 'javascript',
          contentType: 'tutorial',
        },
        configuration: {
          agents: ['content-generator', 'code-reviewer', 'quality-checker'],
          parameters: {
            codeExamples: true,
            interactiveSnippets: true,
          },
        },
        performance: {
          successRate: 0.92,
          avgDuration: 85,
          avgCost: 0.09,
          qualityScore: 0.88,
          sampleSize: 50,
        },
        confidence: 0.85,
        usageCount: 50,
      },
    }),
    prisma.orchestrationPattern.upsert({
      where: { name: 'quiz-generation' },
      update: {},
      create: {
        name: 'quiz-generation',
        description: 'Optimized quiz generation pattern',
        patternType: 'parameter',
        conditions: {
          contentType: 'assessment',
        },
        configuration: {
          agents: ['assessment-creator'],
          parameters: {
            difficultyBalance: [0.3, 0.5, 0.2],
            includeExplanations: true,
          },
        },
        performance: {
          successRate: 0.95,
          avgDuration: 45,
          avgCost: 0.03,
          qualityScore: 0.9,
          sampleSize: 100,
        },
        confidence: 0.9,
        usageCount: 100,
      },
    }),
  ])

  console.log('Created orchestration patterns')

  // Create Sample Jobs for Dashboard Display
  const sampleJobs = []
  const statuses = ['COMPLETED', 'COMPLETED', 'COMPLETED', 'RUNNING', 'QUEUED', 'FAILED']
  const priorities = ['NORMAL', 'HIGH', 'NORMAL', 'CRITICAL', 'LOW', 'NORMAL']

  for (let i = 0; i < 6; i++) {
    const agentType = agentTypes[i % agentTypes.length]
    const job = await prisma.agentJob.create({
      data: {
        agentTypeId: agentType.id,
        status: statuses[i] as 'COMPLETED' | 'RUNNING' | 'QUEUED' | 'FAILED',
        priority: priorities[i] as 'NORMAL' | 'HIGH' | 'CRITICAL' | 'LOW',
        input: { topic: 'sample', moduleId: `module-${i}` },
        progress: statuses[i] === 'COMPLETED' ? 100 : statuses[i] === 'RUNNING' ? 65 : 0,
        startedAt: statuses[i] !== 'QUEUED' ? new Date(Date.now() - 60000 * (i + 1)) : null,
        completedAt: statuses[i] === 'COMPLETED' || statuses[i] === 'FAILED'
          ? new Date(Date.now() - 30000 * i)
          : null,
      },
    })
    sampleJobs.push(job)
  }

  console.log(`Created ${sampleJobs.length} sample jobs`)

  // Create Sample Metrics
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (const agentType of agentTypes.slice(0, 4)) {
    await prisma.agentMetric.upsert({
      where: {
        agentTypeId_date: {
          agentTypeId: agentType.id,
          date: today,
        },
      },
      update: {},
      create: {
        agentTypeId: agentType.id,
        date: today,
        totalJobs: Math.floor(Math.random() * 50) + 10,
        successCount: Math.floor(Math.random() * 45) + 8,
        failureCount: Math.floor(Math.random() * 5),
        avgDuration: agentType.avgDuration + Math.random() * 10 - 5,
        p50Duration: agentType.avgDuration * 0.8,
        p95Duration: agentType.avgDuration * 1.5,
        totalCost: (Math.floor(Math.random() * 50) + 10) * agentType.costPerRun,
        avgCost: agentType.costPerRun,
      },
    })
  }

  console.log('Created sample metrics')

  console.log('Agent Orchestra seeding completed!')
}

seedAgents()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
