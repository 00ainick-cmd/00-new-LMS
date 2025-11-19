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

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (user?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { code, percentOff, duration, durationMonths, maxRedemptions } =
      await request.json()

    if (!code || !percentOff) {
      return NextResponse.json(
        { error: 'Code and percentage required' },
        { status: 400 }
      )
    }

    // Create coupon in Stripe
    const stripeCoupon = await stripe.coupons.create({
      percent_off: percentOff,
      duration: duration as 'once' | 'repeating' | 'forever',
      duration_in_months: duration === 'repeating' ? durationMonths : undefined,
      max_redemptions: maxRedemptions || undefined,
      id: code.toUpperCase(),
    })

    // Store in database
    await prisma.coupon.create({
      data: {
        code: code.toUpperCase(),
        stripeCouponId: stripeCoupon.id,
        percentOff,
        duration,
        durationMonths: duration === 'repeating' ? durationMonths : undefined,
        maxRedemptions: maxRedemptions || undefined,
      },
    })

    return NextResponse.json({ success: true, coupon: stripeCoupon })
  } catch (error) {
    console.error('Error creating coupon:', error)
    return NextResponse.json(
      { error: 'Failed to create coupon' },
      { status: 500 }
    )
  }
}
