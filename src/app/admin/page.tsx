export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border border-green-500/50 p-4">
        <h1 className="text-2xl tracking-widest">
          <span className="text-cyan-400">&gt;</span> ADMIN DASHBOARD
        </h1>
        <p className="text-green-500/70 text-sm mt-1">
          System overview and quick actions
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "TOTAL USERS", value: "1,247", change: "+12%" },
          { label: "ACTIVE COURSES", value: "23", change: "+3" },
          { label: "SIMULATIONS", value: "15", change: "+5" },
          { label: "COMPLETION RATE", value: "78%", change: "+2%" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-green-500/30 p-4 hover:border-cyan-400 transition-colors"
          >
            <div className="text-xs text-green-500/70">{stat.label}</div>
            <div className="text-2xl text-cyan-400 mt-1">{stat.value}</div>
            <div className="text-xs text-green-400 mt-1">{stat.change}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="border border-green-500/50 p-4">
        <h2 className="text-lg mb-4">
          <span className="text-cyan-400">&gt;</span> QUICK ACTIONS
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "New Simulation", href: "/admin/simulations" },
            { label: "Add Course", href: "/admin/courses/new" },
            { label: "Manage Users", href: "/admin/users" },
            { label: "View Reports", href: "/admin/analytics" },
          ].map((action) => (
            <a
              key={action.label}
              href={action.href}
              className="border border-green-500/30 p-3 text-center hover:border-cyan-400 hover:bg-cyan-400/10 transition-all"
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="border border-green-500/50 p-4">
        <h2 className="text-lg mb-4">
          <span className="text-cyan-400">&gt;</span> RECENT ACTIVITY
        </h2>
        <div className="space-y-2 text-sm">
          {[
            { time: "14:32", action: "Simulation deployed", detail: "Pitot-Static v2.1" },
            { time: "13:15", action: "New user registered", detail: "john.doe@company.com" },
            { time: "12:45", action: "Course updated", detail: "Aviation Weather" },
            { time: "11:20", action: "Assessment created", detail: "IFR Procedures Quiz" },
          ].map((activity, i) => (
            <div
              key={i}
              className="flex items-center gap-4 py-2 border-b border-green-500/20 last:border-0"
            >
              <span className="text-cyan-400 w-16">{activity.time}</span>
              <span className="text-green-500">{activity.action}</span>
              <span className="text-green-500/70">{activity.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
