'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin/agents', label: 'Mission Control', icon: '🎛️' },
    { href: '/admin/agents/workflow', label: 'Workflow Builder', icon: '⚙️' },
    { href: '/admin/agents/queue', label: 'Job Queue', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      {/* Top Status Bar */}
      <div className="border-b border-green-900 bg-black/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <div className="text-xl font-bold tracking-wider text-green-500">
              CAET MISSION CONTROL
            </div>
            <div className="text-xs text-green-600 animate-pulse">
              ● SYSTEM ONLINE
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs">
            <div className="text-green-600">
              LOCAL: {new Date().toLocaleTimeString()}
            </div>
            <div className="text-green-600">
              UTC: {new Date().toUTCString().slice(17, 25)}
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-green-900 min-h-[calc(100vh-57px)] bg-black/50">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded border transition-all',
                  pathname === item.href
                    ? 'bg-green-900/30 border-green-500 text-green-400'
                    : 'border-green-900/50 text-green-600 hover:border-green-700 hover:text-green-400'
                )}
              >
                <span>{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* System Status Panel */}
          <div className="p-4 mt-4 border-t border-green-900">
            <div className="text-xs text-green-700 mb-3">SYSTEM STATUS</div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-green-600">API</span>
                <span className="text-green-400">ONLINE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-600">DATABASE</span>
                <span className="text-green-400">CONNECTED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-600">QUEUE</span>
                <span className="text-yellow-400">ACTIVE</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
