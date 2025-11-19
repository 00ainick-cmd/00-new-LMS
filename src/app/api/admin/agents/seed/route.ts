import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-auth';

// POST /api/admin/agents/seed - Seed default agents
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const agents = [
      // Content Creation Agents
      {
        name: '5E Lesson Plan Designer',
        slug: 'lesson-plan-designer',
        description: 'Generate complete 5E lesson structures with Engage, Explore, Explain, Elaborate, and Evaluate phases',
        category: 'CONTENT_CREATION' as const,
        icon: 'book-open',
        color: '#10B981',
        endpoint: '/api/admin/agents/lesson-plan',
        parameters: {
          topic: { type: 'string', required: true },
          gradeLevel: { type: 'string' },
          duration: { type: 'number' },
          objectives: { type: 'array' },
          standards: { type: 'array' }
        },
        outputs: {
          lessonPlan: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: 'NEETS Module Generator',
        slug: 'neets-module-generator',
        description: 'Create technical training chapters following Navy Electricity and Electronics Training Series format',
        category: 'CONTENT_CREATION' as const,
        icon: 'cpu',
        color: '#3B82F6',
        endpoint: '/api/admin/agents/neets-module',
        parameters: {
          chapter: { type: 'string', required: true },
          section: { type: 'string' },
          technicalLevel: { type: 'string' },
          includeExamples: { type: 'boolean' }
        },
        outputs: {
          module: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: 'Avionics Material Generator',
        slug: 'material-generator',
        description: 'Build worksheets, scenarios, and lab sheets for avionics training',
        category: 'CONTENT_CREATION' as const,
        icon: 'file-text',
        color: '#8B5CF6',
        endpoint: '/api/admin/agents/material-generator',
        parameters: {
          type: { type: 'string', required: true },
          topic: { type: 'string', required: true },
          objectives: { type: 'array' },
          difficulty: { type: 'string' },
          includeAnswerKey: { type: 'boolean' }
        },
        outputs: {
          material: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: 'Aligned Quiz Generator',
        slug: 'quiz-generator',
        description: 'Create assessments aligned with lesson plans and learning objectives',
        category: 'CONTENT_CREATION' as const,
        icon: 'help-circle',
        color: '#F59E0B',
        endpoint: '/api/admin/agents/quiz-generator',
        parameters: {
          lessonPlanId: { type: 'string' },
          content: { type: 'string' },
          questionCount: { type: 'number' },
          difficulty: { type: 'string' },
          questionTypes: { type: 'array' }
        },
        outputs: {
          quiz: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: '5E Active Learning Asset Generator',
        slug: 'active-learning-generator',
        description: 'Develop hands-on activities for each 5E phase',
        category: 'CONTENT_CREATION' as const,
        icon: 'zap',
        color: '#EC4899',
        endpoint: '/api/admin/agents/active-learning',
        parameters: {
          topic: { type: 'string', required: true },
          activityType: { type: 'string' },
          duration: { type: 'number' },
          materials: { type: 'array' },
          objectives: { type: 'array' }
        },
        outputs: {
          activity: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      // Quality & Review Agents
      {
        name: 'Part 145 Expert Reviewer',
        slug: 'part145-reviewer',
        description: 'Validate content for shop floor relevance and FAR Part 145 compliance',
        category: 'QUALITY_REVIEW' as const,
        icon: 'shield-check',
        color: '#EF4444',
        endpoint: '/api/admin/agents/part145-review',
        parameters: {
          content: { type: 'string', required: true },
          contentType: { type: 'string', required: true },
          checkItems: { type: 'array' }
        },
        outputs: {
          review: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: 'AEA Guide Brand Mirror',
        slug: 'brand-mirror',
        description: 'Ensure consistent formatting and tone across all content',
        category: 'QUALITY_REVIEW' as const,
        icon: 'palette',
        color: '#06B6D4',
        endpoint: '/api/admin/agents/brand-mirror',
        parameters: {
          content: { type: 'string', required: true },
          contentType: { type: 'string', required: true },
          applyFormatting: { type: 'boolean' },
          checkTone: { type: 'boolean' }
        },
        outputs: {
          branded: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      // System Agents
      {
        name: 'Technical Simulation Designer',
        slug: 'simulation-designer',
        description: 'Generate interactive simulator code for technical concepts',
        category: 'SYSTEM' as const,
        icon: 'play-circle',
        color: '#6366F1',
        endpoint: '/api/admin/agents/simulation-designer',
        parameters: {
          topic: { type: 'string', required: true },
          simulationType: { type: 'string', required: true },
          complexity: { type: 'string' },
          components: { type: 'array' }
        },
        outputs: {
          simulation: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: 'CAET Strategic Game Selector',
        slug: 'game-selector',
        description: 'Choose retro game styles for modules based on content and audience',
        category: 'SYSTEM' as const,
        icon: 'gamepad-2',
        color: '#84CC16',
        endpoint: '/api/admin/agents/game-selector',
        parameters: {
          moduleId: { type: 'string' },
          contentType: { type: 'string', required: true },
          targetAudience: { type: 'string' },
          learningObjectives: { type: 'array' }
        },
        outputs: {
          selection: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: 'CAET Retro Arcade Brand',
        slug: 'retro-arcade-brand',
        description: 'Apply retro arcade visual theming to modules',
        category: 'SYSTEM' as const,
        icon: 'joystick',
        color: '#F97316',
        endpoint: '/api/admin/agents/retro-arcade',
        parameters: {
          moduleId: { type: 'string' },
          era: { type: 'string' },
          colorScheme: { type: 'array' },
          effects: { type: 'array' }
        },
        outputs: {
          theming: { type: 'object' },
          metadata: { type: 'object' }
        }
      },
      {
        name: 'Teacher Calendar Scheduler',
        slug: 'calendar-scheduler',
        description: 'Create optimized training schedules for courses',
        category: 'SYSTEM' as const,
        icon: 'calendar',
        color: '#14B8A6',
        endpoint: '/api/admin/agents/calendar-scheduler',
        parameters: {
          courseId: { type: 'string' },
          startDate: { type: 'string', required: true },
          endDate: { type: 'string' },
          sessionsPerWeek: { type: 'number' },
          sessionDuration: { type: 'number' }
        },
        outputs: {
          schedule: { type: 'object' },
          metadata: { type: 'object' }
        }
      }
    ];

    // Upsert agents (update if exists, create if not)
    const results = await Promise.all(
      agents.map(agent =>
        prisma.agent.upsert({
          where: { slug: agent.slug },
          update: {
            name: agent.name,
            description: agent.description,
            category: agent.category,
            icon: agent.icon,
            color: agent.color,
            endpoint: agent.endpoint,
            parameters: agent.parameters,
            outputs: agent.outputs
          },
          create: agent
        })
      )
    );

    return NextResponse.json({
      success: true,
      data: {
        message: `Seeded ${results.length} agents`,
        agents: results
      }
    });
  } catch (error) {
    console.error('Error seeding agents:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to seed agents' },
      { status: 500 }
    );
  }
}
