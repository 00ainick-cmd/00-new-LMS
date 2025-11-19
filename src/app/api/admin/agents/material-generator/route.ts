import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/material-generator - Generate avionics materials
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { type, topic, objectives, difficulty, includeAnswerKey } = body;

    if (!type || !topic) {
      return NextResponse.json(
        { success: false, error: 'Type and topic are required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'material-generator',
      { type, topic, objectives, difficulty, includeAnswerKey },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'material-generator',
      { type, topic, objectives, difficulty, includeAnswerKey }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `${type}: ${topic}`,
      'material'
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
    console.error('Error generating material:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate material' },
      { status: 500 }
    );
  }
}
