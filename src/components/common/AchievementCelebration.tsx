'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, Star, Sparkles } from 'lucide-react'
import { Badge as BadgeType } from '@/types'

interface AchievementCelebrationProps {
  badge: BadgeType | null
  onComplete: () => void
}

export function AchievementCelebration({ badge, onComplete }: AchievementCelebrationProps) {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([])

  useEffect(() => {
    if (badge) {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200,
      }))
      setParticles(newParticles)

      const timer = setTimeout(onComplete, 4000)
      return () => clearTimeout(timer)
    }
  }, [badge, onComplete])

  return (
    <AnimatePresence>
      {badge && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={onComplete}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 p-8 rounded-2xl shadow-2xl"
          >
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: particle.x,
                  y: particle.y,
                  opacity: 0,
                  scale: 0,
                }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="absolute top-1/2 left-1/2"
              >
                {particle.id % 3 === 0 ? (
                  <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                ) : particle.id % 3 === 1 ? (
                  <Sparkles className="w-4 h-4 text-white" />
                ) : (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </motion.div>
            ))}

            <div className="text-center relative z-10">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Award className="w-20 h-20 text-white mx-auto mb-4" />
              </motion.div>

              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-white mb-2"
              >
                Achievement Unlocked!
              </motion.h2>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <p className="text-xl font-semibold text-white/90 mb-1">
                  {badge.name}
                </p>
                <p className="text-white/70 text-sm mb-3">
                  {badge.description}
                </p>
                <div className="inline-flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                  <span className="text-white font-bold">+{badge.pointValue} points</span>
                </div>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-center text-white/60 text-xs mt-4"
            >
              Click anywhere to continue
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
