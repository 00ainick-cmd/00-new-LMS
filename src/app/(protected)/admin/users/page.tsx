import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminUsersPage() {
  const session = await auth();

  if (session?.user?.role !== "admin") {
    redirect("/dashboard");
  }

  const users = await db.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="arcade-title text-xl">USER MANAGEMENT</h1>
        <Link href="/admin/users/new" className="arcade-button arcade-button-magenta">
          CREATE USER
        </Link>
      </div>

      <div className="arcade-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-arcade-cyan/30">
                <th className="text-left py-3 px-4 text-arcade-cyan text-sm font-arcade">NAME</th>
                <th className="text-left py-3 px-4 text-arcade-cyan text-sm font-arcade">EMAIL</th>
                <th className="text-left py-3 px-4 text-arcade-cyan text-sm font-arcade">ROLE</th>
                <th className="text-left py-3 px-4 text-arcade-cyan text-sm font-arcade">JOINED</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-800 hover:bg-arcade-darker/50">
                    <td className="py-3 px-4">{user.name || "-"}</td>
                    <td className="py-3 px-4 text-arcade-cyan">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className={`capitalize ${user.role === "admin" ? "text-arcade-magenta" : "text-gray-400"}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-500 text-sm">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center">
        <Link href="/admin" className="arcade-link">
          Back to Admin Panel
        </Link>
      </div>
    </div>
  );
}
