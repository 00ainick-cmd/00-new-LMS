import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="arcade-card">
        <h1 className="arcade-title text-xl mb-4">WELCOME BACK</h1>
        <p className="text-gray-300">
          Hello, <span className="text-arcade-cyan">{session?.user?.name || session?.user?.email}</span>!
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Your role: <span className="text-arcade-magenta capitalize">{session?.user?.role}</span>
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="arcade-card">
          <h3 className="font-arcade text-xs text-arcade-cyan mb-2">COURSES</h3>
          <p className="text-3xl font-bold">0</p>
          <p className="text-gray-500 text-sm">Enrolled</p>
        </div>
        <div className="arcade-card" style={{ borderColor: "#ff00ff", boxShadow: "0 0 10px #ff00ff" }}>
          <h3 className="font-arcade text-xs text-arcade-magenta mb-2">PROGRESS</h3>
          <p className="text-3xl font-bold">0%</p>
          <p className="text-gray-500 text-sm">Completed</p>
        </div>
        <div className="arcade-card" style={{ borderColor: "#ffff00", boxShadow: "0 0 10px #ffff00" }}>
          <h3 className="font-arcade text-xs text-arcade-yellow mb-2">ACHIEVEMENTS</h3>
          <p className="text-3xl font-bold">0</p>
          <p className="text-gray-500 text-sm">Earned</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="arcade-card">
        <h2 className="arcade-title text-lg mb-4">QUICK ACTIONS</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="arcade-button w-full">
            BROWSE COURSES
          </button>
          <button className="arcade-button arcade-button-magenta w-full">
            VIEW PROFILE
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="arcade-card">
        <h2 className="arcade-title text-lg mb-4">RECENT ACTIVITY</h2>
        <div className="text-center py-8 text-gray-500">
          <p>No recent activity</p>
          <p className="text-sm mt-2">Start a course to see your progress here</p>
        </div>
      </div>
    </div>
  );
}
