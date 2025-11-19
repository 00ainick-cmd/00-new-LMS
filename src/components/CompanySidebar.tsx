'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  FileCheck,
  Settings,
  Building2,
  Trophy,
  GraduationCap,
  LogOut
} from 'lucide-react';
import clsx from 'clsx';

const navigation = [
  { name: 'Dashboard', href: '/company/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/company/users', icon: Users },
  { name: 'Training Paths', href: '/company/training', icon: GraduationCap },
  { name: 'Compliance', href: '/company/compliance', icon: FileCheck },
  { name: 'Leaderboard', href: '/company/leaderboard', icon: Trophy },
  { name: 'Settings', href: '/company/settings', icon: Settings },
];

export default function CompanySidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200 min-h-screen">
      {/* Company Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 text-sm">SkyTech Aviation</h2>
            <p className="text-xs text-gray-500">Part 145 Training</p>
          </div>
        </div>
      </div>

      {/* Company High Score */}
      <div className="p-4 mx-4 mt-4 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg">
        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Company High Score</div>
        <div className="score-display text-xl">847,500</div>
        <div className="flex items-center gap-1 mt-2">
          <Trophy className="w-3 h-3 text-arcade-yellow" />
          <span className="text-xs text-arcade-yellow">Rank #12 Industry</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                'nav-item',
                isActive && 'nav-item-active'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-primary-700">RT</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Robert Thomas</p>
            <p className="text-xs text-gray-500 truncate">Safety Manager</p>
          </div>
        </div>
        <button className="nav-item w-full text-red-600 hover:bg-red-50 hover:text-red-700">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
