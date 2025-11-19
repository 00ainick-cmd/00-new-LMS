import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  subDays,
  subMonths,
  format,
  eachDayOfInterval,
  differenceInDays
} from 'date-fns';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const metric = searchParams.get('metric') || 'all';
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const period = searchParams.get('period') || 'daily'; // daily, weekly, monthly

    const startDate = dateFrom ? new Date(dateFrom) : subMonths(new Date(), 1);
    const endDate = dateTo ? new Date(dateTo) : new Date();

    const response: Record<string, unknown> = {};

    // Active users metrics
    if (metric === 'all' || metric === 'active') {
      const [daily, weekly, monthly] = await Promise.all([
        prisma.user.count({
          where: {
            lastLoginAt: {
              gte: startOfDay(new Date()),
              lte: endOfDay(new Date())
            }
          }
        }),
        prisma.user.count({
          where: {
            lastLoginAt: {
              gte: startOfWeek(new Date()),
              lte: endOfWeek(new Date())
            }
          }
        }),
        prisma.user.count({
          where: {
            lastLoginAt: {
              gte: startOfMonth(new Date()),
              lte: endOfMonth(new Date())
            }
          }
        })
      ]);

      response.activeUsers = { daily, weekly, monthly };
    }

    // Registration trends
    if (metric === 'all' || metric === 'registrations') {
      const days = eachDayOfInterval({ start: startDate, end: endDate });
      const trends = await Promise.all(
        days.map(async (date) => {
          const count = await prisma.user.count({
            where: {
              createdAt: {
                gte: startOfDay(date),
                lte: endOfDay(date)
              }
            }
          });
          return {
            date: format(date, 'MMM dd'),
            fullDate: format(date, 'yyyy-MM-dd'),
            count
          };
        })
      );
      response.registrationTrends = trends;
    }

    // Engagement rates
    if (metric === 'all' || metric === 'engagement') {
      const totalUsers = await prisma.user.count();
      const usersWithProgress = await prisma.userProgress.groupBy({
        by: ['userId'],
        where: {
          lastAccessed: {
            gte: startDate,
            lte: endDate
          }
        }
      });

      const avgTimeSpent = await prisma.userProgress.aggregate({
        where: {
          lastAccessed: {
            gte: startDate,
            lte: endDate
          }
        },
        _avg: { timeSpent: true },
        _sum: { timeSpent: true }
      });

      const avgCompletion = await prisma.userProgress.aggregate({
        _avg: { completionPercentage: true }
      });

      response.engagement = {
        activeRate: totalUsers > 0 ? (usersWithProgress.length / totalUsers) * 100 : 0,
        avgTimeSpentMinutes: (avgTimeSpent._avg.timeSpent || 0) / 60,
        totalTimeSpentHours: (avgTimeSpent._sum.timeSpent || 0) / 3600,
        avgCompletionRate: avgCompletion._avg.completionPercentage || 0
      };
    }

    // Dropout analysis
    if (metric === 'all' || metric === 'dropout') {
      const thirtyDaysAgo = subDays(new Date(), 30);
      const sixtyDaysAgo = subDays(new Date(), 60);
      const ninetyDaysAgo = subDays(new Date(), 90);

      // Users who haven't logged in
      const [inactive30, inactive60, inactive90, totalUsers] = await Promise.all([
        prisma.user.count({
          where: {
            OR: [
              { lastLoginAt: { lt: thirtyDaysAgo } },
              { lastLoginAt: null }
            ]
          }
        }),
        prisma.user.count({
          where: {
            OR: [
              { lastLoginAt: { lt: sixtyDaysAgo } },
              { lastLoginAt: null }
            ]
          }
        }),
        prisma.user.count({
          where: {
            OR: [
              { lastLoginAt: { lt: ninetyDaysAgo } },
              { lastLoginAt: null }
            ]
          }
        }),
        prisma.user.count()
      ]);

      // Users with incomplete progress (started but didn't finish)
      const incompleteUsers = await prisma.user.findMany({
        where: {
          progress: {
            some: {
              completionPercentage: {
                gt: 0,
                lt: 100
              }
            }
          }
        },
        include: {
          progress: {
            where: {
              completionPercentage: {
                gt: 0,
                lt: 100
              }
            },
            include: {
              module: true
            }
          }
        }
      });

      // Identify bottleneck modules (where users drop off)
      const dropoffModules = await prisma.userProgress.groupBy({
        by: ['moduleId'],
        where: {
          completionPercentage: {
            gt: 0,
            lt: 50
          }
        },
        _count: true,
        orderBy: {
          _count: {
            moduleId: 'desc'
          }
        },
        take: 10
      });

      response.dropout = {
        inactiveUsers: {
          thirtyDays: inactive30,
          sixtyDays: inactive60,
          ninetyDays: inactive90,
          thirtyDaysRate: totalUsers > 0 ? (inactive30 / totalUsers) * 100 : 0,
          sixtyDaysRate: totalUsers > 0 ? (inactive60 / totalUsers) * 100 : 0,
          ninetyDaysRate: totalUsers > 0 ? (inactive90 / totalUsers) * 100 : 0
        },
        incompleteCount: incompleteUsers.length,
        dropoffModules
      };
    }

    // Geographic distribution
    if (metric === 'all' || metric === 'geographic') {
      const distribution = await prisma.user.groupBy({
        by: ['country'],
        _count: true,
        orderBy: {
          _count: {
            country: 'desc'
          }
        }
      });

      const total = distribution.reduce((sum, item) => sum + item._count, 0);

      response.geographic = distribution.map(item => ({
        country: item.country || 'Unknown',
        count: item._count,
        percentage: total > 0 ? (item._count / total) * 100 : 0
      }));
    }

    // User list with drill-down data
    if (metric === 'userList') {
      const page = parseInt(searchParams.get('page') || '1');
      const limit = parseInt(searchParams.get('limit') || '20');
      const skip = (page - 1) * limit;

      const [users, total] = await Promise.all([
        prisma.user.findMany({
          skip,
          take: limit,
          include: {
            company: true,
            progress: {
              include: {
                module: true
              }
            },
            badges: true,
            subscription: true
          },
          orderBy: { createdAt: 'desc' }
        }),
        prisma.user.count()
      ]);

      response.users = users.map(user => ({
        id: user.id,
        email: user.email,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
        role: user.role,
        company: user.company?.name || 'Individual',
        country: user.country || 'Unknown',
        lastLogin: user.lastLoginAt,
        createdAt: user.createdAt,
        modulesCompleted: user.progress.filter(p => p.completionPercentage === 100).length,
        totalTimeSpent: user.progress.reduce((sum, p) => sum + p.timeSpent, 0),
        badgeCount: user.badges.length,
        subscription: user.subscription?.plan || 'FREE'
      }));

      response.pagination = {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      };
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('User analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch user analytics' }, { status: 500 });
  }
}
