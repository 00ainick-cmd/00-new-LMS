import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check admin role
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (user?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Get all customers with subscriptions
    const users = await prisma.user.findMany({
      where: {
        subscription: {
          isNot: null,
        },
      },
      include: {
        subscription: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Get stats
    const totalRevenue = await prisma.invoice.aggregate({
      where: { status: 'PAID' },
      _sum: { amountPaid: true },
    })

    const activeSubscriptions = await prisma.subscription.count({
      where: { status: 'ACTIVE' },
    })

    const pastDueCount = await prisma.subscription.count({
      where: { status: 'PAST_DUE' },
    })

    const canceledThisMonth = await prisma.subscription.count({
      where: {
        status: 'CANCELED',
        updatedAt: {
          gte: new Date(new Date().setDate(1)), // First of current month
        },
      },
    })

    // Get failed payments (invoices that are open/uncollectible)
    const failedPayments = await prisma.invoice.findMany({
      where: {
        status: {
          in: ['OPEN', 'UNCOLLECTIBLE'],
        },
      },
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 10,
    })

    const customers = users.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name || '',
      plan: u.subscription?.plan || 'None',
      status: u.subscription?.status || 'None',
      amount: getPlanAmount(u.subscription?.plan || 'BASIC'),
      lastPayment: null,
    }))

    return NextResponse.json({
      customers,
      stats: {
        totalRevenue: totalRevenue._sum.amountPaid || 0,
        activeSubscriptions,
        pastDueCount,
        canceledThisMonth,
      },
      recentFailedPayments: failedPayments.map((p) => ({
        id: p.userId || p.id,
        email: p.user?.email || 'Unknown',
        amount: p.amountDue,
        date: p.createdAt.toISOString(),
      })),
    })
  } catch (error) {
    console.error('Error fetching admin billing data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch admin data' },
      { status: 500 }
    )
  }
}

function getPlanAmount(plan: string): number {
  const amounts: Record<string, number> = {
    BASIC: 2900,
    PRO: 4900,
    TEAM_5: 19900,
    TEAM_20: 69900,
    ENTERPRISE: 149900,
  }
  return amounts[plan] || 0
}
