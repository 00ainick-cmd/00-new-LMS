import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';
import BadgeNotification from '@/components/BadgeNotification';

export const metadata: Metadata = {
  title: 'CAET Learning Hub - Badge & Achievement System',
  description: 'Master your skills and earn badges in the CAET Learning Management System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <BadgeNotification />
      </body>
    </html>
  );
}
