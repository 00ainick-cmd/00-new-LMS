import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  subDays,
  subMonths,
  startOfMonth,
  endOfMonth,
  format,
  startOfDay,
  endOfDay,
  eachMonthOfInterval,
  eachDayOfInterval
} from 'date-fns';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const metric = searchParams.get('metric') || 'all';
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    const startDate = dateFrom ? new Date(dateFrom) : subMonths(new Date(), 12);
    const endDate = dateTo ? new Date(dateTo) : new Date();

    const response: Record<string, unknown> = {};

    // MRR/ARR tracking
    if (metric === 'all' || metric === 'mrr') {
      // Get all active subscriptions
      const activeSubscriptions = await prisma.subscription.findMany({
        where: {
          status: 'ACTIVE'
        },
        include: {
          company: true
        }
      });

      // Calculate MRR
      const mrr = activeSubscriptions.reduce((sum, sub) => {
        if (sub.billingCycle === 'yearly') {
          return sum + (sub.monthlyAmount / 12);
        }
        return sum + sub.monthlyAmount;
      }, 0);

      const arr = mrr * 12;

      // MRR by plan
      const mrrByPlan = activeSubscriptions.reduce((acc, sub) => {
        const plan = sub.plan;
        const amount = sub.billingCycle === 'yearly' ? sub.monthlyAmount / 12 : sub.monthlyAmount;
        if (!acc[plan]) {
          acc[plan] = { count: 0, mrr: 0 };
        }
        acc[plan].count += 1;
        acc[plan].mrr += amount;
        return acc;
      }, {} as Record<string, { count: number; mrr: number }>);

      // Historical MRR trend (last 12 months)
      const months = eachMonthOfInterval({ start: subMonths(new Date(), 11), end: new Date() });
      const mrrTrend = await Promise.all(
        months.map(async (month) => {
          const subscriptions = await prisma.subscription.findMany({
            where: {
              status: 'ACTIVE',
              startDate: { lte: endOfMonth(month) },
              OR: [
                { endDate: null },
                { endDate: { gte: startOfMonth(month) } }
              ]
            }
          });

          const monthMrr = subscriptions.reduce((sum, sub) => {
            const amount = sub.billingCycle === 'yearly' ? sub.monthlyAmount / 12 : sub.monthlyAmount;
            return sum + amount;
          }, 0);

          return {
            month: format(month, 'MMM yyyy'),
            mrr: monthMrr
          };
        })
      );

      response.mrr = {
        current: mrr,
        arr,
        byPlan: mrrByPlan,
        trend: mrrTrend
      };
    }

    // Subscription churn rate
    if (metric === 'all' || metric === 'churn') {
      const currentMonth = new Date();
      const lastMonth = subMonths(currentMonth, 1);

      // Subscriptions at start of period
      const subscriptionsAtStart = await prisma.subscription.count({
        where: {
          status: 'ACTIVE',
          startDate: { lte: startOfMonth(lastMonth) }
        }
      });

      // Churned subscriptions this month
      const churned = await prisma.subscription.count({
        where: {
          status: 'CANCELLED',
          cancelledAt: {
            gte: startOfMonth(currentMonth),
            lte: endOfMonth(currentMonth)
          }
        }
      });

      const churnRate = subscriptionsAtStart > 0
        ? (churned / subscriptionsAtStart) * 100
        : 0;

      // Churn trend (last 6 months)
      const churnTrend = [];
      for (let i = 5; i >= 0; i--) {
        const month = subMonths(new Date(), i);
        const startCount = await prisma.subscription.count({
          where: {
            status: 'ACTIVE',
            startDate: { lte: startOfMonth(month) }
          }
        });

        const monthChurned = await prisma.subscription.count({
          where: {
            status: 'CANCELLED',
            cancelledAt: {
              gte: startOfMonth(month),
              lte: endOfMonth(month)
            }
          }
        });

        churnTrend.push({
          month: format(month, 'MMM yyyy'),
          churnRate: startCount > 0 ? (monthChurned / startCount) * 100 : 0,
          churned: monthChurned
        });
      }

      // Churn reasons (from cancelled subscriptions)
      const recentChurns = await prisma.subscription.findMany({
        where: {
          status: 'CANCELLED',
          cancelledAt: {
            gte: subMonths(new Date(), 3)
          }
        },
        include: {
          user: true
        }
      });

      response.churn = {
        currentRate: churnRate,
        churned,
        trend: churnTrend,
        recentChurns: recentChurns.length
      };
    }

    // Payment failure tracking
    if (metric === 'all' || metric === 'failures') {
      const failedPayments = await prisma.payment.findMany({
        where: {
          status: 'FAILED',
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        },
        include: {
          user: true,
          company: true
        },
        orderBy: { createdAt: 'desc' }
      });

      const totalPayments = await prisma.payment.count({
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        }
      });

      // Group by failure reason
      const failureReasons = failedPayments.reduce((acc, payment) => {
        const reason = payment.failureReason || 'Unknown';
        if (!acc[reason]) {
          acc[reason] = { count: 0, amount: 0 };
        }
        acc[reason].count += 1;
        acc[reason].amount += payment.amount;
        return acc;
      }, {} as Record<string, { count: number; amount: number }>);

      // Daily failure trend
      const days = eachDayOfInterval({ start: subDays(new Date(), 29), end: new Date() });
      const failureTrend = await Promise.all(
        days.map(async (day) => {
          const failed = await prisma.payment.count({
            where: {
              status: 'FAILED',
              createdAt: {
                gte: startOfDay(day),
                lte: endOfDay(day)
              }
            }
          });
          return {
            date: format(day, 'MMM dd'),
            failed
          };
        })
      );

      response.failures = {
        total: failedPayments.length,
        totalAmount: failedPayments.reduce((sum, p) => sum + p.amount, 0),
        failureRate: totalPayments > 0 ? (failedPayments.length / totalPayments) * 100 : 0,
        byReason: failureReasons,
        trend: failureTrend,
        recentFailures: failedPayments.slice(0, 20).map(p => ({
          id: p.id,
          amount: p.amount,
          reason: p.failureReason,
          user: p.user.email,
          company: p.company?.name || 'Individual',
          date: p.createdAt
        }))
      };
    }

    // Coupon usage
    if (metric === 'all' || metric === 'coupons') {
      const coupons = await prisma.coupon.findMany({
        include: {
          payments: {
            where: {
              status: 'COMPLETED'
            }
          }
        }
      });

      const couponStats = coupons.map(coupon => {
        const totalDiscountGiven = coupon.payments.reduce((sum, p) => sum + p.discountAmount, 0);
        const totalRevenue = coupon.payments.reduce((sum, p) => sum + p.amount, 0);

        return {
          id: coupon.id,
          code: coupon.code,
          description: coupon.description,
          discountPercent: coupon.discountPercent,
          discountAmount: coupon.discountAmount,
          usedCount: coupon.usedCount,
          maxUses: coupon.maxUses,
          isActive: coupon.isActive,
          totalDiscountGiven,
          totalRevenue,
          validUntil: coupon.validUntil
        };
      });

      // Most used coupons
      const mostUsed = [...couponStats].sort((a, b) => b.usedCount - a.usedCount).slice(0, 10);

      // Total discount given
      const totalDiscount = couponStats.reduce((sum, c) => sum + c.totalDiscountGiven, 0);

      response.coupons = {
        total: coupons.length,
        active: coupons.filter(c => c.isActive).length,
        totalDiscountGiven: totalDiscount,
        mostUsed,
        allCoupons: couponStats
      };
    }

    // Revenue by company/individual
    if (metric === 'all' || metric === 'bySource') {
      const companyRevenue = await prisma.payment.groupBy({
        by: ['companyId'],
        where: {
          status: 'COMPLETED',
          companyId: { not: null },
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        },
        _sum: { amount: true },
        _count: true
      });

      // Get company details
      const companyIds = companyRevenue.map(c => c.companyId).filter(Boolean) as string[];
      const companies = await prisma.company.findMany({
        where: { id: { in: companyIds } }
      });

      const companyMap = new Map(companies.map(c => [c.id, c]));

      const companyStats = companyRevenue.map(cr => ({
        companyId: cr.companyId,
        companyName: cr.companyId ? companyMap.get(cr.companyId)?.name || 'Unknown' : 'Unknown',
        revenue: cr._sum.amount || 0,
        transactions: cr._count
      })).sort((a, b) => b.revenue - a.revenue);

      // Individual revenue
      const individualRevenue = await prisma.payment.aggregate({
        where: {
          status: 'COMPLETED',
          companyId: null,
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        },
        _sum: { amount: true },
        _count: true
      });

      // Top individual payers
      const topIndividuals = await prisma.payment.groupBy({
        by: ['userId'],
        where: {
          status: 'COMPLETED',
          companyId: null,
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        },
        _sum: { amount: true },
        _count: true,
        orderBy: {
          _sum: {
            amount: 'desc'
          }
        },
        take: 10
      });

      // Get user details
      const userIds = topIndividuals.map(u => u.userId);
      const users = await prisma.user.findMany({
        where: { id: { in: userIds } }
      });
      const userMap = new Map(users.map(u => [u.id, u]));

      response.bySource = {
        companies: {
          total: companyRevenue.reduce((sum, c) => sum + (c._sum.amount || 0), 0),
          count: companyRevenue.length,
          top: companyStats.slice(0, 10)
        },
        individuals: {
          total: individualRevenue._sum.amount || 0,
          count: individualRevenue._count,
          top: topIndividuals.map(u => ({
            userId: u.userId,
            email: userMap.get(u.userId)?.email || 'Unknown',
            name: userMap.get(u.userId)
              ? `${userMap.get(u.userId)!.firstName || ''} ${userMap.get(u.userId)!.lastName || ''}`.trim() || userMap.get(u.userId)!.email
              : 'Unknown',
            revenue: u._sum.amount || 0,
            transactions: u._count
          }))
        }
      };
    }

    // Overall revenue stats
    if (metric === 'all' || metric === 'overview') {
      const [totalRevenue, avgTransaction, transactionCount] = await Promise.all([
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
        prisma.payment.aggregate({
          where: {
            status: 'COMPLETED',
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          },
          _avg: { amount: true }
        }),
        prisma.payment.count({
          where: {
            status: 'COMPLETED',
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          }
        })
      ]);

      // Daily revenue trend
      const days = eachDayOfInterval({ start: subDays(new Date(), 29), end: new Date() });
      const revenueTrend = await Promise.all(
        days.map(async (day) => {
          const dayRevenue = await prisma.payment.aggregate({
            where: {
              status: 'COMPLETED',
              createdAt: {
                gte: startOfDay(day),
                lte: endOfDay(day)
              }
            },
            _sum: { amount: true }
          });
          return {
            date: format(day, 'MMM dd'),
            revenue: dayRevenue._sum.amount || 0
          };
        })
      );

      response.overview = {
        totalRevenue: totalRevenue._sum.amount || 0,
        avgTransaction: avgTransaction._avg.amount || 0,
        transactionCount,
        trend: revenueTrend
      };
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('Revenue analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch revenue analytics' }, { status: 500 });
  }
}
