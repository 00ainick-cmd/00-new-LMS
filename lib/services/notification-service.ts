import { prisma } from '@/lib/prisma'
import { NotificationType } from '@prisma/client'
import { EmailService } from './email-service'

export class NotificationService {
  static async create(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    link?: string,
    metadata?: any
  ) {
    const notification = await prisma.notification.create({
      data: {
        userId,
        type,
        title,
        message,
        link,
        metadata,
      },
    })

    // Send email notification based on type
    switch (type) {
      case 'BADGE_EARNED':
        await EmailService.sendBadgeEarnedEmail(
          userId,
          metadata?.badgeName || title,
          message
        )
        break
      case 'COURSE_COMPLETION':
        await EmailService.sendCourseCompletionEmail(
          userId,
          metadata?.courseName || '',
          metadata?.score || 0,
          metadata?.certificateUrl || ''
        )
        break
      // Add more cases as needed
    }

    return notification
  }

  static async getUnreadCount(userId: string) {
    return prisma.notification.count({
      where: {
        userId,
        read: false,
      },
    })
  }

  static async getUserNotifications(
    userId: string,
    options?: {
      limit?: number
      offset?: number
      unreadOnly?: boolean
    }
  ) {
    const { limit = 20, offset = 0, unreadOnly = false } = options || {}

    return prisma.notification.findMany({
      where: {
        userId,
        ...(unreadOnly ? { read: false } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    })
  }

  static async markAsRead(notificationId: string, userId: string) {
    return prisma.notification.updateMany({
      where: {
        id: notificationId,
        userId,
      },
      data: { read: true },
    })
  }

  static async markAllAsRead(userId: string) {
    return prisma.notification.updateMany({
      where: {
        userId,
        read: false,
      },
      data: { read: true },
    })
  }

  static async createBadgeNotification(
    userId: string,
    badgeName: string,
    badgeDescription: string,
    badgeId: string
  ) {
    return this.create(
      userId,
      'BADGE_EARNED',
      `Badge Earned: ${badgeName}`,
      badgeDescription,
      `/profile/badges`,
      { badgeId, badgeName }
    )
  }

  static async createAssessmentResultNotification(
    userId: string,
    assessmentTitle: string,
    score: number,
    passed: boolean,
    assessmentId: string
  ) {
    return this.create(
      userId,
      'ASSESSMENT_RESULT',
      `Assessment Result: ${assessmentTitle}`,
      `You scored ${score}% - ${passed ? 'Passed!' : 'Try again!'}`,
      `/assessments/${assessmentId}/results`,
      { score, passed }
    )
  }

  static async createCourseUpdateNotification(
    userId: string,
    courseTitle: string,
    updateMessage: string,
    courseId: string
  ) {
    return this.create(
      userId,
      'COURSE_UPDATE',
      `Course Update: ${courseTitle}`,
      updateMessage,
      `/courses/${courseId}`,
      { courseId }
    )
  }

  static async createMentionNotification(
    userId: string,
    mentionedBy: string,
    context: string,
    link: string
  ) {
    return this.create(
      userId,
      'COMMUNITY_MENTION',
      `${mentionedBy} mentioned you`,
      context,
      link,
      { mentionedBy }
    )
  }

  static async createAnnouncementNotification(
    userId: string,
    title: string,
    message: string,
    broadcastId: string
  ) {
    return this.create(
      userId,
      'ADMIN_ANNOUNCEMENT',
      title,
      message,
      undefined,
      { broadcastId }
    )
  }
}
