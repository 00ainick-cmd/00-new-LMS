import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob, failJob } from '@/lib/agent-handler';

// POST /api/admin/agents/lesson-plan - Generate 5E lesson plan
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { topic, gradeLevel, duration, objectives, standards } = body;

    if (!topic) {
      return NextResponse.json(
        { success: false, error: 'Topic is required' },
        { status: 400 }
      );
    }

    // Create job
    const job = await createAgentJob(
      'lesson-plan-designer',
      { topic, gradeLevel, duration, objectives, standards },
      auth.user!.id
    );

    // Process (in production, this would be queued)
    const output = await simulateAgentProcessing(
      job.id,
      'lesson-plan-designer',
      { topic, gradeLevel, duration, objectives, standards }
    );

    // Complete job
    const completedJob = await completeJob(
      job.id,
      output,
      `5E Lesson Plan: ${topic}`,
      'lesson_plan'
    );

    return NextResponse.json({
      success: true,
      data: {
        jobId: completedJob.id,
        status: completedJob.status,
        output
      }
    });
  } catch (error) {
    console.error('Error generating lesson plan:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate lesson plan' },
      { status: 500 }
    );
  }
}
