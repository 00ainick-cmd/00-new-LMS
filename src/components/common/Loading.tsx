'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface LoadingProps {
  variant?: 'default' | 'pixel' | 'arcade' | 'dots'
  size?: 'sm' | 'md' | 'lg'
  text?: string
  className?: string
}

export function Loading({ variant = 'pixel', size = 'md', text, className }: LoadingProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  if (variant === 'pixel') {
    return (
      <div className={cn('flex flex-col items-center justify-center gap-4', className)}>
        <div className="relative">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className={cn(
                'absolute bg-primary',
                size === 'sm' && 'w-2 h-2',
                size === 'md' && 'w-3 h-3',
                size === 'lg' && 'w-4 h-4'
              )}
              style={{
                top: i < 2 ? 0 : size === 'sm' ? 8 : size === 'md' ? 12 : 16,
                left: i % 2 === 0 ? 0 : size === 'sm' ? 8 : size === 'md' ? 12 : 16,
              }}
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 0.8, 1],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
        {text && (
          <motion.p
            className="text-sm font-mono text-muted-foreground"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {text}
          </motion.p>
        )}
      </div>
    )
  }

  if (variant === 'arcade') {
    return (
      <div className={cn('flex flex-col items-center justify-center gap-4', className)}>
        <div className="flex gap-1">
          {['P', 'L', 'A', 'Y', 'I', 'N', 'G'].map((letter, i) => (
            <motion.span
              key={i}
              className="text-2xl font-bold text-primary font-mono"
              animate={{
                y: [0, -10, 0],
                color: ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--primary))'],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
        {text && <p className="text-sm font-mono text-muted-foreground">{text}</p>}
      </div>
    )
  }

  if (variant === 'dots') {
    return (
      <div className={cn('flex items-center justify-center gap-2', className)}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={cn('rounded-full bg-primary', sizeClasses[size])}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className={cn('flex items-center justify-center', className)}>
      <motion.div
        className={cn('border-4 border-primary border-t-transparent rounded-full', sizeClasses[size])}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      {text && <span className="ml-2 text-sm">{text}</span>}
    </div>
  )
}

export function LoadingPage({ text = 'Loading...' }: { text?: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loading variant="arcade" size="lg" text={text} />
    </div>
  )
}

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn('bg-muted rounded', className)}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
  )
}
