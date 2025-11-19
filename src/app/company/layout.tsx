import CompanySidebar from '@/components/CompanySidebar';

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      <CompanySidebar />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
