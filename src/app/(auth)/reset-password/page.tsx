"use client";

import { resetPassword } from "@/actions/auth";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function ResetPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  async function handleSubmit(formData: FormData) {
    setError(null);
    if (!token) {
      setError("Invalid reset link");
      return;
    }

    formData.append("token", token);

    startTransition(async () => {
      const result = await resetPassword(formData);
      if (result?.error) {
        setError(result.error);
      } else if (result?.success) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/login");
        }, 3000);
      }
    });
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="arcade-card pixel-border scanlines text-center">
            <h1 className="arcade-title text-xl mb-4">INVALID LINK</h1>
            <p className="text-gray-400 mb-6">
              This password reset link is invalid or has expired.
            </p>
            <Link href="/forgot-password" className="arcade-button inline-block">
              REQUEST NEW LINK
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="arcade-card pixel-border scanlines">
          <div className="text-center mb-8">
            <h1 className="arcade-title text-xl mb-2">RESET PASSWORD</h1>
            <p className="text-gray-400 text-sm">Enter your new password</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-900/50 border-2 border-red-500 text-red-300 text-sm">
              {error}
            </div>
          )}

          {success ? (
            <div className="text-center">
              <div className="mb-6 p-4 bg-green-900/50 border-2 border-green-500 text-green-300">
                <p className="font-medium">Password reset successful!</p>
                <p className="text-sm mt-2">
                  Redirecting you to login...
                </p>
              </div>
            </div>
          ) : (
            <form action={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-arcade-cyan mb-2">
                  NEW PASSWORD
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
                className="arcade-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? "RESETTING..." : "RESET PASSWORD"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
