import { Octokit } from '@octokit/rest';
import matter from 'gray-matter';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const owner = process.env.GITHUB_OWNER || '';
const repo = process.env.GITHUB_REPO || '';

export interface ContentFile {
  category: string;
  module: string;
  title: string;
  description?: string;
  content: string;
  order: number;
  githubPath: string;
  sha: string;
}

export interface GitHubFile {
  name: string;
  path: string;
  sha: string;
  type: 'file' | 'dir';
  download_url?: string;
}

// Get repository contents at a specific path
export async function getRepoContents(path: string = ''): Promise<GitHubFile[]> {
  try {
    const response = await octokit.repos.getContent({
      owner,
      repo,
      path,
    });

    if (Array.isArray(response.data)) {
      return response.data.map((item) => ({
        name: item.name,
        path: item.path,
        sha: item.sha,
        type: item.type as 'file' | 'dir',
        download_url: item.download_url || undefined,
      }));
    }

    return [];
  } catch (error) {
    console.error(`Error fetching contents at ${path}:`, error);
    throw error;
  }
}

// Get file content from GitHub
export async function getFileContent(path: string): Promise<string> {
  try {
    const response = await octokit.repos.getContent({
      owner,
      repo,
      path,
    });

    if ('content' in response.data && response.data.content) {
      return Buffer.from(response.data.content, 'base64').toString('utf-8');
    }

    throw new Error('File content not found');
  } catch (error) {
    console.error(`Error fetching file ${path}:`, error);
    throw error;
  }
}

// Parse markdown with frontmatter
export function parseMarkdown(content: string): {
  data: Record<string, unknown>;
  content: string;
} {
  const { data, content: markdownContent } = matter(content);
  return { data, content: markdownContent };
}

// Fetch all training content from GitHub
export async function fetchAllContent(): Promise<ContentFile[]> {
  const contents: ContentFile[] = [];

  // Get top-level directories (categories)
  const categories = await getRepoContents('');

  for (const category of categories) {
    if (category.type !== 'dir') continue;

    // Get modules within each category
    const modules = await getRepoContents(category.path);

    for (const module of modules) {
      if (module.type !== 'dir') continue;

      // Look for index.md in each module
      const moduleContents = await getRepoContents(module.path);
      const indexFile = moduleContents.find(f => f.name === 'index.md');

      if (!indexFile) continue;

      // Fetch and parse the markdown content
      const rawContent = await getFileContent(indexFile.path);
      const { data, content } = parseMarkdown(rawContent);

      // Transform image URLs to GitHub raw URLs
      const transformedContent = transformImageUrls(content, module.path);

      contents.push({
        category: category.name,
        module: module.name,
        title: (data.title as string) || formatTitle(module.name),
        description: data.description as string | undefined,
        content: transformedContent,
        order: (data.order as number) || extractOrderFromName(module.name),
        githubPath: indexFile.path,
        sha: indexFile.sha,
      });
    }
  }

  return contents;
}

// Transform relative image URLs to GitHub raw URLs
function transformImageUrls(content: string, modulePath: string): string {
  // Match markdown image syntax: ![alt](url)
  return content.replace(
    /!\[([^\]]*)\]\((?!https?:\/\/)([^)]+)\)/g,
    (match, alt, url) => {
      const fullUrl = `https://raw.githubusercontent.com/${owner}/${repo}/main/${modulePath}/${url}`;
      return `![${alt}](${fullUrl})`;
    }
  );
}

// Format module name to title (e.g., "module-1-basics" -> "Module 1: Basics")
function formatTitle(name: string): string {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
    .replace(/Module (\d+) /, 'Module $1: ');
}

// Extract order number from module name (e.g., "module-1-basics" -> 1)
function extractOrderFromName(name: string): number {
  const match = name.match(/module-(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export { octokit };
