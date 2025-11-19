import { NextResponse } from 'next/server'
import { stripe, PLANS, PlanType } from '@/lib/stripe'

export async function POST(request: Request) {
  try {
    const { planKey } = await request.json()

    if (!planKey || !PLANS[planKey as PlanType]) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      )
    }

    const plan = PLANS[planKey as PlanType]

    // Create a SetupIntent for subscription
    const setupIntent = await stripe.setupIntents.create({
      payment_method_types: ['card'],
      metadata: {
        planKey,
      },
    })

    return NextResponse.json({
      clientSecret: setupIntent.client_secret,
      plan: {
        name: plan.name,
        price: plan.price,
      },
    })
  } catch (error) {
    console.error('Error creating payment intent:', error)
    return NextResponse.json(
      { error: 'Failed to initialize payment' },
      { status: 500 }
    )
  }
}
