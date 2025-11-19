'use client'

import * as React from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Bell, Mail, Clock, Smartphone, Save } from 'lucide-react'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/components/ui/use-toast'

interface NotificationPreferences {
  emailFrequency: string
  badgeEarned: boolean
  assessmentResults: boolean
  courseUpdates: boolean
  communityMentions: boolean
  adminAnnouncements: boolean
  weeklyProgress: boolean
  quietHoursEnabled: boolean
  quietHoursStart: string
  quietHoursEnd: string
  timezone: string
  smsEnabled: boolean
  phoneNumber: string
}

export default function NotificationSettingsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = React.useState(true)
  const [saving, setSaving] = React.useState(false)
  const [preferences, setPreferences] = React.useState<NotificationPreferences>({
    emailFrequency: 'IMMEDIATE',
    badgeEarned: true,
    assessmentResults: true,
    courseUpdates: true,
    communityMentions: true,
    adminAnnouncements: true,
    weeklyProgress: true,
    quietHoursEnabled: false,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    timezone: 'UTC',
    smsEnabled: false,
    phoneNumber: '',
  })

  React.useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  React.useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const res = await fetch('/api/notifications/preferences')
        if (res.ok) {
          const data = await res.json()
          setPreferences({
            emailFrequency: data.emailFrequency || 'IMMEDIATE',
            badgeEarned: data.badgeEarned ?? true,
            assessmentResults: data.assessmentResults ?? true,
            courseUpdates: data.courseUpdates ?? true,
            communityMentions: data.communityMentions ?? true,
            adminAnnouncements: data.adminAnnouncements ?? true,
            weeklyProgress: data.weeklyProgress ?? true,
            quietHoursEnabled: data.quietHoursEnabled ?? false,
            quietHoursStart: data.quietHoursStart || '22:00',
            quietHoursEnd: data.quietHoursEnd || '08:00',
            timezone: data.timezone || 'UTC',
            smsEnabled: data.smsEnabled ?? false,
            phoneNumber: data.phoneNumber || '',
          })
        }
      } catch (error) {
        console.error('Failed to fetch preferences:', error)
      } finally {
        setLoading(false)
      }
    }

    if (session?.user) {
      fetchPreferences()
    }
  }, [session])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/notifications/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences),
      })

      if (res.ok) {
        toast({
          title: 'Settings saved',
          description: 'Your notification preferences have been updated.',
        })
      } else {
        throw new Error('Failed to save')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save preferences. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-arcade-dark">
        <Header />
        <div className="container py-10">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-arcade-dark">
      <Header />
      <div className="container py-10">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="font-pixel text-xl text-neon-blue mb-2">
              NOTIFICATION SETTINGS
            </h1>
            <p className="text-muted-foreground">
              Customize how and when you receive notifications
            </p>
          </div>

          <div className="space-y-6">
            {/* Email Frequency */}
            <Card className="bg-arcade-grid border-neon-blue">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-neon-blue">
                  <Mail className="h-5 w-5" />
                  Email Frequency
                </CardTitle>
                <CardDescription>
                  Choose how often you receive email notifications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select
                  value={preferences.emailFrequency}
                  onValueChange={(value) =>
                    setPreferences({ ...preferences, emailFrequency: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IMMEDIATE">Immediate</SelectItem>
                    <SelectItem value="DAILY_DIGEST">Daily Digest</SelectItem>
                    <SelectItem value="WEEKLY">Weekly Summary</SelectItem>
                    <SelectItem value="NONE">No Emails</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Notification Types */}
            <Card className="bg-arcade-grid border-neon-pink">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-neon-pink">
                  <Bell className="h-5 w-5" />
                  Notification Types
                </CardTitle>
                <CardDescription>
                  Select which notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Badges Earned</Label>
                    <p className="text-xs text-muted-foreground">
                      Notifications when you earn new badges
                    </p>
                  </div>
                  <Switch
                    checked={preferences.badgeEarned}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, badgeEarned: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Assessment Results</Label>
                    <p className="text-xs text-muted-foreground">
                      Results from quizzes and assessments
                    </p>
                  </div>
                  <Switch
                    checked={preferences.assessmentResults}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, assessmentResults: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Course Updates</Label>
                    <p className="text-xs text-muted-foreground">
                      New content and course announcements
                    </p>
                  </div>
                  <Switch
                    checked={preferences.courseUpdates}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, courseUpdates: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Community Mentions</Label>
                    <p className="text-xs text-muted-foreground">
                      When someone mentions you in discussions
                    </p>
                  </div>
                  <Switch
                    checked={preferences.communityMentions}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, communityMentions: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Admin Announcements</Label>
                    <p className="text-xs text-muted-foreground">
                      Important announcements from administrators
                    </p>
                  </div>
                  <Switch
                    checked={preferences.adminAnnouncements}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, adminAnnouncements: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Weekly Progress Reports</Label>
                    <p className="text-xs text-muted-foreground">
                      Summary of your weekly learning progress
                    </p>
                  </div>
                  <Switch
                    checked={preferences.weeklyProgress}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, weeklyProgress: checked })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Quiet Hours */}
            <Card className="bg-arcade-grid border-neon-green">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-neon-green">
                  <Clock className="h-5 w-5" />
                  Quiet Hours
                </CardTitle>
                <CardDescription>
                  Set times when you don't want to receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Quiet Hours</Label>
                    <p className="text-xs text-muted-foreground">
                      Pause notifications during specific hours
                    </p>
                  </div>
                  <Switch
                    checked={preferences.quietHoursEnabled}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, quietHoursEnabled: checked })
                    }
                  />
                </div>

                {preferences.quietHoursEnabled && (
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                      <Label>Start Time</Label>
                      <Input
                        type="time"
                        value={preferences.quietHoursStart}
                        onChange={(e) =>
                          setPreferences({
                            ...preferences,
                            quietHoursStart: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>End Time</Label>
                      <Input
                        type="time"
                        value={preferences.quietHoursEnd}
                        onChange={(e) =>
                          setPreferences({
                            ...preferences,
                            quietHoursEnd: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select
                    value={preferences.timezone}
                    onValueChange={(value) =>
                      setPreferences({ ...preferences, timezone: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Chicago">Central Time</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      <SelectItem value="Europe/London">London</SelectItem>
                      <SelectItem value="Europe/Paris">Paris</SelectItem>
                      <SelectItem value="Asia/Tokyo">Tokyo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* SMS Notifications (Phase 2) */}
            <Card className="bg-arcade-grid border-neon-purple opacity-60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-neon-purple">
                  <Smartphone className="h-5 w-5" />
                  SMS Notifications
                  <span className="text-xs bg-neon-purple/20 text-neon-purple px-2 py-0.5 rounded">
                    Coming Soon
                  </span>
                </CardTitle>
                <CardDescription>
                  Receive important notifications via SMS
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable SMS</Label>
                    <p className="text-xs text-muted-foreground">
                      Get text messages for critical updates
                    </p>
                  </div>
                  <Switch
                    checked={preferences.smsEnabled}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, smsEnabled: checked })
                    }
                    disabled
                  />
                </div>

                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={preferences.phoneNumber}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        phoneNumber: e.target.value,
                      })
                    }
                    disabled
                  />
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={saving}
                variant="retro"
                className="min-w-[150px]"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save Settings'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
