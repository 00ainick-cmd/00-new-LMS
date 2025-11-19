import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { NotificationService } from '@/lib/services/notification-service'
import { EmailService } from '@/lib/services/email-service'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const broadcasts = await prisma.broadcast.findMany({
      orderBy: { createdAt: 'desc' },
      include: { analytics: true },
    })

    return NextResponse.json(broadcasts)
  } catch (error) {
    console.error('Failed to fetch broadcasts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch broadcasts' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { title, message, targetGroups, scheduledFor, sendNow } = body

    const broadcast = await prisma.broadcast.create({
      data: {
        title,
        message,
        targetGroups: targetGroups || ['ALL'],
        scheduledFor: scheduledFor ? new Date(scheduledFor) : null,
        status: sendNow ? 'SENT' : scheduledFor ? 'SCHEDULED' : 'DRAFT',
        createdById: session.user.id,
      },
    })

    // Create analytics record
    await prisma.broadcastAnalytics.create({
      data: { broadcastId: broadcast.id },
    })

    // If sending now, send to users
    if (sendNow) {
      const users = await getTargetUsers(targetGroups || ['ALL'])

      // Send notifications and emails
      for (const user of users) {
        await NotificationService.createAnnouncementNotification(
          user.id,
          title,
          message,
          broadcast.id
        )

        if (user.email && user.notificationPrefs?.adminAnnouncements !== false) {
          await EmailService.sendBroadcastEmail(
            user.email,
            user.name || 'User',
            title,
            message
          )
        }
      }

      // Update analytics
      await prisma.broadcastAnalytics.update({
        where: { broadcastId: broadcast.id },
        data: { totalSent: users.length },
      })

      // Update broadcast
      await prisma.broadcast.update({
        where: { id: broadcast.id },
        data: { sentAt: new Date() },
      })
    }

    return NextResponse.json(broadcast)
  } catch (error) {
    console.error('Failed to create broadcast:', error)
    return NextResponse.json(
      { error: 'Failed to create broadcast' },
      { status: 500 }
    )
  }
}

async function getTargetUsers(targetGroups: string[]) {
  if (targetGroups.includes('ALL')) {
    return prisma.user.findMany({
      include: { notificationPrefs: true },
    })
  }

  return prisma.user.findMany({
    where: {
      role: { in: targetGroups as any },
    },
    include: { notificationPrefs: true },
  })
}
