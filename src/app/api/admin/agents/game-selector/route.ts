import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/game-selector - Select retro game style for module
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { moduleId, contentType, targetAudience, learningObjectives } = body;

    if (!contentType) {
      return NextResponse.json(
        { success: false, error: 'ContentType is required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'game-selector',
      { moduleId, contentType, targetAudience, learningObjectives },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'game-selector',
      { moduleId, contentType, targetAudience, learningObjectives }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Game Selection: ${contentType}`,
      'game_selection'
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
    console.error('Error selecting game:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to select game' },
      { status: 500 }
    );
  }
}
