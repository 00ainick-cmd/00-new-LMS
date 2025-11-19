import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET variations for a simulation
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if simulation exists
    const simulation = await prisma.simulation.findUnique({
      where: { id },
    });

    if (!simulation) {
      return NextResponse.json(
        { error: "Simulation not found" },
        { status: 404 }
      );
    }

    const variations = await prisma.simulationVariation.findMany({
      where: { simulationId: id },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(variations);
  } catch (error) {
    console.error("Error fetching variations:", error);
    return NextResponse.json(
      { error: "Failed to fetch variations" },
      { status: 500 }
    );
  }
}

// POST create new variation
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Check if simulation exists
    const simulation = await prisma.simulation.findUnique({
      where: { id },
    });

    if (!simulation) {
      return NextResponse.json(
        { error: "Simulation not found" },
        { status: 404 }
      );
    }

    const {
      title,
      variationType,
      description,
      htmlCode,
      jsCode,
      cssCode,
      aircraftType,
      faultCombination,
      timeLimit,
      isMultiplayer,
    } = body;

    // Validate required fields
    if (!title || !variationType) {
      return NextResponse.json(
        { error: "Missing required fields: title, variationType" },
        { status: 400 }
      );
    }

    const variation = await prisma.simulationVariation.create({
      data: {
        simulationId: id,
        title,
        variationType,
        description,
        htmlCode,
        jsCode,
        cssCode,
        aircraftType,
        faultCombination,
        timeLimit,
        isMultiplayer: isMultiplayer || false,
        isDeployed: false,
      },
    });

    return NextResponse.json(variation, { status: 201 });
  } catch (error) {
    console.error("Error creating variation:", error);
    return NextResponse.json(
      { error: "Failed to create variation" },
      { status: 500 }
    );
  }
}
