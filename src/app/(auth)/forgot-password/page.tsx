"use client";

import { forgotPassword } from "@/actions/auth";
import Link from "next/link";
import { useState, useTransition } from "react";

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await forgotPassword(formData);
      if (result?.error) {
        setError(result.error);
      } else if (result?.success) {
        setSuccess(true);
      }
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="arcade-card pixel-border scanlines">
          <div className="text-center mb-8">
            <h1 className="arcade-title text-xl mb-2">FORGOT PASSWORD</h1>
            <p className="text-gray-400 text-sm">Enter your email to reset</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-900/50 border-2 border-red-500 text-red-300 text-sm">
              {error}
            </div>
          )}

          {success ? (
            <div className="text-center">
              <div className="mb-6 p-4 bg-green-900/50 border-2 border-green-500 text-green-300">
                <p className="font-medium">Check your email!</p>
                <p className="text-sm mt-2">
                  If an account exists with that email, we&apos;ve sent a password reset link.
                </p>
              </div>
              <Link href="/login" className="arcade-button inline-block">
                BACK TO LOGIN
              </Link>
            </div>
          ) : (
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

              <button
                type="submit"
                disabled={isPending}
                className="arcade-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? "SENDING..." : "SEND RESET LINK"}
              </button>

              <div className="text-center">
                <Link href="/login" className="arcade-link text-sm">
                  Back to login
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
