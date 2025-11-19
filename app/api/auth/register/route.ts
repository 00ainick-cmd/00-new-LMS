import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { EmailService } from '@/lib/services/email-service'
import { NotificationService } from '@/lib/services/notification-service'

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    })

    // Create default notification preferences
    await prisma.notificationPreferences.create({
      data: { userId: user.id },
    })

    // Send welcome email
    await EmailService.sendWelcomeEmail(user.id)

    // Create welcome notification
    await NotificationService.create(
      user.id,
      'WELCOME',
      'Welcome to Retro Learning Arcade!',
      'Your account has been created. Start your learning journey now!',
      '/dashboard'
    )

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    )
  }
}
