import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const assessments = await prisma.assessment.findMany({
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
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(assessments);
  } catch (error) {
    console.error('Error fetching assessments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch assessments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const assessment = await prisma.assessment.create({
      data: {
        title: body.title,
        description: body.description,
        trainingModule: body.trainingModule,
        badgeThreshold: body.badgeThreshold || 60,
        badgeName: body.badgeName,
        badgeImage: body.badgeImage,
        isPublished: body.isPublished || false,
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

    return NextResponse.json(assessment, { status: 201 });
  } catch (error) {
    console.error('Error creating assessment:', error);
    return NextResponse.json(
      { error: 'Failed to create assessment' },
      { status: 500 }
    );
  }
}
