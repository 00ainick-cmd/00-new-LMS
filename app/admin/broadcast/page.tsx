'use client'

import * as React from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import {
  Megaphone,
  Send,
  Clock,
  Users,
  BarChart3,
  Trash2,
  Plus,
  Eye,
  Mail,
} from 'lucide-react'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/components/ui/use-toast'
import { formatDate } from '@/lib/utils'

interface Broadcast {
  id: string
  title: string
  message: string
  targetGroups: string[]
  scheduledFor: string | null
  sentAt: string | null
  status: string
  createdAt: string
  analytics?: {
    totalSent: number
    totalOpened: number
    totalClicked: number
  }
}

export default function AdminBroadcastPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { toast } = useToast()

  const [broadcasts, setBroadcasts] = React.useState<Broadcast[]>([])
  const [loading, setLoading] = React.useState(true)
  const [sending, setSending] = React.useState(false)
  const [showForm, setShowForm] = React.useState(false)

  const [formData, setFormData] = React.useState({
    title: '',
    message: '',
    targetGroups: ['ALL'],
    scheduledFor: '',
    sendNow: true,
  })

  React.useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated' && session?.user?.role !== 'ADMIN') {
      router.push('/dashboard')
    }
  }, [status, session, router])

  React.useEffect(() => {
    const fetchBroadcasts = async () => {
      try {
        const res = await fetch('/api/admin/broadcast')
        if (res.ok) {
          const data = await res.json()
          setBroadcasts(data)
        }
      } catch (error) {
        console.error('Failed to fetch broadcasts:', error)
      } finally {
        setLoading(false)
      }
    }

    if (session?.user?.role === 'ADMIN') {
      fetchBroadcasts()
    }
  }, [session])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)

    try {
      const res = await fetch('/api/admin/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        const newBroadcast = await res.json()
        setBroadcasts([newBroadcast, ...broadcasts])
        setFormData({
          title: '',
          message: '',
          targetGroups: ['ALL'],
          scheduledFor: '',
          sendNow: true,
        })
        setShowForm(false)
        toast({
          title: 'Broadcast sent',
          description: formData.sendNow
            ? 'Your message has been sent to users.'
            : 'Your message has been scheduled.',
        })
      } else {
        throw new Error('Failed to send')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send broadcast. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSending(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this broadcast?')) return

    try {
      const res = await fetch(`/api/admin/broadcast/${id}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        setBroadcasts(broadcasts.filter((b) => b.id !== id))
        toast({
          title: 'Deleted',
          description: 'Broadcast has been deleted.',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete broadcast.',
        variant: 'destructive',
      })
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

  if (session?.user?.role !== 'ADMIN') {
    return null
  }

  return (
    <div className="min-h-screen bg-arcade-dark">
      <Header />
      <div className="container py-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-pixel text-xl text-neon-pink mb-2">
                BROADCAST CENTER
              </h1>
              <p className="text-muted-foreground">
                Send announcements to your users
              </p>
            </div>
            <Button
              onClick={() => setShowForm(!showForm)}
              variant="retro"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Broadcast
            </Button>
          </div>

          {showForm && (
            <Card className="bg-arcade-grid border-neon-pink mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-neon-pink">
                  <Megaphone className="h-5 w-5" />
                  Compose Announcement
                </CardTitle>
                <CardDescription>
                  Create a new broadcast message for your users
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Announcement title..."
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Write your announcement..."
                      rows={5}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Target Audience</Label>
                    <Select
                      value={formData.targetGroups[0]}
                      onValueChange={(value) =>
                        setFormData({ ...formData, targetGroups: [value] })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL">All Users</SelectItem>
                        <SelectItem value="STUDENT">Students Only</SelectItem>
                        <SelectItem value="INSTRUCTOR">Instructors Only</SelectItem>
                        <SelectItem value="ADMIN">Admins Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Send Immediately</Label>
                      <p className="text-xs text-muted-foreground">
                        Send now or schedule for later
                      </p>
                    </div>
                    <Switch
                      checked={formData.sendNow}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, sendNow: checked })
                      }
                    />
                  </div>

                  {!formData.sendNow && (
                    <div className="space-y-2">
                      <Label>Schedule For</Label>
                      <Input
                        type="datetime-local"
                        value={formData.scheduledFor}
                        onChange={(e) =>
                          setFormData({ ...formData, scheduledFor: e.target.value })
                        }
                        min={new Date().toISOString().slice(0, 16)}
                      />
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setShowForm(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="retro"
                      disabled={sending}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      {sending
                        ? 'Sending...'
                        : formData.sendNow
                        ? 'Send Now'
                        : 'Schedule'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Broadcasts List */}
          <div className="space-y-4">
            <h2 className="font-pixel text-sm text-neon-blue">
              BROADCAST HISTORY
            </h2>

            {broadcasts.length === 0 ? (
              <Card className="bg-arcade-grid border-arcade-grid">
                <CardContent className="py-10 text-center">
                  <Megaphone className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No broadcasts yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Create your first announcement above
                  </p>
                </CardContent>
              </Card>
            ) : (
              broadcasts.map((broadcast) => (
                <Card
                  key={broadcast.id}
                  className="bg-arcade-grid border-arcade-grid hover:border-neon-blue transition-colors"
                >
                  <CardContent className="py-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{broadcast.title}</h3>
                          <span
                            className={`text-xs px-2 py-0.5 rounded ${
                              broadcast.status === 'SENT'
                                ? 'bg-neon-green/20 text-neon-green'
                                : broadcast.status === 'SCHEDULED'
                                ? 'bg-neon-yellow/20 text-neon-yellow'
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            {broadcast.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {broadcast.message}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {broadcast.targetGroups.join(', ')}
                          </span>
                          {broadcast.sentAt && (
                            <span className="flex items-center gap-1">
                              <Send className="h-3 w-3" />
                              Sent {formatDate(broadcast.sentAt)}
                            </span>
                          )}
                          {broadcast.scheduledFor && !broadcast.sentAt && (
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Scheduled {formatDate(broadcast.scheduledFor)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        {broadcast.analytics && (
                          <div className="text-xs text-muted-foreground text-right mr-4">
                            <div className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {broadcast.analytics.totalSent} sent
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {broadcast.analytics.totalOpened} opened
                            </div>
                          </div>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(broadcast.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
