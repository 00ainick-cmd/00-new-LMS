import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const assessment = await prisma.assessment.findUnique({
      where: { id },
      include: {
        categories: {
          include: {
            questions: {
              include: {
                answers: true,
              },
            },
          },
          orderBy: {
            order: 'asc',
          },
        },
      },
    });

    if (!assessment) {
      return NextResponse.json(
        { error: 'Assessment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(assessment);
  } catch (error) {
    console.error('Error fetching assessment:', error);
    return NextResponse.json(
      { error: 'Failed to fetch assessment' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Delete existing categories and questions (cascade)
    await prisma.category.deleteMany({
      where: { assessmentId: id },
    });

    // Update assessment with new data
    const assessment = await prisma.assessment.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        trainingModule: body.trainingModule,
        badgeThreshold: body.badgeThreshold,
        badgeName: body.badgeName,
        badgeImage: body.badgeImage,
        isPublished: body.isPublished,
        categories: {
          create: body.categories.map((category: {
            name: string;
            order: number;
            questions: Array<{
              text: string;
              type: string;
              pointValue: number;
              imageUrl?: string;
              explanation?: string;
              answers: Array<{
                text: string;
                isCorrect: boolean;
              }>;
            }>;
          }) => ({
            name: category.name,
            order: category.order,
            questions: {
              create: category.questions.map((question) => ({
                text: question.text,
                type: question.type,
                pointValue: question.pointValue,
                imageUrl: question.imageUrl,
                explanation: question.explanation,
                answers: {
                  create: question.answers.map((answer) => ({
                    text: answer.text,
                    isCorrect: answer.isCorrect,
                  })),
                },
              })),
            },
          })),
        },
      },
      include: {
        categories: {
          include: {
            questions: {
              include: {
                answers: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(assessment);
  } catch (error) {
    console.error('Error updating assessment:', error);
    return NextResponse.json(
      { error: 'Failed to update assessment' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.assessment.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting assessment:', error);
    return NextResponse.json(
      { error: 'Failed to delete assessment' },
      { status: 500 }
    );
  }
}
