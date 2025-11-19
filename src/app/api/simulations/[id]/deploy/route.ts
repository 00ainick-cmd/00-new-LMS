import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// POST deploy simulation
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const { moduleId, cdnRegion } = body;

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

    // Check if simulation has generated code
    if (!simulation.htmlCode || !simulation.jsCode || !simulation.cssCode) {
      return NextResponse.json(
        { error: "Simulation must have generated code before deployment" },
        { status: 400 }
      );
    }

    // Simulate deployment process
    // In production, this would:
    // 1. Minify code
    // 2. Upload to CDN
    // 3. Generate thumbnail
    // 4. Create metadata

    const cdnUrl = `https://cdn.simulations.example.com/${cdnRegion || "us-east"}/${id}/index.html`;
    const thumbnailUrl = `https://cdn.simulations.example.com/${cdnRegion || "us-east"}/${id}/thumbnail.png`;

    const metadata = {
      deployedAt: new Date().toISOString(),
      cdnRegion: cdnRegion || "us-east",
      version: "1.0.0",
      fileSize: {
        html: simulation.htmlCode.length,
        js: simulation.jsCode.length,
        css: simulation.cssCode.length,
        total: simulation.htmlCode.length + simulation.jsCode.length + simulation.cssCode.length,
      },
    };

    // Update simulation with deployment info
    const deployed = await prisma.simulation.update({
      where: { id },
      data: {
        status: "DEPLOYED",
        cdnUrl,
        thumbnailUrl,
        metadata,
        moduleId: moduleId || simulation.moduleId,
        deployedAt: new Date(),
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
        variations: true,
      },
    });

    return NextResponse.json({
      message: "Simulation deployed successfully",
      simulation: deployed,
      deployment: {
        cdnUrl,
        thumbnailUrl,
        metadata,
      },
    });
  } catch (error) {
    console.error("Error deploying simulation:", error);
    return NextResponse.json(
      { error: "Failed to deploy simulation" },
      { status: 500 }
    );
  }
}
