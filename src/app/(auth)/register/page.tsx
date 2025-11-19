"use client";

import { register } from "@/actions/auth";
import Link from "next/link";
import { useState, useTransition } from "react";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await register(formData);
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
            <h1 className="arcade-title text-2xl mb-2">REGISTER</h1>
            <p className="text-gray-400 text-sm">Create your player profile</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-900/50 border-2 border-red-500 text-red-300 text-sm">
              {error}
            </div>
          )}

          {/* Register Form */}
          <form action={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-arcade-cyan mb-2">
                PLAYER NAME
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="arcade-input"
                placeholder="Your name"
                disabled={isPending}
              />
            </div>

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
              <p className="mt-1 text-xs text-gray-500">
                Min 8 chars, with uppercase, lowercase, number & special char
              </p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-arcade-cyan mb-2">
                CONFIRM PASSWORD
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                className="arcade-input"
                placeholder="••••••••"
                disabled={isPending}
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="arcade-button arcade-button-magenta w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "CREATING..." : "CREATE PROFILE"}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link href="/login" className="arcade-link">
              Sign in
            </Link>
          </div>

          {/* Decorative Elements */}
          <div className="mt-8 flex justify-center space-x-2">
            <span className="w-3 h-3 bg-arcade-magenta rounded-full animate-arcade-pulse"></span>
            <span className="w-3 h-3 bg-arcade-cyan rounded-full animate-arcade-pulse delay-100"></span>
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
