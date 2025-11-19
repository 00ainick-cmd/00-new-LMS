'use client'

import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { KeyboardShortcut } from '@/types'

interface KeyboardShortcutsGuideProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const shortcuts: KeyboardShortcut[] = [
  { keys: ['⌘', 'K'], description: 'Open search', action: 'search' },
  { keys: ['/'], description: 'Focus search', action: 'search' },
  { keys: ['⌘', '/'], description: 'Show keyboard shortcuts', action: 'shortcuts' },
  { keys: ['⌘', 'B'], description: 'Toggle sidebar', action: 'sidebar' },
  { keys: ['G', 'H'], description: 'Go to home', action: 'navigate' },
  { keys: ['G', 'C'], description: 'Go to courses', action: 'navigate' },
  { keys: ['G', 'D'], description: 'Go to dashboard', action: 'navigate' },
  { keys: ['G', 'P'], description: 'Go to profile', action: 'navigate' },
  { keys: ['?'], description: 'Open help', action: 'help' },
  { keys: ['Esc'], description: 'Close dialog/menu', action: 'close' },
]

const groupedShortcuts = {
  Navigation: shortcuts.filter(s => s.action === 'navigate'),
  Search: shortcuts.filter(s => s.action === 'search'),
  General: shortcuts.filter(s => !['navigate', 'search'].includes(s.action)),
}

export function KeyboardShortcutsGuide({ open, onOpenChange }: KeyboardShortcutsGuideProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          {Object.entries(groupedShortcuts).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                {group}
              </h3>
              <div className="grid gap-2">
                {items.map((shortcut, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 px-3 rounded bg-muted/50"
                  >
                    <span className="text-sm">{shortcut.description}</span>
                    <div className="flex items-center gap-1">
                      {shortcut.keys.map((key, i) => (
                        <React.Fragment key={i}>
                          <kbd className="px-2 py-1 text-xs font-semibold bg-background border rounded shadow-sm">
                            {key}
                          </kbd>
                          {i < shortcut.keys.length - 1 && (
                            <span className="text-muted-foreground">+</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
