import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/brand-mirror - Apply AEA Guide formatting and tone
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { content, contentType, applyFormatting, checkTone } = body;

    if (!content || !contentType) {
      return NextResponse.json(
        { success: false, error: 'Content and contentType are required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'brand-mirror',
      { content, contentType, applyFormatting, checkTone },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'brand-mirror',
      { content, contentType, applyFormatting, checkTone }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Branded: ${contentType}`,
      'branded_content'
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
    console.error('Error applying brand:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to apply brand' },
      { status: 500 }
    );
  }
}
