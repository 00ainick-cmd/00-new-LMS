"use client";

import { login } from "@/actions/auth";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  async function handleSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await login(formData);
      if (result?.error) {
        setError(result.error);
      }
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Arcade Cabinet Frame */}
        <div className="arcade-card pixel-border scanlines">
          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="arcade-title text-2xl mb-2">LOGIN</h1>
            <p className="text-gray-400 text-sm">Insert credentials to continue</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-900/50 border-2 border-red-500 text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form action={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-arcade-cyan mb-2">
                EMAIL
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="arcade-input"
                placeholder="player@arcade.com"
                disabled={isPending}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-arcade-cyan mb-2">
                PASSWORD
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="arcade-input"
                placeholder="••••••••"
                disabled={isPending}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <Link href="/forgot-password" className="arcade-link">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="arcade-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "LOADING..." : "START GAME"}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center text-sm text-gray-400">
            New player?{" "}
            <Link href="/register" className="arcade-link">
              Create account
            </Link>
          </div>

          {/* Decorative Elements */}
          <div className="mt-8 flex justify-center space-x-2">
            <span className="w-3 h-3 bg-arcade-cyan rounded-full animate-arcade-pulse"></span>
            <span className="w-3 h-3 bg-arcade-magenta rounded-full animate-arcade-pulse delay-100"></span>
            <span className="w-3 h-3 bg-arcade-yellow rounded-full animate-arcade-pulse delay-200"></span>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-4 text-center text-xs text-gray-600">
          © 2024 ARCADE LMS • ALL RIGHTS RESERVED
        </p>
      </div>
    </div>
  );
}
