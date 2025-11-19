import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET single simulation
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const simulation = await prisma.simulation.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        module: {
          select: {
            id: true,
            title: true,
            course: {
              select: {
                id: true,
                title: true,
              },
            },
          },
        },
        variations: true,
      },
    });

    if (!simulation) {
      return NextResponse.json(
        { error: "Simulation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(simulation);
  } catch (error) {
    console.error("Error fetching simulation:", error);
    return NextResponse.json(
      { error: "Failed to fetch simulation" },
      { status: 500 }
    );
  }
}

// PUT update simulation
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const {
      title,
      description,
      system,
      faultScenarios,
      difficultyLevel,
      visualStyle,
      learningObjectives,
      htmlCode,
      jsCode,
      cssCode,
      status,
      cdnUrl,
      thumbnailUrl,
      metadata,
      scoringMechanism,
      helpDocumentation,
      testResults,
      moduleId,
    } = body;

    // Check if simulation exists
    const existing = await prisma.simulation.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Simulation not found" },
        { status: 404 }
      );
    }

    // Build update data
    const updateData: Record<string, unknown> = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (system !== undefined) updateData.system = system;
    if (faultScenarios !== undefined) updateData.faultScenarios = faultScenarios;
    if (difficultyLevel !== undefined) updateData.difficultyLevel = difficultyLevel;
    if (visualStyle !== undefined) updateData.visualStyle = visualStyle;
    if (learningObjectives !== undefined) updateData.learningObjectives = learningObjectives;
    if (htmlCode !== undefined) updateData.htmlCode = htmlCode;
    if (jsCode !== undefined) updateData.jsCode = jsCode;
    if (cssCode !== undefined) updateData.cssCode = cssCode;
    if (status !== undefined) updateData.status = status;
    if (cdnUrl !== undefined) updateData.cdnUrl = cdnUrl;
    if (thumbnailUrl !== undefined) updateData.thumbnailUrl = thumbnailUrl;
    if (metadata !== undefined) updateData.metadata = metadata;
    if (scoringMechanism !== undefined) updateData.scoringMechanism = scoringMechanism;
    if (helpDocumentation !== undefined) updateData.helpDocumentation = helpDocumentation;
    if (testResults !== undefined) updateData.testResults = testResults;
    if (moduleId !== undefined) updateData.moduleId = moduleId;

    // Set deployedAt if status is changing to DEPLOYED
    if (status === "DEPLOYED" && existing.status !== "DEPLOYED") {
      updateData.deployedAt = new Date();
    }

    const simulation = await prisma.simulation.update({
      where: { id },
      data: updateData,
      include: {
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        module: {
          select: {
            id: true,
            title: true,
          },
        },
        variations: true,
      },
    });

    return NextResponse.json(simulation);
  } catch (error) {
    console.error("Error updating simulation:", error);
    return NextResponse.json(
      { error: "Failed to update simulation" },
      { status: 500 }
    );
  }
}

// DELETE simulation
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if simulation exists
    const existing = await prisma.simulation.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Simulation not found" },
        { status: 404 }
      );
    }

    // Delete simulation (variations will be cascade deleted)
    await prisma.simulation.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Simulation deleted successfully" });
  } catch (error) {
    console.error("Error deleting simulation:", error);
    return NextResponse.json(
      { error: "Failed to delete simulation" },
      { status: 500 }
    );
  }
}
