import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const adminUser = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (adminUser?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { customerId, amount, reason } = await request.json()

    if (!customerId || !amount) {
      return NextResponse.json(
        { error: 'Customer ID and amount required' },
        { status: 400 }
      )
    }

    // Get user's Stripe customer ID
    const user = await prisma.user.findUnique({
      where: { id: customerId },
    })

    if (!user?.stripeCustomerId) {
      return NextResponse.json(
        { error: 'Customer not found in Stripe' },
        { status: 404 }
      )
    }

    // Get the latest charge for this customer
    const charges = await stripe.charges.list({
      customer: user.stripeCustomerId,
      limit: 1,
    })

    if (charges.data.length === 0) {
      return NextResponse.json(
        { error: 'No charges found for this customer' },
        { status: 404 }
      )
    }

    // Create refund
    const refund = await stripe.refunds.create({
      charge: charges.data[0].id,
      amount,
      reason: 'requested_by_customer',
      metadata: {
        admin_reason: reason || 'Admin initiated refund',
        admin_email: session.user.email,
      },
    })

    return NextResponse.json({ success: true, refund })
  } catch (error) {
    console.error('Error processing refund:', error)
    return NextResponse.json(
      { error: 'Failed to process refund' },
      { status: 500 }
    )
  }
}
