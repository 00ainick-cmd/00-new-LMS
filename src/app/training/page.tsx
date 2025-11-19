import Link from 'next/link';
import { prisma } from '@/lib/db';
import { getFromCache, setInCache } from '@/lib/redis';

interface ContentItem {
  id: string;
  category: string;
  module: string;
  title: string;
  description: string | null;
  order: number;
}

interface CategoryGroup {
  category: string;
  modules: ContentItem[];
}

async function getTrainingContent(): Promise<CategoryGroup[]> {
  // Try cache first
  const cached = await getFromCache<CategoryGroup[]>('content:categories:all');
  if (cached) {
    return cached;
  }

  // Fetch from database
  const content = await prisma.trainingContent.findMany({
    select: {
      id: true,
      category: true,
      module: true,
      title: true,
      description: true,
      order: true,
    },
    orderBy: [{ category: 'asc' }, { order: 'asc' }],
  });

  // Group by category
  const grouped = content.reduce((acc, item) => {
    const existing = acc.find(g => g.category === item.category);
    if (existing) {
      existing.modules.push(item);
    } else {
      acc.push({ category: item.category, modules: [item] });
    }
    return acc;
  }, [] as CategoryGroup[]);

  // Cache the result
  await setInCache('content:categories:all', grouped, 3600);

  return grouped;
}

function formatCategoryName(category: string): string {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default async function TrainingPage() {
  const categories = await getTrainingContent();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                &larr; Home
              </Link>
              <h1 className="text-3xl font-bold mt-2 text-gray-900 dark:text-white">
                Training Materials
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {categories.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              No training content available yet.
            </p>
            <Link
              href="/admin/content"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Sync content from GitHub &rarr;
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {categories.map(category => (
              <section key={category.category}>
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {formatCategoryName(category.category)}
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {category.modules.map(module => (
                    <Link
                      key={module.id}
                      href={`/training/${module.category}/${module.module}`}
                      className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            {module.title}
                          </h3>
                          {module.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                              {module.description}
                            </p>
                          )}
                        </div>
                        <span className="text-gray-400 dark:text-gray-500">
                          &rarr;
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
