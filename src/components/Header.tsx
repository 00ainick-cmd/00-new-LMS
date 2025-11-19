import { auth, signOut } from "@/auth";
import Link from "next/link";

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-arcade-dark border-b-2 border-arcade-cyan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center space-x-2">
            <span className="font-arcade text-arcade-cyan text-sm">ARCADE LMS</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/dashboard"
              className="text-gray-300 hover:text-arcade-cyan transition-colors"
            >
              Dashboard
            </Link>
            {session?.user?.role === "admin" && (
              <Link
                href="/admin"
                className="text-gray-300 hover:text-arcade-magenta transition-colors"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* User Info & Logout */}
          {session?.user && (
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm text-arcade-cyan">{session.user.email}</p>
                <p className="text-xs text-gray-500 capitalize">{session.user.role}</p>
              </div>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/login" });
                }}
              >
                <button
                  type="submit"
                  className="arcade-button arcade-button-magenta text-xs py-2 px-4"
                >
                  LOGOUT
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
