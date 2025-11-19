import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          LMS Training Portal
        </h1>
        <p className="text-xl text-center text-gray-600 dark:text-gray-300 mb-12">
          Access training materials synced from GitHub
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Link
            href="/admin/content"
            className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Admin Dashboard
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Manage and sync training content from GitHub
            </p>
          </Link>

          <Link
            href="/training"
            className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Training Materials
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Browse and study available training modules
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
