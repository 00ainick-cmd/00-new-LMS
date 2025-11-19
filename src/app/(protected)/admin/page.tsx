import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminPage() {
  const session = await auth();

  // Double-check admin role (middleware should catch this, but belt and suspenders)
  if (session?.user?.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <div className="space-y-8">
      {/* Admin Header */}
      <div className="arcade-card" style={{ borderColor: "#ff00ff", boxShadow: "0 0 10px #ff00ff" }}>
        <h1 className="font-arcade text-arcade-magenta text-xl mb-4">ADMIN PANEL</h1>
        <p className="text-gray-300">
          Welcome to the admin control center, <span className="text-arcade-magenta">{session?.user?.name || session?.user?.email}</span>
        </p>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="arcade-card">
          <h3 className="font-arcade text-xs text-arcade-cyan mb-2">USERS</h3>
          <p className="text-3xl font-bold">0</p>
          <p className="text-gray-500 text-sm">Total</p>
        </div>
        <div className="arcade-card" style={{ borderColor: "#ff00ff", boxShadow: "0 0 10px #ff00ff" }}>
          <h3 className="font-arcade text-xs text-arcade-magenta mb-2">COURSES</h3>
          <p className="text-3xl font-bold">0</p>
          <p className="text-gray-500 text-sm">Created</p>
        </div>
        <div className="arcade-card" style={{ borderColor: "#ffff00", boxShadow: "0 0 10px #ffff00" }}>
          <h3 className="font-arcade text-xs text-arcade-yellow mb-2">REVENUE</h3>
          <p className="text-3xl font-bold">$0</p>
          <p className="text-gray-500 text-sm">This month</p>
        </div>
        <div className="arcade-card">
          <h3 className="font-arcade text-xs text-arcade-cyan mb-2">ACTIVE</h3>
          <p className="text-3xl font-bold">0</p>
          <p className="text-gray-500 text-sm">Online now</p>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="arcade-card">
          <h2 className="arcade-title text-lg mb-4">USER MANAGEMENT</h2>
          <div className="space-y-3">
            <Link href="/admin/users" className="arcade-button w-full block text-center">
              VIEW ALL USERS
            </Link>
            <Link href="/admin/users/new" className="arcade-button arcade-button-magenta w-full block text-center">
              CREATE USER
            </Link>
          </div>
        </div>

        <div className="arcade-card">
          <h2 className="arcade-title text-lg mb-4">COURSE MANAGEMENT</h2>
          <div className="space-y-3">
            <Link href="/admin/courses" className="arcade-button w-full block text-center">
              VIEW ALL COURSES
            </Link>
            <Link href="/admin/courses/new" className="arcade-button arcade-button-magenta w-full block text-center">
              CREATE COURSE
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Admin Activity */}
      <div className="arcade-card">
        <h2 className="arcade-title text-lg mb-4">SYSTEM LOG</h2>
        <div className="text-center py-8 text-gray-500">
          <p>No recent system events</p>
          <p className="text-sm mt-2">System events will appear here</p>
        </div>
      </div>
    </div>
  );
}
