import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard - LMS',
  description: 'Admin analytics and management dashboard'
};

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
