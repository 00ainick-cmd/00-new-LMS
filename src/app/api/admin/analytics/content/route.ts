import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { subDays, format, startOfDay, endOfDay } from 'date-fns';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const metric = searchParams.get('metric') || 'all';
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    const startDate = dateFrom ? new Date(dateFrom) : subDays(new Date(), 30);
    const endDate = dateTo ? new Date(dateTo) : new Date();

    const response: Record<string, unknown> = {};

    // Module completion rates
    if (metric === 'all' || metric === 'completion') {
      const modules = await prisma.module.findMany({
        where: { isPublished: true },
        include: {
          course: true,
          progress: true
        }
      });

      const moduleStats = modules.map(module => {
        const totalAttempts = module.progress.length;
        const completedCount = module.progress.filter(p => p.completionPercentage === 100).length;
        const avgCompletion = totalAttempts > 0
          ? module.progress.reduce((sum, p) => sum + p.completionPercentage, 0) / totalAttempts
          : 0;

        return {
          id: module.id,
          title: module.title,
          courseTitle: module.course.title,
          totalAttempts,
          completedCount,
          completionRate: totalAttempts > 0 ? (completedCount / totalAttempts) * 100 : 0,
          avgCompletion
        };
      });

      // Sort by completion rate
      const mostCompleted = [...moduleStats].sort((a, b) => b.completionRate - a.completionRate).slice(0, 10);
      const leastCompleted = [...moduleStats].sort((a, b) => a.completionRate - b.completionRate).slice(0, 10);

      response.completion = {
        mostCompleted,
        leastCompleted,
        allModules: moduleStats
      };
    }

    // Average time per module
    if (metric === 'all' || metric === 'timeSpent') {
      const modules = await prisma.module.findMany({
        where: { isPublished: true },
        include: {
          course: true,
          progress: {
            where: {
              lastAccessed: {
                gte: startDate,
                lte: endDate
              }
            }
          }
        }
      });

      const timeStats = modules.map(module => {
        const totalTime = module.progress.reduce((sum, p) => sum + p.timeSpent, 0);
        const avgTime = module.progress.length > 0 ? totalTime / module.progress.length : 0;
        const estimatedVsActual = module.estimatedMinutes > 0
          ? ((avgTime / 60) / module.estimatedMinutes) * 100
          : 0;

        return {
          id: module.id,
          title: module.title,
          courseTitle: module.course.title,
          estimatedMinutes: module.estimatedMinutes,
          avgTimeMinutes: avgTime / 60,
          totalTimeHours: totalTime / 3600,
          userCount: module.progress.length,
          estimatedVsActual
        };
      });

      // Sort by average time
      response.timeSpent = timeStats.sort((a, b) => b.avgTimeMinutes - a.avgTimeMinutes);
    }

    // Assessment pass rates
    if (metric === 'all' || metric === 'assessments') {
      const assessments = await prisma.assessment.findMany({
        where: { isPublished: true },
        include: {
          module: {
            include: {
              course: true
            }
          },
          userAssessments: true
        }
      });

      const assessmentStats = assessments.map(assessment => {
        const totalAttempts = assessment.userAssessments.length;
        const passedCount = assessment.userAssessments.filter(ua => ua.passed).length;
        const avgScore = totalAttempts > 0
          ? assessment.userAssessments.reduce((sum, ua) => sum + ua.score, 0) / totalAttempts
          : 0;
        const avgAttempts = totalAttempts > 0
          ? assessment.userAssessments.reduce((sum, ua) => sum + ua.attempts, 0) / totalAttempts
          : 0;

        return {
          id: assessment.id,
          title: assessment.title,
          moduleTitle: assessment.module.title,
          courseTitle: assessment.module.course.title,
          passingScore: assessment.passingScore,
          totalAttempts,
          passedCount,
          passRate: totalAttempts > 0 ? (passedCount / totalAttempts) * 100 : 0,
          avgScore,
          avgAttempts
        };
      });

      // Sort by pass rate
      const highestPassRate = [...assessmentStats].sort((a, b) => b.passRate - a.passRate).slice(0, 10);
      const lowestPassRate = [...assessmentStats].sort((a, b) => a.passRate - b.passRate).slice(0, 10);

      response.assessments = {
        highestPassRate,
        lowestPassRate,
        allAssessments: assessmentStats
      };
    }

    // Simulator usage stats
    if (metric === 'all' || metric === 'simulator') {
      const simulatorUsage = await prisma.simulatorUsage.groupBy({
        by: ['simulatorType'],
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        },
        _count: true,
        _avg: {
          duration: true,
          score: true
        },
        _sum: {
          duration: true
        }
      });

      const totalSessions = await prisma.simulatorUsage.count({
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        }
      });

      const completedSessions = await prisma.simulatorUsage.count({
        where: {
          completed: true,
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        }
      });

      // Daily usage trend
      const dailyUsage = [];
      for (let i = 29; i >= 0; i--) {
        const date = subDays(new Date(), i);
        const count = await prisma.simulatorUsage.count({
          where: {
            createdAt: {
              gte: startOfDay(date),
              lte: endOfDay(date)
            }
          }
        });
        dailyUsage.push({
          date: format(date, 'MMM dd'),
          count
        });
      }

      response.simulator = {
        byType: simulatorUsage.map(usage => ({
          type: usage.simulatorType,
          sessions: usage._count,
          avgDurationMinutes: (usage._avg.duration || 0) / 60,
          avgScore: usage._avg.score || 0,
          totalHours: (usage._sum.duration || 0) / 3600
        })),
        totalSessions,
        completedSessions,
        completionRate: totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0,
        dailyUsage
      };
    }

    // Content bottleneck identification
    if (metric === 'all' || metric === 'bottlenecks') {
      // Find modules where users frequently stop (low completion + high dropout)
      const modules = await prisma.module.findMany({
        where: { isPublished: true },
        include: {
          course: true,
          progress: true
        },
        orderBy: { orderIndex: 'asc' }
      });

      const bottlenecks = modules.map(module => {
        const stoppedUsers = module.progress.filter(
          p => p.completionPercentage > 0 && p.completionPercentage < 50
        ).length;
        const totalUsers = module.progress.length;
        const dropoffRate = totalUsers > 0 ? (stoppedUsers / totalUsers) * 100 : 0;

        // Calculate average time before abandonment
        const abandonedProgress = module.progress.filter(
          p => p.completionPercentage > 0 && p.completionPercentage < 100
        );
        const avgTimeBeforeAbandon = abandonedProgress.length > 0
          ? abandonedProgress.reduce((sum, p) => sum + p.timeSpent, 0) / abandonedProgress.length / 60
          : 0;

        return {
          id: module.id,
          title: module.title,
          courseTitle: module.course.title,
          orderIndex: module.orderIndex,
          totalUsers,
          stoppedUsers,
          dropoffRate,
          avgTimeBeforeAbandonMinutes: avgTimeBeforeAbandon,
          severity: dropoffRate > 50 ? 'high' : dropoffRate > 25 ? 'medium' : 'low'
        };
      });

      // Sort by dropoff rate
      response.bottlenecks = bottlenecks
        .filter(b => b.totalUsers > 0)
        .sort((a, b) => b.dropoffRate - a.dropoffRate)
        .slice(0, 15);
    }

    // Course overview
    if (metric === 'all' || metric === 'courses') {
      const courses = await prisma.course.findMany({
        where: { isPublished: true },
        include: {
          modules: {
            include: {
              progress: true,
              assessments: {
                include: {
                  userAssessments: true
                }
              }
            }
          }
        }
      });

      const courseStats = courses.map(course => {
        const moduleCount = course.modules.length;
        const totalEnrollments = new Set(
          course.modules.flatMap(m => m.progress.map(p => p.userId))
        ).size;

        const completedModules = course.modules.flatMap(m =>
          m.progress.filter(p => p.completionPercentage === 100)
        ).length;

        const totalModuleProgress = course.modules.flatMap(m => m.progress).length;
        const avgCompletion = totalModuleProgress > 0
          ? completedModules / totalModuleProgress * 100
          : 0;

        const totalTime = course.modules.reduce((sum, m) =>
          sum + m.progress.reduce((s, p) => s + p.timeSpent, 0), 0
        );

        return {
          id: course.id,
          title: course.title,
          category: course.category,
          moduleCount,
          totalEnrollments,
          avgCompletion,
          totalTimeHours: totalTime / 3600
        };
      });

      response.courses = courseStats.sort((a, b) => b.totalEnrollments - a.totalEnrollments);
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('Content analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch content analytics' }, { status: 500 });
  }
}
