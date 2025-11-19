import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/calendar-scheduler - Create training schedules
export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  try {
    const body = await request.json();
    const { courseId, startDate, endDate, sessionsPerWeek, sessionDuration } = body;

    if (!startDate) {
      return NextResponse.json(
        { success: false, error: 'StartDate is required' },
        { status: 400 }
      );
    }

    const job = await createAgentJob(
      'calendar-scheduler',
      { courseId, startDate, endDate, sessionsPerWeek, sessionDuration },
      auth.user!.id
    );

    const output = await simulateAgentProcessing(
      job.id,
      'calendar-scheduler',
      { courseId, startDate, endDate, sessionsPerWeek, sessionDuration }
    );

    const completedJob = await completeJob(
      job.id,
      output,
      `Schedule: ${startDate}`,
      'schedule'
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
    console.error('Error creating schedule:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create schedule' },
      { status: 500 }
    );
  }
}
