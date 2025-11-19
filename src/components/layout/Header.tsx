'use client';

import React from 'react';
import { Menu, Bell, Volume2, VolumeX } from 'lucide-react';
import { useSidebar } from '@/contexts/SidebarContext';
import { useSound } from '@/contexts/SoundContext';

export function Header() {
  const { toggleMobile, isCollapsed } = useSidebar();
  const { soundEnabled, toggleSound, playSound } = useSound();

  const handleMenuClick = () => {
    playSound('click');
    toggleMobile();
  };

  const handleSoundToggle = () => {
    toggleSound();
    // Play sound before toggling off, or after toggling on
    if (!soundEnabled) {
      setTimeout(() => playSound('click'), 10);
    }
  };

  return (
    <header
      className={`
        fixed top-0 right-0 z-30 h-16 bg-arcade-card/80 backdrop-blur-sm
        border-b border-arcade-border flex items-center justify-between px-4
        transition-all duration-300
        ${isCollapsed ? 'lg:left-20' : 'lg:left-64'}
        left-0
      `}
    >
      {/* Mobile menu button */}
      <button
        onClick={handleMenuClick}
        className="lg:hidden p-2 text-gray-400 hover:text-neon-cyan transition-colors"
      >
        <Menu size={24} />
      </button>

      {/* Page title area - can be customized per page */}
      <div className="hidden lg:block">
        <h1 className="text-lg font-semibold text-gray-200">Dashboard</h1>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        {/* Sound toggle */}
        <button
          onClick={handleSoundToggle}
          onMouseEnter={() => playSound('hover')}
          className={`
            p-2 rounded-lg transition-all duration-200
            ${
              soundEnabled
                ? 'text-neon-cyan hover:bg-neon-cyan/10'
                : 'text-gray-500 hover:bg-gray-800'
            }
          `}
          title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
        >
          {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        {/* Notifications */}
        <button
          onClick={() => playSound('click')}
          onMouseEnter={() => playSound('hover')}
          className="relative p-2 text-gray-400 hover:text-neon-cyan hover:bg-neon-cyan/10 rounded-lg transition-all duration-200"
        >
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-neon-magenta rounded-full" />
        </button>
      </div>
    </header>
  );
}
