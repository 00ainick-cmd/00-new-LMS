import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/active-learning - Generate 5E active learning assets
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { topic, activityType, duration, materials, objectives } = body;

    if (!topic) {
      return NextResponse.json(
        { success: false, error: 'Topic is required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'active-learning-generator',
      { topic, activityType, duration, materials, objectives },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'active-learning-generator',
      { topic, activityType, duration, materials, objectives }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Active Learning: ${topic}`,
      'active_learning'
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
    console.error('Error generating active learning asset:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate active learning asset' },
      { status: 500 }
    );
  }
}
