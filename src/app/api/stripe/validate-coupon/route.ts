import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const { code } = await request.json()

    if (!code) {
      return NextResponse.json(
        { valid: false, error: 'Coupon code required' },
        { status: 400 }
      )
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    })

    if (!coupon) {
      return NextResponse.json({
        valid: false,
        error: 'Invalid coupon code',
      })
    }

    if (!coupon.active) {
      return NextResponse.json({
        valid: false,
        error: 'This coupon is no longer active',
      })
    }

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return NextResponse.json({
        valid: false,
        error: 'This coupon has expired',
      })
    }

    if (coupon.maxRedemptions && coupon.timesRedeemed >= coupon.maxRedemptions) {
      return NextResponse.json({
        valid: false,
        error: 'This coupon has reached its usage limit',
      })
    }

    return NextResponse.json({
      valid: true,
      discount: coupon.percentOff || Math.round((coupon.amountOff || 0) / 100),
      type: coupon.percentOff ? 'percent' : 'amount',
    })
  } catch (error) {
    console.error('Error validating coupon:', error)
    return NextResponse.json(
      { valid: false, error: 'Failed to validate coupon' },
      { status: 500 }
    )
  }
}
