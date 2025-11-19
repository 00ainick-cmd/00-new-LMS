import { NextResponse } from 'next/server'
import { stripe, PLANS, PlanType } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const {
      planKey,
      email,
      name,
      couponCode,
      companyName,
      taxId,
    } = await request.json()

    if (!planKey || !PLANS[planKey as PlanType]) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      )
    }

    const plan = PLANS[planKey as PlanType]
    const isTeamPlan = planKey.includes('TEAM') || planKey === 'ENTERPRISE'

    // Create or get customer
    let customer = await stripe.customers.list({
      email,
      limit: 1,
    })

    let customerId: string

    if (customer.data.length > 0) {
      customerId = customer.data[0].id
    } else {
      const newCustomer = await stripe.customers.create({
        email,
        name,
        metadata: {
          companyName: companyName || '',
          taxId: taxId || '',
        },
      })
      customerId = newCustomer.id
    }

    // Add tax ID if provided
    if (taxId && isTeamPlan) {
      try {
        await stripe.customers.createTaxId(customerId, {
          type: 'us_ein',
          value: taxId,
        })
      } catch (e) {
        // Tax ID might already exist or be invalid
        console.log('Tax ID creation failed:', e)
      }
    }

    // Prepare subscription data
    const subscriptionData: any = {
      customer: customerId,
      items: [{ price: plan.priceId }],
      payment_behavior: 'default_incomplete',
      payment_settings: {
        save_default_payment_method: 'on_subscription',
      },
      expand: ['latest_invoice.payment_intent'],
      metadata: {
        planKey,
        companyName: companyName || '',
      },
    }

    // Apply coupon if provided
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: couponCode },
      })

      if (coupon && coupon.active) {
        subscriptionData.coupon = coupon.stripeCouponId
      }
    }

    // Enable automatic tax
    subscriptionData.automatic_tax = { enabled: true }

    // Create subscription
    const subscription = await stripe.subscriptions.create(subscriptionData)

    const invoice = subscription.latest_invoice as any
    const paymentIntent = invoice?.payment_intent as any

    // Create or update user in database
    let user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name,
          stripeCustomerId: customerId,
        },
      })
    } else {
      await prisma.user.update({
        where: { email },
        data: { stripeCustomerId: customerId },
      })
    }

    // Create company if team plan
    if (isTeamPlan && companyName) {
      let company = await prisma.company.findUnique({
        where: { email },
      })

      if (!company) {
        company = await prisma.company.create({
          data: {
            name: companyName,
            email,
            taxId,
            stripeCustomerId: customerId,
          },
        })
      }

      await prisma.user.update({
        where: { email },
        data: { companyId: company.id },
      })
    }

    return NextResponse.json({
      subscriptionId: subscription.id,
      clientSecret: paymentIntent?.client_secret,
    })
  } catch (error) {
    console.error('Error creating subscription:', error)
    return NextResponse.json(
      { error: 'Failed to create subscription' },
      { status: 500 }
    )
  }
}
