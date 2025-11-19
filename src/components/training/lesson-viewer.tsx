'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface LessonViewerProps {
  moduleId: string
  moduleTitle: string
  githubPath?: string
  className?: string
}

export function LessonViewer({
  moduleId,
  moduleTitle,
  githubPath,
  className
}: LessonViewerProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [content, setContent] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Placeholder content for demonstration
  const placeholderContent = `
# ${moduleTitle}

## Introduction

Welcome to this module. This content would be loaded from GitHub in a production environment.

## Learning Objectives

By the end of this module, you will be able to:
- Understand the core concepts presented
- Apply theoretical knowledge to practical scenarios
- Identify relevant Part 145 requirements
- Perform hands-on exercises using the simulator

## Key Concepts

### Topic 1: Fundamentals

This section covers the fundamental principles that form the foundation of this module. Understanding these concepts is critical for successful application in the field.

### Topic 2: Practical Applications

Here we explore how the theoretical concepts translate into real-world maintenance scenarios. You'll learn industry best practices and common troubleshooting techniques.

### Topic 3: Regulatory Requirements

This section highlights the relevant FAA regulations and how they apply to the topics covered in this module.

## Summary

This module provided an overview of the essential concepts. Make sure to complete the practice questions and hands-on lab before moving to the next module.

---

*Content loaded from: ${githubPath || 'demo content'}*
  `.trim()

  const loadContent = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // In production, this would fetch from GitHub
      // const response = await fetch(\`/api/content/\${moduleId}\`)
      // const data = await response.json()
      // setContent(data.content)

      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      setContent(placeholderContent)
    } catch {
      setError('Failed to load content. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Auto-load content on mount
  useState(() => {
    loadContent()
  })

  return (
    <div className={cn('rounded-lg border bg-card', className)}>
      <div className="border-b p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Lesson Content</h3>
          <div className="flex items-center gap-2">
            {githubPath && (
              <span className="text-xs text-muted-foreground">
                Source: {githubPath}
              </span>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={loadContent}
              disabled={isLoading}
            >
              <svg
                className={cn('w-4 h-4', isLoading && 'animate-spin')}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-muted-foreground">Loading content...</p>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={loadContent} variant="outline" size="sm">
              Retry
            </Button>
          </div>
        ) : content ? (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {/* Simple markdown-like rendering */}
            {content.split('\n').map((line, i) => {
              if (line.startsWith('# ')) {
                return <h1 key={i} className="text-2xl font-bold mb-4">{line.slice(2)}</h1>
              }
              if (line.startsWith('## ')) {
                return <h2 key={i} className="text-xl font-semibold mt-6 mb-3">{line.slice(3)}</h2>
              }
              if (line.startsWith('### ')) {
                return <h3 key={i} className="text-lg font-medium mt-4 mb-2">{line.slice(4)}</h3>
              }
              if (line.startsWith('- ')) {
                return <li key={i} className="ml-4">{line.slice(2)}</li>
              }
              if (line.startsWith('---')) {
                return <hr key={i} className="my-6" />
              }
              if (line.startsWith('*') && line.endsWith('*')) {
                return <p key={i} className="text-sm text-muted-foreground italic">{line.slice(1, -1)}</p>
              }
              if (line.trim() === '') {
                return <br key={i} />
              }
              return <p key={i} className="mb-2">{line}</p>
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No content loaded</p>
            <Button onClick={loadContent} className="mt-4" size="sm">
              Load Content
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
