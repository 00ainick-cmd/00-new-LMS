import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-auth';
import { createAgentJob, simulateAgentProcessing, completeJob } from '@/lib/agent-handler';

// POST /api/admin/agents/workflows/[id]/run - Execute a workflow
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.error;

  const { id } = await params;

  try {
    const body = await request.json();
    const { input } = body;

    // Get workflow with steps
    const workflow = await prisma.agentWorkflow.findUnique({
      where: { id },
      include: {
        steps: {
          include: {
            agent: true
          },
          orderBy: {
            stepOrder: 'asc'
          }
        }
      }
    });

    if (!workflow) {
      return NextResponse.json(
        { success: false, error: 'Workflow not found' },
        { status: 404 }
      );
    }

    // Create workflow run
    const workflowRun = await prisma.workflowRun.create({
      data: {
        workflowId: id,
        status: 'PROCESSING',
        input,
        startedAt: new Date()
      }
    });

    // Execute steps sequentially
    let currentOutput = input;
    const jobResults: Array<{ stepOrder: number; jobId: string; output: unknown }> = [];

    for (const step of workflow.steps) {
      try {
        // Map previous output to current input
        const stepInput = step.inputMapping
          ? applyInputMapping(currentOutput, step.inputMapping as Record<string, string>)
          : currentOutput;

        // Create and execute job
        const job = await createAgentJob(
          step.agent.slug,
          stepInput,
          auth.user!.id,
          workflowRun.id
        );

        const output = await simulateAgentProcessing(
          job.id,
          step.agent.slug,
          stepInput
        );

        await completeJob(
          job.id,
          output,
          `${workflow.name} - ${step.name}`,
          step.agent.slug.replace('-', '_')
        );

        jobResults.push({
          stepOrder: step.stepOrder,
          jobId: job.id,
          output
        });

        currentOutput = output;

        // Update workflow run progress
        await prisma.workflowRun.update({
          where: { id: workflowRun.id },
          data: {
            currentStep: step.stepOrder + 1
          }
        });
      } catch (stepError) {
        // Mark workflow as failed
        await prisma.workflowRun.update({
          where: { id: workflowRun.id },
          data: {
            status: 'FAILED',
            error: `Step ${step.stepOrder} failed: ${stepError instanceof Error ? stepError.message : 'Unknown error'}`,
            completedAt: new Date()
          }
        });

        return NextResponse.json({
          success: false,
          error: `Workflow failed at step ${step.stepOrder}: ${step.name}`,
          data: {
            workflowRunId: workflowRun.id,
            completedSteps: jobResults
          }
        }, { status: 500 });
      }
    }

    // Mark workflow as completed
    await prisma.workflowRun.update({
      where: { id: workflowRun.id },
      data: {
        status: 'COMPLETED',
        output: currentOutput,
        completedAt: new Date()
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        workflowRunId: workflowRun.id,
        status: 'COMPLETED',
        steps: jobResults,
        output: currentOutput
      }
    });
  } catch (error) {
    console.error('Error running workflow:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to run workflow' },
      { status: 500 }
    );
  }
}

function applyInputMapping(
  previousOutput: Record<string, unknown>,
  mapping: Record<string, string>
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const [key, path] of Object.entries(mapping)) {
    result[key] = getValueByPath(previousOutput, path);
  }

  return result;
}

function getValueByPath(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce((current: unknown, key: string) => {
    return current && typeof current === 'object' ? (current as Record<string, unknown>)[key] : undefined;
  }, obj);
}
