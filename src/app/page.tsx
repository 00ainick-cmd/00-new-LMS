import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();

  // If logged in, redirect to dashboard
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        {/* Logo/Title */}
        <h1 className="font-arcade text-4xl md:text-5xl text-arcade-cyan mb-4 animate-arcade-pulse">
          ARCADE LMS
        </h1>
        <p className="text-gray-400 text-lg mb-8">
          Level up your learning with our retro-styled Learning Management System
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link href="/login" className="arcade-button w-full sm:w-auto">
            LOGIN
          </Link>
          <Link href="/register" className="arcade-button arcade-button-magenta w-full sm:w-auto">
            REGISTER
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="arcade-card text-center">
            <div className="text-3xl mb-3">🎮</div>
            <h3 className="font-arcade text-xs text-arcade-cyan mb-2">GAMIFIED</h3>
            <p className="text-gray-400 text-sm">Earn achievements and track your progress</p>
          </div>
          <div className="arcade-card text-center" style={{ borderColor: "#ff00ff", boxShadow: "0 0 10px #ff00ff" }}>
            <div className="text-3xl mb-3">📚</div>
            <h3 className="font-arcade text-xs text-arcade-magenta mb-2">COURSES</h3>
            <p className="text-gray-400 text-sm">Access a library of learning content</p>
          </div>
          <div className="arcade-card text-center" style={{ borderColor: "#ffff00", boxShadow: "0 0 10px #ffff00" }}>
            <div className="text-3xl mb-3">🏆</div>
            <h3 className="font-arcade text-xs text-arcade-yellow mb-2">COMPETE</h3>
            <p className="text-gray-400 text-sm">Challenge yourself and others</p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="mt-12 flex justify-center space-x-3">
          <span className="w-4 h-4 bg-arcade-cyan animate-arcade-pulse"></span>
          <span className="w-4 h-4 bg-arcade-magenta animate-arcade-pulse delay-100"></span>
          <span className="w-4 h-4 bg-arcade-yellow animate-arcade-pulse delay-200"></span>
        </div>

        {/* Footer */}
        <p className="mt-8 text-xs text-gray-600">
          © 2024 ARCADE LMS • PRESS START TO BEGIN
        </p>
      </div>
    </div>
  );
}
