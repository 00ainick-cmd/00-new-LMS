import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/part145-review - Validate content for shop floor relevance
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { content, contentType, checkItems } = body;

    if (!content || !contentType) {
      return NextResponse.json(
        { success: false, error: 'Content and contentType are required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'part145-reviewer',
      { content, contentType, checkItems },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'part145-reviewer',
      { content, contentType, checkItems }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Part 145 Review: ${contentType}`,
      'review'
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
    console.error('Error reviewing content:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to review content' },
      { status: 500 }
    );
  }
}
