'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function Navigation() {
  const pathname = usePathname();
  const { user } = useStore();

  const navItems = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/badges', label: 'Badges', icon: '🎖️' },
    { href: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
    { href: '/profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <nav className="bg-arcade-dark/80 backdrop-blur-md border-b-2 border-arcade-cyan/30 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span className="text-2xl">🎮</span>
            <span className="font-pixel text-xs text-arcade-cyan glow-cyan hidden sm:block">
              CAET HUB
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1 sm:gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link px-3 py-2 rounded-lg flex items-center gap-2 text-sm transition-colors ${
                  pathname === item.href
                    ? 'active text-arcade-cyan bg-arcade-cyan/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            ))}
          </div>

          {/* User Points */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-gray-400">Points</div>
              <div className="font-pixel text-xs text-arcade-yellow">
                {user.totalPoints.toLocaleString()}
              </div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-arcade-purple border-2 border-arcade-cyan/50 flex items-center justify-center text-xl">
              {user.avatar}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
