'use client';

import React, { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useSidebar } from '@/contexts/SidebarContext';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-arcade-bg">
      {/* Scanline overlay */}
      <div className="scanline-overlay" />

      {/* Sidebar */}
      <Sidebar />

      {/* Header */}
      <Header />

      {/* Main content */}
      <main
        className={`
          pt-16 min-h-screen transition-all duration-300
          ${isCollapsed ? 'lg:pl-20' : 'lg:pl-64'}
        `}
      >
        <div className="p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
