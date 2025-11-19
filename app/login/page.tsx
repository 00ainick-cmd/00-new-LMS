'use client'

import * as React from 'react'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (result?.error) {
      setError('Invalid email or password')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-arcade-dark">
      <Header />
      <main className="container py-20">
        <Card className="max-w-md mx-auto bg-arcade-grid border-neon-blue">
          <CardHeader className="text-center">
            <CardTitle className="font-pixel text-lg text-neon-blue">
              CONTINUE GAME
            </CardTitle>
            <CardDescription>
              Enter your credentials to resume
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 text-sm text-neon-pink bg-neon-pink/10 border border-neon-pink rounded">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="player@arcade.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                />
              </div>
              <Button
                type="submit"
                variant="retro"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'LOADING...' : 'PRESS START'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <Link
                href="/forgot-password"
                className="text-neon-pink hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <div className="mt-4 text-center text-sm text-muted-foreground">
              New player?{' '}
              <Link href="/register" className="text-neon-green hover:underline">
                Create account
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
