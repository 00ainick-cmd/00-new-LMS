import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/quiz-generator - Generate aligned quiz
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { lessonPlanId, content, questionCount, difficulty, questionTypes } = body;

    if (!content && !lessonPlanId) {
      return NextResponse.json(
        { success: false, error: 'Content or lessonPlanId is required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'quiz-generator',
      { lessonPlanId, content, questionCount, difficulty, questionTypes },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'quiz-generator',
      { lessonPlanId, content, questionCount, difficulty, questionTypes }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Quiz: ${content?.substring(0, 50) || 'From Lesson Plan'}`,
      'quiz'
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
    console.error('Error generating quiz:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate quiz' },
      { status: 500 }
    );
  }
}
