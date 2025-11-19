import { resend, EMAIL_FROM } from '@/lib/resend'
import { prisma } from '@/lib/prisma'
import {
  welcomeEmailTemplate,
  badgeEarnedEmailTemplate,
  weeklyProgressEmailTemplate,
  passwordResetEmailTemplate,
  courseCompletionEmailTemplate,
} from '@/lib/email-templates'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export class EmailService {
  static async sendWelcomeEmail(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { notificationPrefs: true },
    })

    if (!user?.email) return

    const html = welcomeEmailTemplate(user.name || 'Player', APP_URL)

    await resend.emails.send({
      from: EMAIL_FROM,
      to: user.email,
      subject: '🎮 Welcome to Retro Learning Arcade!',
      html,
    })
  }

  static async sendBadgeEarnedEmail(
    userId: string,
    badgeName: string,
    badgeDescription: string
  ) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { notificationPrefs: true },
    })

    if (!user?.email) return

    // Check preferences
    if (user.notificationPrefs && !user.notificationPrefs.badgeEarned) return
    if (
      user.notificationPrefs?.emailFrequency === 'NONE' ||
      user.notificationPrefs?.emailFrequency === 'WEEKLY'
    ) {
      // Queue for digest
      await this.queueEmailForDigest(userId, 'BADGE_EARNED', {
        badgeName,
        badgeDescription,
      })
      return
    }

    const html = badgeEarnedEmailTemplate(
      user.name || 'Player',
      badgeName,
      badgeDescription,
      APP_URL
    )

    await resend.emails.send({
      from: EMAIL_FROM,
      to: user.email,
      subject: `🏆 Achievement Unlocked: ${badgeName}`,
      html,
    })
  }

  static async sendWeeklyProgressEmail(
    userId: string,
    stats: {
      coursesCompleted: number
      lessonsCompleted: number
      xpEarned: number
      badgesEarned: number
      streak: number
      totalProgress: number
    }
  ) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { notificationPrefs: true },
    })

    if (!user?.email) return

    // Check preferences
    if (user.notificationPrefs && !user.notificationPrefs.weeklyProgress) return

    const html = weeklyProgressEmailTemplate(
      user.name || 'Player',
      stats,
      APP_URL
    )

    await resend.emails.send({
      from: EMAIL_FROM,
      to: user.email,
      subject: '📊 Your Weekly Progress Report',
      html,
    })
  }

  static async sendPasswordResetEmail(userId: string, token: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user?.email) return

    const resetUrl = `${APP_URL}/reset-password?token=${token}`
    const html = passwordResetEmailTemplate(
      user.name || 'Player',
      resetUrl,
      '1 hour'
    )

    await resend.emails.send({
      from: EMAIL_FROM,
      to: user.email,
      subject: '🔐 Password Reset Request',
      html,
    })
  }

  static async sendCourseCompletionEmail(
    userId: string,
    courseName: string,
    score: number,
    certificateUrl: string
  ) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { notificationPrefs: true },
    })

    if (!user?.email) return

    const completionDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

    const html = courseCompletionEmailTemplate(
      user.name || 'Player',
      courseName,
      completionDate,
      score,
      certificateUrl,
      APP_URL
    )

    await resend.emails.send({
      from: EMAIL_FROM,
      to: user.email,
      subject: `🎓 Course Complete: ${courseName}`,
      html,
    })
  }

  static async sendBroadcastEmail(
    userEmail: string,
    userName: string,
    subject: string,
    message: string
  ) {
    const { baseTemplate } = await import('@/lib/email-templates')

    const content = `
      <h1 class="title">ANNOUNCEMENT</h1>
      <div class="divider"></div>
      <p>${message}</p>
      <div class="divider"></div>
      <p style="color: #00ff88;">- The Retro Learning Arcade Team</p>
    `

    const html = baseTemplate(content, subject)

    await resend.emails.send({
      from: EMAIL_FROM,
      to: userEmail,
      subject: `📢 ${subject}`,
      html,
    })
  }

  private static async queueEmailForDigest(
    userId: string,
    type: string,
    content: any
  ) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { notificationPrefs: true },
    })

    if (!user) return

    const scheduledFor = new Date()
    if (user.notificationPrefs?.emailFrequency === 'DAILY_DIGEST') {
      scheduledFor.setHours(24, 0, 0, 0) // Next midnight
    } else if (user.notificationPrefs?.emailFrequency === 'WEEKLY') {
      scheduledFor.setDate(scheduledFor.getDate() + 7)
    }

    await prisma.emailQueue.create({
      data: {
        userId,
        type: type as any,
        subject: `Digest: ${type}`,
        content,
        scheduledFor,
      },
    })
  }
}
