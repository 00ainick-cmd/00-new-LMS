'use client'

import * as React from 'react'
import { Bell, Check, CheckCheck, Trophy, BookOpen, MessageSquare, Megaphone, Award, X } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { formatRelativeTime } from '@/lib/utils'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

interface Notification {
  id: string
  type: string
  title: string
  message: string
  link?: string
  read: boolean
  createdAt: string
}

const notificationIcons: Record<string, React.ReactNode> = {
  BADGE_EARNED: <Trophy className="h-4 w-4 text-neon-yellow" />,
  ASSESSMENT_RESULT: <Award className="h-4 w-4 text-neon-purple" />,
  COURSE_UPDATE: <BookOpen className="h-4 w-4 text-neon-blue" />,
  COMMUNITY_MENTION: <MessageSquare className="h-4 w-4 text-neon-green" />,
  ADMIN_ANNOUNCEMENT: <Megaphone className="h-4 w-4 text-neon-pink" />,
  WELCOME: <Trophy className="h-4 w-4 text-neon-green" />,
  COURSE_COMPLETION: <Award className="h-4 w-4 text-neon-green" />,
}

export function NotificationCenter() {
  const { data: session } = useSession()
  const [notifications, setNotifications] = React.useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = React.useState(0)
  const [loading, setLoading] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  const fetchNotifications = React.useCallback(async () => {
    if (!session?.user) return

    setLoading(true)
    try {
      const res = await fetch('/api/notifications')
      if (res.ok) {
        const data = await res.json()
        setNotifications(data.notifications)
        setUnreadCount(data.unreadCount)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
    } finally {
      setLoading(false)
    }
  }, [session?.user])

  React.useEffect(() => {
    fetchNotifications()
    // Poll for new notifications every 30 seconds
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [fetchNotifications])

  const markAsRead = async (notificationId: string) => {
    try {
      await fetch(`/api/notifications/${notificationId}/read`, {
        method: 'POST',
      })
      setNotifications(prev =>
        prev.map(n =>
          n.id === notificationId ? { ...n, read: true } : n
        )
      )
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      console.error('Failed to mark as read:', error)
    }
  }

  const markAllAsRead = async () => {
    try {
      await fetch('/api/notifications/read-all', {
        method: 'POST',
      })
      setNotifications(prev => prev.map(n => ({ ...n, read: true })))
      setUnreadCount(0)
    } catch (error) {
      console.error('Failed to mark all as read:', error)
    }
  }

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      markAsRead(notification.id)
    }
    if (notification.link) {
      window.location.href = notification.link
    }
  }

  if (!session?.user) return null

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-arcade-grid"
        >
          <Bell className="h-5 w-5 text-neon-blue" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-neon-pink text-[10px] font-bold text-white badge-pulse">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-0 bg-arcade-dark border-2 border-neon-blue"
        align="end"
      >
        <div className="flex items-center justify-between p-4 border-b border-arcade-grid">
          <h3 className="font-pixel text-xs text-neon-blue">NOTIFICATIONS</h3>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllAsRead}
              className="text-xs text-neon-green hover:text-neon-green/80"
            >
              <CheckCheck className="h-3 w-3 mr-1" />
              Mark all read
            </Button>
          )}
        </div>

        <ScrollArea className="h-[300px]">
          {loading && notifications.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-muted-foreground text-sm">Loading...</div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
              <Bell className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">No notifications yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Start learning to earn achievements!
              </p>
            </div>
          ) : (
            <div className="divide-y divide-arcade-grid">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={cn(
                    'flex items-start gap-3 p-4 cursor-pointer transition-colors hover:bg-arcade-grid/50',
                    !notification.read && 'bg-arcade-grid/30'
                  )}
                >
                  <div className="flex-shrink-0 mt-1">
                    {notificationIcons[notification.type] || (
                      <Bell className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      'text-sm font-medium truncate',
                      !notification.read && 'text-neon-blue'
                    )}>
                      {notification.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-1">
                      {formatRelativeTime(notification.createdAt)}
                    </p>
                  </div>
                  {!notification.read && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        markAsRead(notification.id)
                      }}
                      className="flex-shrink-0 p-1 hover:bg-arcade-grid rounded"
                    >
                      <Check className="h-3 w-3 text-neon-green" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        <div className="p-3 border-t border-arcade-grid">
          <a
            href="/settings/notifications"
            className="text-xs text-neon-blue hover:text-neon-pink transition-colors"
          >
            Notification Settings
          </a>
        </div>
      </PopoverContent>
    </Popover>
  )
}
