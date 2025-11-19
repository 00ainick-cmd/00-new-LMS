import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET all simulations
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const system = searchParams.get("system");
    const createdById = searchParams.get("createdById");

    const where: Record<string, unknown> = {};

    if (status) {
      where.status = status;
    }

    if (system) {
      where.system = {
        contains: system,
        mode: "insensitive",
      };
    }

    if (createdById) {
      where.createdById = createdById;
    }

    const simulations = await prisma.simulation.findMany({
      where,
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
        variations: {
          select: {
            id: true,
            title: true,
            variationType: true,
            isDeployed: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(simulations);
  } catch (error) {
    console.error("Error fetching simulations:", error);
    return NextResponse.json(
      { error: "Failed to fetch simulations" },
      { status: 500 }
    );
  }
}

// POST create new simulation
export async function POST(request: Request) {
  try {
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
      scoringMechanism,
      helpDocumentation,
      createdById,
      moduleId,
    } = body;

    // Validate required fields
    if (!title || !system || !faultScenarios || !learningObjectives) {
      return NextResponse.json(
        { error: "Missing required fields: title, system, faultScenarios, learningObjectives" },
        { status: 400 }
      );
    }

    const simulation = await prisma.simulation.create({
      data: {
        title,
        description,
        system,
        faultScenarios,
        difficultyLevel: difficultyLevel || "INTERMEDIATE",
        visualStyle: visualStyle || "REALISTIC",
        learningObjectives,
        htmlCode,
        jsCode,
        cssCode,
        scoringMechanism,
        helpDocumentation,
        status: "DRAFT",
        createdById,
        moduleId,
      },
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
      },
    });

    return NextResponse.json(simulation, { status: 201 });
  } catch (error) {
    console.error("Error creating simulation:", error);
    return NextResponse.json(
      { error: "Failed to create simulation" },
      { status: 500 }
    );
  }
}
