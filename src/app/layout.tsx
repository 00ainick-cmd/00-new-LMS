import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Student Analytics Dashboard',
  description: 'Track your learning progress with arcade-style analytics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
