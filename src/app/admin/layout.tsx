"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In production, this would check actual authentication
    // For now, we simulate an admin check
    const checkAdminAuth = async () => {
      // Simulated auth check - in production, verify session/token
      const isAdmin = true; // Replace with actual auth check
      setIsAuthorized(isAdmin);
      setIsLoading(false);
    };
    checkAdminAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-green-500 font-mono text-xl animate-pulse">
          INITIALIZING ADMIN CONSOLE...
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="border border-red-500 p-8 text-center">
          <div className="text-red-500 font-mono text-2xl mb-4">
            ACCESS DENIED
          </div>
          <p className="text-red-400 font-mono">
            Administrator privileges required
          </p>
          <Link
            href="/auth/login"
            className="inline-block mt-4 px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-black transition-colors font-mono"
          >
            LOGIN
          </Link>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: "/admin", label: "DASHBOARD", icon: "[ ]" },
    { href: "/admin/simulations", label: "SIMULATION FACTORY", icon: "[~]" },
    { href: "/admin/courses", label: "COURSES", icon: "[#]" },
    { href: "/admin/users", label: "USERS", icon: "[@]" },
    { href: "/admin/analytics", label: "ANALYTICS", icon: "[%]" },
  ];

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono">
      {/* Scanline overlay effect */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)]" />

      {/* Top header bar */}
      <header className="border-b border-green-500/50 bg-black/90 backdrop-blur sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-4">
            <div className="text-xl tracking-widest">
              <span className="text-green-400">[</span>
              <span className="text-cyan-400">ADMIN</span>
              <span className="text-green-400">]</span>
              <span className="ml-2 text-green-500">CONTROL PANEL</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-green-400">SYS: ONLINE</span>
            <span className="text-cyan-400">|</span>
            <span className="text-yellow-500">USER: ADMIN</span>
            <span className="text-cyan-400">|</span>
            <Link href="/dashboard" className="text-green-500 hover:text-green-300">
              EXIT
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar navigation */}
        <aside className="w-64 min-h-[calc(100vh-45px)] border-r border-green-500/30 bg-black/50">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2 border transition-all ${
                  pathname === item.href
                    ? "border-cyan-400 bg-cyan-400/10 text-cyan-400"
                    : "border-green-500/30 hover:border-green-500 hover:bg-green-500/10"
                }`}
              >
                <span className="text-xs">{item.icon}</span>
                <span className="ml-2">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* System status */}
          <div className="p-4 mt-4 border-t border-green-500/30">
            <div className="text-xs text-green-500/70 mb-2">SYSTEM STATUS</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>CPU</span>
                <span className="text-cyan-400">23%</span>
              </div>
              <div className="flex justify-between">
                <span>MEM</span>
                <span className="text-cyan-400">1.2GB</span>
              </div>
              <div className="flex justify-between">
                <span>DISK</span>
                <span className="text-yellow-500">67%</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content area */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
