import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Register() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    displayName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          displayName: formData.displayName || formData.username,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      toast.success('🎮 Account created! Please login.');
      router.push('/login');
    } catch (error: any) {
      toast.error(error.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Register | RetroChat</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-retro-darker p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="font-pixel text-2xl text-retro-accent mb-2">
              RETROCHAT
            </h1>
            <p className="text-retro-text-secondary text-sm">
              Create your character
            </p>
          </div>

          {/* Registration Form */}
          <div className="retro-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-retro-text-secondary mb-2">
                  USERNAME
                </label>
                <input
                  type="text"
                  className="retro-input"
                  placeholder="player1"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  required
                  pattern="[a-zA-Z0-9_]+"
                  title="Only letters, numbers, and underscores"
                />
              </div>

              <div>
                <label className="block text-sm text-retro-text-secondary mb-2">
                  DISPLAY NAME
                </label>
                <input
                  type="text"
                  className="retro-input"
                  placeholder="Player One"
                  value={formData.displayName}
                  onChange={(e) =>
                    setFormData({ ...formData, displayName: e.target.value })
                  }
                />
              </div>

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
                  minLength={6}
                />
              </div>

              <div>
                <label className="block text-sm text-retro-text-secondary mb-2">
                  CONFIRM PASSWORD
                </label>
                <input
                  type="password"
                  className="retro-input"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="retro-btn retro-btn-primary w-full mt-6"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                    CREATING...
                  </span>
                ) : (
                  'CREATE CHARACTER'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-retro-text-secondary text-sm">
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="text-retro-accent hover:underline"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
