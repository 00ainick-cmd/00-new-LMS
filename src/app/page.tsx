'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useOnboarding } from '@/contexts/OnboardingContext'
import {
  Gamepad2,
  Trophy,
  Zap,
  Users,
  BookOpen,
  Star,
  ArrowRight,
  Play,
} from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Interactive Courses',
    description: 'Learn through engaging, bite-sized modules with hands-on exercises.',
  },
  {
    icon: Trophy,
    title: 'Earn Badges',
    description: 'Collect achievements as you master new skills and complete challenges.',
  },
  {
    icon: Zap,
    title: 'Track Progress',
    description: 'Monitor your learning journey with detailed stats and streaks.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Join a community of learners and share your achievements.',
  },
]

const stats = [
  { value: '50+', label: 'Courses' },
  { value: '500+', label: 'Modules' },
  { value: '100+', label: 'Badges' },
  { value: '10K+', label: 'Learners' },
]

export default function HomePage() {
  const { startTour, hasCompletedTour } = useOnboarding()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="pixel" className="mb-4">
                <Star className="w-3 h-3 mr-1" />
                New: Achievement System 2.0
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
            >
              Learn.{' '}
              <span className="text-primary">Play.</span>{' '}
              Achieve.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-[600px] text-lg text-muted-foreground md:text-xl"
            >
              Level up your skills with our gamified learning platform. Earn badges,
              track your progress, and become a coding champion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" variant="arcade" asChild>
                <Link href="/auth/register">
                  <Play className="w-4 h-4 mr-2" />
                  Start Playing
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/courses">
                  Browse Courses
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>

            {!hasCompletedTour && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={startTour}
                  className="text-muted-foreground"
                >
                  <Gamepad2 className="w-4 h-4 mr-2" />
                  Take a quick tour
                </Button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20" data-tour="courses">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose LMS Arcade?</h2>
            <p className="text-muted-foreground max-w-[600px] mx-auto">
              We combine the best of education and gaming to create an engaging
              learning experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-[500px] mx-auto">
            Join thousands of learners who are leveling up their skills every day.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/auth/register">
              Create Free Account
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-primary" />
              <span className="font-bold">LMS Arcade</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/help" className="hover:text-foreground">Help</Link>
              <Link href="/faq" className="hover:text-foreground">FAQ</Link>
              <Link href="/credits" className="hover:text-foreground">Credits</Link>
            </div>
            <div className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} LMS Arcade. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
