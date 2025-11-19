'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  BookOpen,
  BarChart3,
  Trophy,
  MessageCircle,
  Settings,
  Shield,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
} from 'lucide-react';
import { useSidebar } from '@/contexts/SidebarContext';
import { useAuth } from '@/contexts/AuthContext';
import { useSound } from '@/contexts/SoundContext';

interface NavItem {
  name: string;
  href: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { name: 'Dashboard', href: '/', icon: <Home size={20} /> },
  { name: 'Training Modules', href: '/modules', icon: <BookOpen size={20} /> },
  { name: 'My Progress', href: '/progress', icon: <BarChart3 size={20} /> },
  { name: 'Badges', href: '/badges', icon: <Trophy size={20} /> },
  { name: 'Community', href: '/community', icon: <MessageCircle size={20} /> },
  { name: 'Settings', href: '/settings', icon: <Settings size={20} /> },
  { name: 'Admin Panel', href: '/admin', icon: <Shield size={20} />, adminOnly: true },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, isMobileOpen, toggleCollapsed, closeMobile } = useSidebar();
  const { isAdmin } = useAuth();
  const { playSound } = useSound();

  const filteredNavItems = navItems.filter((item) => !item.adminOnly || isAdmin);

  const handleNavClick = () => {
    playSound('click');
    closeMobile();
  };

  const handleToggle = () => {
    playSound('click');
    toggleCollapsed();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full bg-arcade-card border-r border-arcade-border
          transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-arcade-border">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => playSound('click')}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center">
              <Gamepad2 size={24} className="text-arcade-bg" />
            </div>
            {!isCollapsed && (
              <span className="font-bold text-lg text-neon-cyan">
                RETRO<span className="text-neon-magenta">LMS</span>
              </span>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
          {filteredNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={handleNavClick}
                onMouseEnter={() => playSound('hover')}
                className={`
                  flex items-center gap-3 px-3 py-3 rounded-lg
                  transition-all duration-200 group relative
                  ${
                    isActive
                      ? 'bg-arcade-bg text-neon-cyan border-l-2 border-neon-cyan shadow-neon/10'
                      : 'text-gray-400 hover:bg-arcade-bg hover:text-neon-cyan'
                  }
                  ${isCollapsed ? 'justify-center' : ''}
                `}
              >
                <span className={isActive ? 'text-neon-cyan' : ''}>
                  {item.icon}
                </span>
                {!isCollapsed && (
                  <span className="font-medium text-sm">{item.name}</span>
                )}

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="
                    absolute left-full ml-2 px-3 py-2 bg-arcade-bg rounded-lg
                    text-sm font-medium whitespace-nowrap
                    opacity-0 invisible group-hover:opacity-100 group-hover:visible
                    transition-all duration-200 z-50
                    border border-arcade-border shadow-lg
                  ">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle button */}
        <button
          onClick={handleToggle}
          className="
            hidden lg:flex absolute -right-3 top-20
            w-6 h-6 rounded-full bg-arcade-card border border-arcade-border
            items-center justify-center text-gray-400
            hover:text-neon-cyan hover:border-neon-cyan
            transition-colors duration-200
          "
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* User info at bottom */}
        <div className="border-t border-arcade-border p-4">
          {!isCollapsed ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-magenta to-neon-cyan flex items-center justify-center text-sm font-bold">
                P1
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Player One</p>
                <p className="text-xs text-gray-500">Level 15</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-magenta to-neon-cyan flex items-center justify-center text-sm font-bold">
                P1
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
