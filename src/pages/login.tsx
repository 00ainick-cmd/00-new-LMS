import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Login() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success('🎮 Welcome back, Player!');
        router.push('/community');
      }
    } catch {
      toast.error('An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Login | RetroChat</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-retro-darker p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="font-pixel text-2xl text-retro-accent mb-2">
              RETROCHAT
            </h1>
            <p className="text-retro-text-secondary text-sm">
              Press START to continue
            </p>
          </div>

          {/* Login Form */}
          <div className="retro-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm text-retro-text-secondary mb-2">
                  EMAIL
                </label>
                <input
                  type="email"
                  className="retro-input"
                  placeholder="player@game.dev"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-retro-text-secondary mb-2">
                  PASSWORD
                </label>
                <input
                  type="password"
                  className="retro-input"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="retro-btn retro-btn-primary w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                    LOADING...
                  </span>
                ) : (
                  'START GAME'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-retro-text-secondary text-sm">
                New player?{' '}
                <Link
                  href="/register"
                  className="text-retro-accent hover:underline"
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>

          {/* Demo credentials */}
          <div className="mt-6 text-center">
            <p className="text-retro-text-secondary text-xs mb-2">
              Demo credentials:
            </p>
            <code className="text-retro-pink text-xs">
              admin@retrochat.dev / password123
            </code>
          </div>
        </div>
      </div>
    </>
  );
}
