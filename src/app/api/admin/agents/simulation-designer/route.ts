import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/simulation-designer - Generate interactive simulator code
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { topic, simulationType, complexity, components } = body;

    if (!topic || !simulationType) {
      return NextResponse.json(
        { success: false, error: 'Topic and simulationType are required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'simulation-designer',
      { topic, simulationType, complexity, components },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'simulation-designer',
      { topic, simulationType, complexity, components }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Simulation: ${topic}`,
      'simulation'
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
    console.error('Error designing simulation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to design simulation' },
      { status: 500 }
    );
  }
}
