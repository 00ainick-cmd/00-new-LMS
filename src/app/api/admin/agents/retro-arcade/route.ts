import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/retro-arcade - Apply CAET retro arcade branding
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { moduleId, era, colorScheme, effects } = body;

    const job = await createAgentJob(
      'retro-arcade-brand',
      { moduleId, era, colorScheme, effects },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'retro-arcade-brand',
      { moduleId, era, colorScheme, effects }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Retro Arcade Theme`,
      'theming'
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
    console.error('Error applying retro arcade theme:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to apply retro arcade theme' },
      { status: 500 }
    );
  }
}
