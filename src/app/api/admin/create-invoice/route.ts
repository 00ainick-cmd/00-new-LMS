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

    const { customerId, amount, description } = await request.json()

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

    // Create invoice item
    await stripe.invoiceItems.create({
      customer: user.stripeCustomerId,
      amount,
      currency: 'usd',
      description: description || 'Additional charge',
    })

    // Create and finalize invoice
    const invoice = await stripe.invoices.create({
      customer: user.stripeCustomerId,
      auto_advance: true,
      collection_method: 'send_invoice',
      days_until_due: 7,
    })

    // Finalize the invoice
    await stripe.invoices.finalizeInvoice(invoice.id)

    // Send the invoice
    await stripe.invoices.sendInvoice(invoice.id)

    return NextResponse.json({ success: true, invoice })
  } catch (error) {
    console.error('Error creating invoice:', error)
    return NextResponse.json(
      { error: 'Failed to create invoice' },
      { status: 500 }
    )
  }
}
