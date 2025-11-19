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

    const { customerId } = await request.json()

    if (!customerId) {
      return NextResponse.json(
        { error: 'Customer ID required' },
        { status: 400 }
      )
    }

    // Get user's Stripe customer ID
    const user = await prisma.user.findUnique({
      where: { id: customerId },
      include: { subscription: true },
    })

    if (!user?.stripeCustomerId) {
      return NextResponse.json(
        { error: 'Customer not found in Stripe' },
        { status: 404 }
      )
    }

    // Get open invoices for this customer
    const invoices = await stripe.invoices.list({
      customer: user.stripeCustomerId,
      status: 'open',
      limit: 1,
    })

    if (invoices.data.length === 0) {
      return NextResponse.json(
        { error: 'No open invoices found' },
        { status: 404 }
      )
    }

    // Attempt to pay the invoice
    const invoice = await stripe.invoices.pay(invoices.data[0].id)

    if (invoice.status === 'paid') {
      // Update subscription status
      if (user.subscription) {
        await prisma.subscription.update({
          where: { id: user.subscription.id },
          data: { status: 'ACTIVE' },
        })
      }

      return NextResponse.json({ success: true, invoice })
    } else {
      return NextResponse.json(
        { error: 'Payment retry failed' },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error('Error retrying payment:', error)
    return NextResponse.json(
      { error: 'Failed to retry payment' },
      { status: 500 }
    )
  }
}
