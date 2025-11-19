'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { User, LogOut, Settings, LayoutDashboard } from 'lucide-react'
import { NotificationCenter } from '@/components/notifications/notification-center'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Header() {
  const { data: session } = useSession()

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-neon-blue bg-arcade-dark/95 backdrop-blur supports-[backdrop-filter]:bg-arcade-dark/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-pixel text-sm text-neon-blue neon-glow-blue">
            RETRO LMS
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/courses"
            className="text-sm font-medium text-muted-foreground hover:text-neon-green transition-colors"
          >
            Courses
          </Link>
          <Link
            href="/leaderboard"
            className="text-sm font-medium text-muted-foreground hover:text-neon-green transition-colors"
          >
            Leaderboard
          </Link>
          <Link
            href="/community"
            className="text-sm font-medium text-muted-foreground hover:text-neon-green transition-colors"
          >
            Community
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          {session?.user ? (
            <>
              <NotificationCenter />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-arcade-grid"
                  >
                    <User className="h-5 w-5 text-neon-pink" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56 bg-arcade-dark border-2 border-neon-pink"
                >
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{session.user.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {session.user.email}
                    </p>
                  </div>
                  <DropdownMenuSeparator className="bg-arcade-grid" />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings/notifications" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  {session.user.role === 'ADMIN' && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin/broadcast" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        Admin Panel
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="bg-arcade-grid" />
                  <DropdownMenuItem
                    onClick={() => signOut()}
                    className="cursor-pointer text-neon-pink focus:text-neon-pink"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="retro" size="sm">
                  Start Playing
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
