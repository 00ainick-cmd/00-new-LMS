import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { format, subMonths } from 'date-fns';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'users'; // users, content, revenue, all
    const exportFormat = searchParams.get('format') || 'json'; // json, csv
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    const startDate = dateFrom ? new Date(dateFrom) : subMonths(new Date(), 1);
    const endDate = dateTo ? new Date(dateTo) : new Date();

    let data: Record<string, unknown> = {};

    // Users data
    if (type === 'users' || type === 'all') {
      const users = await prisma.user.findMany({
        include: {
          company: true,
          progress: {
            include: {
              module: true
            }
          },
          badges: {
            include: {
              badge: true
            }
          },
          subscription: true,
          assessments: {
            include: {
              assessment: true
            }
          }
        },
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        }
      });

      data.users = users.map(user => ({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        company: user.company?.name || 'Individual',
        country: user.country || 'Unknown',
        subscriptionPlan: user.subscription?.plan || 'FREE',
        subscriptionStatus: user.subscription?.status || 'N/A',
        isActive: user.isActive,
        lastLogin: user.lastLoginAt ? format(user.lastLoginAt, 'yyyy-MM-dd HH:mm:ss') : 'Never',
        createdAt: format(user.createdAt, 'yyyy-MM-dd HH:mm:ss'),
        modulesCompleted: user.progress.filter(p => p.completionPercentage === 100).length,
        modulesInProgress: user.progress.filter(p => p.completionPercentage > 0 && p.completionPercentage < 100).length,
        totalTimeSpentMinutes: user.progress.reduce((sum, p) => sum + p.timeSpent, 0) / 60,
        badgesEarned: user.badges.length,
        totalPoints: user.badges.reduce((sum, b) => sum + b.pointsEarned, 0),
        assessmentsPassed: user.assessments.filter(a => a.passed).length,
        assessmentsFailed: user.assessments.filter(a => !a.passed && a.attempts > 0).length,
        avgAssessmentScore: user.assessments.length > 0
          ? user.assessments.reduce((sum, a) => sum + a.score, 0) / user.assessments.length
          : 0
      }));
    }

    // Content data
    if (type === 'content' || type === 'all') {
      const courses = await prisma.course.findMany({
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

      data.courses = courses.map(course => ({
        id: course.id,
        title: course.title,
        category: course.category,
        isPublished: course.isPublished,
        moduleCount: course.modules.length,
        totalEnrollments: new Set(course.modules.flatMap(m => m.progress.map(p => p.userId))).size,
        avgCompletion: course.modules.length > 0
          ? course.modules.reduce((sum, m) => {
              const moduleAvg = m.progress.length > 0
                ? m.progress.reduce((s, p) => s + p.completionPercentage, 0) / m.progress.length
                : 0;
              return sum + moduleAvg;
            }, 0) / course.modules.length
          : 0,
        totalTimeSpentHours: course.modules.reduce((sum, m) =>
          sum + m.progress.reduce((s, p) => s + p.timeSpent, 0), 0
        ) / 3600
      }));

      data.modules = courses.flatMap(course =>
        course.modules.map(module => ({
          id: module.id,
          courseTitle: course.title,
          title: module.title,
          estimatedMinutes: module.estimatedMinutes,
          isPublished: module.isPublished,
          totalAttempts: module.progress.length,
          completedCount: module.progress.filter(p => p.completionPercentage === 100).length,
          completionRate: module.progress.length > 0
            ? (module.progress.filter(p => p.completionPercentage === 100).length / module.progress.length) * 100
            : 0,
          avgTimeSpentMinutes: module.progress.length > 0
            ? module.progress.reduce((sum, p) => sum + p.timeSpent, 0) / module.progress.length / 60
            : 0
        }))
      );
    }

    // Revenue data
    if (type === 'revenue' || type === 'all') {
      const payments = await prisma.payment.findMany({
        include: {
          user: true,
          company: true,
          coupon: true
        },
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate
          }
        },
        orderBy: { createdAt: 'desc' }
      });

      data.payments = payments.map(payment => ({
        id: payment.id,
        userEmail: payment.user.email,
        userName: `${payment.user.firstName || ''} ${payment.user.lastName || ''}`.trim() || payment.user.email,
        company: payment.company?.name || 'Individual',
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        paymentMethod: payment.paymentMethod || 'Unknown',
        couponCode: payment.coupon?.code || 'None',
        discountAmount: payment.discountAmount,
        failureReason: payment.failureReason || 'N/A',
        date: format(payment.createdAt, 'yyyy-MM-dd HH:mm:ss')
      }));

      const subscriptions = await prisma.subscription.findMany({
        include: {
          user: true,
          company: true
        }
      });

      data.subscriptions = subscriptions.map(sub => ({
        id: sub.id,
        userEmail: sub.user.email,
        company: sub.company?.name || 'Individual',
        plan: sub.plan,
        status: sub.status,
        monthlyAmount: sub.monthlyAmount,
        billingCycle: sub.billingCycle,
        startDate: format(sub.startDate, 'yyyy-MM-dd'),
        endDate: sub.endDate ? format(sub.endDate, 'yyyy-MM-dd') : 'N/A',
        cancelledAt: sub.cancelledAt ? format(sub.cancelledAt, 'yyyy-MM-dd') : 'N/A'
      }));
    }

    // Convert to CSV if requested
    if (exportFormat === 'csv') {
      const csvData: Record<string, string> = {};

      for (const [key, items] of Object.entries(data)) {
        if (Array.isArray(items) && items.length > 0) {
          const headers = Object.keys(items[0]);
          const rows = items.map(item =>
            headers.map(header => {
              const value = (item as Record<string, unknown>)[header];
              // Escape quotes and wrap in quotes if contains comma
              const stringValue = String(value ?? '');
              if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
                return `"${stringValue.replace(/"/g, '""')}"`;
              }
              return stringValue;
            }).join(',')
          );

          csvData[key] = [headers.join(','), ...rows].join('\n');
        }
      }

      return NextResponse.json({
        format: 'csv',
        data: csvData,
        generated: format(new Date(), 'yyyy-MM-dd HH:mm:ss')
      });
    }

    return NextResponse.json({
      format: 'json',
      data,
      generated: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      dateRange: {
        from: format(startDate, 'yyyy-MM-dd'),
        to: format(endDate, 'yyyy-MM-dd')
      }
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Failed to export data' }, { status: 500 });
  }
}

// POST endpoint for scheduling reports
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, reportType, recipients, filters } = body;

    // Calculate next send date based on report type
    const now = new Date();
    let nextSendAt: Date;

    switch (reportType) {
      case 'daily':
        nextSendAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        break;
      case 'weekly':
        nextSendAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        break;
      case 'monthly':
        nextSendAt = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        break;
      default:
        return NextResponse.json({ error: 'Invalid report type' }, { status: 400 });
    }

    const schedule = await prisma.reportSchedule.create({
      data: {
        name,
        reportType,
        recipients,
        filters,
        nextSendAt,
        isActive: true
      }
    });

    return NextResponse.json(schedule);
  } catch (error) {
    console.error('Schedule creation error:', error);
    return NextResponse.json({ error: 'Failed to create schedule' }, { status: 500 });
  }
}

// GET schedules
export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    if (action === 'list') {
      const schedules = await prisma.reportSchedule.findMany({
        orderBy: { createdAt: 'desc' }
      });
      return NextResponse.json(schedules);
    }

    if (action === 'toggle') {
      const body = await request.json();
      const { id, isActive } = body;

      const updated = await prisma.reportSchedule.update({
        where: { id },
        data: { isActive }
      });

      return NextResponse.json(updated);
    }

    if (action === 'delete') {
      const body = await request.json();
      const { id } = body;

      await prisma.reportSchedule.delete({
        where: { id }
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Schedule update error:', error);
    return NextResponse.json({ error: 'Failed to update schedule' }, { status: 500 });
  }
}
