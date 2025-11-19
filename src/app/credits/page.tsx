'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Gamepad2,
  Code,
  Palette,
  Music,
  Heart,
  Github,
  Twitter,
  Linkedin,
  Star,
} from 'lucide-react'

const teamMembers = [
  {
    name: 'Alex Chen',
    role: 'Lead Developer',
    avatar: '👨‍💻',
    bio: 'Full-stack wizard who turns coffee into code',
    social: { github: '#', twitter: '#' },
  },
  {
    name: 'Sarah Kim',
    role: 'UI/UX Designer',
    avatar: '👩‍🎨',
    bio: 'Pixel perfectionist with an eye for retro aesthetics',
    social: { twitter: '#', linkedin: '#' },
  },
  {
    name: 'Mike Johnson',
    role: 'Backend Engineer',
    avatar: '🧙‍♂️',
    bio: 'Database whisperer and API architect',
    social: { github: '#', linkedin: '#' },
  },
  {
    name: 'Emily Davis',
    role: 'Product Manager',
    avatar: '🎮',
    bio: 'Turning player feedback into epic features',
    social: { twitter: '#', linkedin: '#' },
  },
  {
    name: 'Chris Lee',
    role: 'DevOps Engineer',
    avatar: '🚀',
    bio: 'Keeping the servers running at 60 FPS',
    social: { github: '#' },
  },
  {
    name: 'Jordan Taylor',
    role: 'Content Creator',
    avatar: '✍️',
    bio: 'Crafting courses that make learning addictive',
    social: { twitter: '#' },
  },
]

const technologies = [
  { name: 'Next.js', icon: '▲', color: 'bg-black text-white' },
  { name: 'React', icon: '⚛️', color: 'bg-cyan-500' },
  { name: 'TypeScript', icon: '📘', color: 'bg-blue-600' },
  { name: 'Tailwind CSS', icon: '🎨', color: 'bg-teal-500' },
  { name: 'Prisma', icon: '◮', color: 'bg-indigo-600' },
  { name: 'PostgreSQL', icon: '🐘', color: 'bg-blue-700' },
  { name: 'Framer Motion', icon: '🎬', color: 'bg-pink-500' },
  { name: 'Radix UI', icon: '🧩', color: 'bg-purple-600' },
]

const specialThanks = [
  'Our beta testers who found all the bugs',
  'The open-source community for amazing tools',
  'Coffee shops with reliable WiFi',
  'Stack Overflow (obviously)',
  'Our families for their patience',
  'You, for using LMS Arcade!',
]

export default function CreditsPage() {
  return (
    <div className="container py-8 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 10 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary mb-6"
          >
            <Gamepad2 className="h-10 w-10 text-primary-foreground" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Credits
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            The amazing people behind LMS Arcade
          </motion.p>
        </div>

        {/* Team Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <Code className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">The Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{member.avatar}</div>
                    <h3 className="font-semibold">{member.name}</h3>
                    <Badge variant="secondary" className="mt-1 mb-3">
                      {member.role}
                    </Badge>
                    <p className="text-sm text-muted-foreground mb-3">
                      {member.bio}
                    </p>
                    <div className="flex justify-center gap-2">
                      {member.social.github && (
                        <a href={member.social.github} className="text-muted-foreground hover:text-foreground">
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a href={member.social.twitter} className="text-muted-foreground hover:text-foreground">
                          <Twitter className="h-4 w-4" />
                        </a>
                      )}
                      {member.social.linkedin && (
                        <a href={member.social.linkedin} className="text-muted-foreground hover:text-foreground">
                          <Linkedin className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technologies Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <Palette className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Built With</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm font-medium"
                >
                  <span className="mr-2">{tech.icon}</span>
                  {tech.name}
                </Badge>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Special Thanks Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <Heart className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Special Thanks</h2>
          </div>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {specialThanks.map((thanks, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <Star className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                    <span>{thanks}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Easter Egg Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground">
            Made with{' '}
            <Heart className="inline h-4 w-4 text-red-500 fill-red-500" /> and{' '}
            <Music className="inline h-4 w-4" /> lots of coffee
          </p>
          <p className="text-xs text-muted-foreground/50 mt-2">
            Psst... try the Konami code for a surprise! ↑↑↓↓←→←→BA
          </p>
        </motion.div>
      </div>
    </div>
  )
}
