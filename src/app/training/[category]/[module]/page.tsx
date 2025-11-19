import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { getFromCache, setInCache } from '@/lib/redis';
import ContentViewer from '@/components/ContentViewer';

interface PageProps {
  params: {
    category: string;
    module: string;
  };
}

async function getContent(category: string, module: string) {
  // Try cache first
  const cacheKey = `content:${category}:${module}`;
  const cached = await getFromCache(cacheKey);
  if (cached) {
    return cached;
  }

  // Fetch from database
  const content = await prisma.trainingContent.findUnique({
    where: {
      category_module: {
        category,
        module,
      },
    },
  });

  if (content) {
    await setInCache(cacheKey, content, 3600);
  }

  return content;
}

async function getNavigation(category: string, currentOrder: number) {
  // Get all modules in the same category for navigation
  const modules = await prisma.trainingContent.findMany({
    where: { category },
    select: {
      category: true,
      module: true,
      title: true,
      order: true,
    },
    orderBy: { order: 'asc' },
  });

  const currentIndex = modules.findIndex(m => m.order === currentOrder);

  return {
    prev: currentIndex > 0 ? modules[currentIndex - 1] : undefined,
    next: currentIndex < modules.length - 1 ? modules[currentIndex + 1] : undefined,
  };
}

export async function generateMetadata({ params }: PageProps) {
  const content = await getContent(params.category, params.module);

  if (!content) {
    return {
      title: 'Not Found',
    };
  }

  return {
    title: `${content.title} | LMS Training`,
    description: content.description || `Training module: ${content.title}`,
  };
}

export default async function ModulePage({ params }: PageProps) {
  const content = await getContent(params.category, params.module);

  if (!content) {
    notFound();
  }

  const navigation = await getNavigation(params.category, content.order);

  return (
    <ContentViewer
      content={{
        id: content.id,
        category: content.category,
        module: content.module,
        title: content.title,
        description: content.description || undefined,
        content: content.content,
        order: content.order,
      }}
      navigation={navigation}
    />
  );
}
