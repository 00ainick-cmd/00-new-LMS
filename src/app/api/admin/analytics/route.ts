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
  format
} from 'date-fns';

// Main analytics endpoint - returns overview data
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const metric = searchParams.get('metric') || 'overview';

    const startDate = dateFrom ? new Date(dateFrom) : subMonths(new Date(), 1);
    const endDate = dateTo ? new Date(dateTo) : new Date();

    if (metric === 'overview') {
      // Get overview metrics
      const [
        totalUsers,
        activeUsersToday,
        activeUsersWeek,
        activeUsersMonth,
        totalCourses,
        totalModules,
        totalRevenue,
        newUsersToday,
        completionRate
      ] = await Promise.all([
        // Total users
        prisma.user.count(),

        // Active users today (based on lastLoginAt)
        prisma.user.count({
          where: {
            lastLoginAt: {
              gte: startOfDay(new Date()),
              lte: endOfDay(new Date())
            }
          }
        }),

        // Active users this week
        prisma.user.count({
          where: {
            lastLoginAt: {
              gte: startOfWeek(new Date()),
              lte: endOfWeek(new Date())
            }
          }
        }),

        // Active users this month
        prisma.user.count({
          where: {
            lastLoginAt: {
              gte: startOfMonth(new Date()),
              lte: endOfMonth(new Date())
            }
          }
        }),

        // Total courses
        prisma.course.count({ where: { isPublished: true } }),

        // Total modules
        prisma.module.count({ where: { isPublished: true } }),

        // Total revenue
        prisma.payment.aggregate({
          where: {
            status: 'COMPLETED',
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          },
          _sum: { amount: true }
        }),

        // New users today
        prisma.user.count({
          where: {
            createdAt: {
              gte: startOfDay(new Date()),
              lte: endOfDay(new Date())
            }
          }
        }),

        // Average completion rate
        prisma.userProgress.aggregate({
          _avg: { completionPercentage: true }
        })
      ]);

      // Get registration trends (last 30 days)
      const registrationTrends = await getRegistrationTrends(30);

      // Get revenue trends
      const revenueTrends = await getRevenueTrends(startDate, endDate);

      return NextResponse.json({
        overview: {
          totalUsers,
          activeUsersToday,
          activeUsersWeek,
          activeUsersMonth,
          totalCourses,
          totalModules,
          totalRevenue: totalRevenue._sum.amount || 0,
          newUsersToday,
          avgCompletionRate: completionRate._avg.completionPercentage || 0
        },
        registrationTrends,
        revenueTrends
      });
    }

    return NextResponse.json({ error: 'Invalid metric' }, { status: 400 });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}

// Helper functions
async function getRegistrationTrends(days: number) {
  const trends = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(today, i);
    const count = await prisma.user.count({
      where: {
        createdAt: {
          gte: startOfDay(date),
          lte: endOfDay(date)
        }
      }
    });

    trends.push({
      date: format(date, 'MMM dd'),
      count
    });
  }

  return trends;
}

async function getRevenueTrends(startDate: Date, endDate: Date) {
  const payments = await prisma.payment.findMany({
    where: {
      status: 'COMPLETED',
      createdAt: {
        gte: startDate,
        lte: endDate
      }
    },
    select: {
      amount: true,
      createdAt: true
    },
    orderBy: { createdAt: 'asc' }
  });

  // Group by date
  const grouped = payments.reduce((acc, payment) => {
    const date = format(payment.createdAt, 'MMM dd');
    if (!acc[date]) {
      acc[date] = 0;
    }
    acc[date] += payment.amount;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(grouped).map(([date, amount]) => ({
    date,
    amount
  }));
}
