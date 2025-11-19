import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/neets-module - Generate NEETS technical module
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { chapter, section, technicalLevel, includeExamples } = body;

    if (!chapter) {
      return NextResponse.json(
        { success: false, error: 'Chapter is required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'neets-module-generator',
      { chapter, section, technicalLevel, includeExamples },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'neets-module-generator',
      { chapter, section, technicalLevel, includeExamples }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `NEETS Module: ${chapter}`,
      'neets_module'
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
    console.error('Error generating NEETS module:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate NEETS module' },
      { status: 500 }
    );
  }
}
