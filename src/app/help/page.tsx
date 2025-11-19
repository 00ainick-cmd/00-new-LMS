'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useOnboarding } from '@/contexts/OnboardingContext'
import {
  BookOpen,
  Video,
  MessageCircle,
  HelpCircle,
  Search,
  PlayCircle,
  Gamepad2,
  Trophy,
  Target,
  Mail,
  ExternalLink,
} from 'lucide-react'

const helpTopics = [
  {
    icon: Gamepad2,
    title: 'Getting Started',
    description: 'Learn the basics of navigating LMS Arcade',
    articles: [
      'Creating your account',
      'Setting up your profile',
      'Understanding the dashboard',
      'Starting your first course',
    ],
  },
  {
    icon: BookOpen,
    title: 'Courses & Modules',
    description: 'How to find and complete learning content',
    articles: [
      'Browsing the course catalog',
      'Enrolling in courses',
      'Completing modules',
      'Tracking your progress',
    ],
  },
  {
    icon: Trophy,
    title: 'Badges & Achievements',
    description: 'Earn rewards for your learning journey',
    articles: [
      'Understanding badge categories',
      'Unlocking achievements',
      'Special hidden badges',
      'Leaderboard rankings',
    ],
  },
  {
    icon: Target,
    title: 'Goals & Streaks',
    description: 'Stay motivated with goals and streaks',
    articles: [
      'Setting learning goals',
      'Maintaining streaks',
      'Weekly challenges',
      'Progress milestones',
    ],
  },
]

const videoTutorials = [
  { id: 1, title: 'Welcome to LMS Arcade', duration: '3:24', thumbnail: '/videos/welcome.jpg' },
  { id: 2, title: 'Navigating Your Dashboard', duration: '5:12', thumbnail: '/videos/dashboard.jpg' },
  { id: 3, title: 'Completing Your First Course', duration: '4:45', thumbnail: '/videos/course.jpg' },
  { id: 4, title: 'Earning Badges Like a Pro', duration: '6:30', thumbnail: '/videos/badges.jpg' },
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const { startTour } = useOnboarding()

  return (
    <div className="container py-8 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4"
          >
            How can we help you?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground mb-6"
          >
            Find answers, watch tutorials, or get in touch with our support team
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={startTour}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <PlayCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Take a Tour</h3>
                <p className="text-sm text-muted-foreground">Interactive walkthrough</p>
              </div>
            </CardContent>
          </Card>

          <Link href="/faq">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <HelpCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">View FAQ</h3>
                  <p className="text-sm text-muted-foreground">Common questions</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Contact Support</h3>
                <p className="text-sm text-muted-foreground">Get personalized help</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="topics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="topics">Help Topics</TabsTrigger>
            <TabsTrigger value="videos">Video Tutorials</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          <TabsContent value="topics">
            <div className="grid md:grid-cols-2 gap-6">
              {helpTopics.map((topic, index) => {
                const Icon = topic.icon
                return (
                  <motion.div
                    key={topic.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{topic.title}</CardTitle>
                            <CardDescription>{topic.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {topic.articles.map((article) => (
                            <li key={article}>
                              <Link
                                href="#"
                                className="text-sm text-muted-foreground hover:text-primary flex items-center gap-2"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                {article}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="videos">
            <div className="grid sm:grid-cols-2 gap-6">
              {videoTutorials.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="aspect-video bg-muted flex items-center justify-center relative group">
                      <Video className="h-12 w-12 text-muted-foreground" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <PlayCircle className="h-16 w-16 text-white" />
                      </div>
                      <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </span>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold">{video.title}</h3>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="support">
            <Card>
              <CardHeader>
                <CardTitle>Contact Support</CardTitle>
                <CardDescription>
                  Need more help? Our support team is here for you.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <Mail className="h-8 w-8 text-primary mb-3" />
                    <h3 className="font-semibold mb-1">Email Support</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Response within 24 hours
                    </p>
                    <Button variant="outline" asChild>
                      <a href="mailto:support@lmsarcade.com">
                        Send Email
                        <ExternalLink className="h-3 w-3 ml-2" />
                      </a>
                    </Button>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <MessageCircle className="h-8 w-8 text-primary mb-3" />
                    <h3 className="font-semibold mb-1">Submit a Ticket</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Track your support requests
                    </p>
                    <Button variant="outline">
                      Create Ticket
                    </Button>
                  </div>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  <p>Support hours: Monday - Friday, 9 AM - 6 PM EST</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
