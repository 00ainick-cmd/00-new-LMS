'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

interface ContentItem {
  id: string;
  category: string;
  module: string;
  title: string;
  description: string | null;
  order: number;
  syncedAt: string;
  updatedAt: string;
}

interface SyncStatus {
  lastSync: {
    id: string;
    status: string;
    message: string | null;
    filesAdded: number;
    filesUpdated: number;
    filesDeleted: number;
    startedAt: string;
    completedAt: string | null;
  } | null;
  contentCount: number;
  categories: { name: string; count: number }[];
}

export default function AdminContentPage() {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch content and sync status
  const fetchData = useCallback(async () => {
    try {
      const [contentRes, statusRes] = await Promise.all([
        fetch('/api/content/list'),
        fetch('/api/content/sync'),
      ]);

      if (contentRes.ok) {
        const contentData = await contentRes.json();
        setContent(contentData);
      }

      if (statusRes.ok) {
        const statusData = await statusRes.json();
        setSyncStatus(statusData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Sync from GitHub
  const handleSync = async () => {
    setIsSyncing(true);
    setSyncMessage(null);

    try {
      const response = await fetch('/api/content/sync', {
        method: 'POST',
      });

      const data = await response.json();

      if (response.ok) {
        setSyncMessage(`Sync successful: ${data.stats.filesAdded} added, ${data.stats.filesUpdated} updated, ${data.stats.filesDeleted} deleted`);
        fetchData(); // Refresh data
      } else {
        setSyncMessage(`Sync failed: ${data.error}`);
      }
    } catch (error) {
      setSyncMessage('Sync failed: Network error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Update content order
  const handleReorder = async (id: string, newOrder: number) => {
    try {
      const response = await fetch(`/api/content/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: newOrder }),
      });

      if (response.ok) {
        fetchData(); // Refresh data
      }
    } catch (error) {
      console.error('Error reordering:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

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
                Content Management
              </h1>
            </div>

            <button
              onClick={handleSync}
              disabled={isSyncing}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                isSyncing
                  ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isSyncing ? 'Syncing...' : 'Sync from GitHub'}
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        {/* Sync status message */}
        {syncMessage && (
          <div className={`mb-6 p-4 rounded-lg ${
            syncMessage.includes('successful')
              ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800'
              : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800'
          }`}>
            {syncMessage}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Total Content
            </h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {syncStatus?.contentCount || 0}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Categories
            </h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {syncStatus?.categories.length || 0}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Last Sync
            </h3>
            <p className="text-sm text-gray-900 dark:text-white">
              {syncStatus?.lastSync
                ? formatDate(syncStatus.lastSync.completedAt || syncStatus.lastSync.startedAt)
                : 'Never'}
            </p>
            {syncStatus?.lastSync && (
              <p className={`text-xs mt-1 ${
                syncStatus.lastSync.status === 'success'
                  ? 'text-green-600 dark:text-green-400'
                  : syncStatus.lastSync.status === 'error'
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-yellow-600 dark:text-yellow-400'
              }`}>
                {syncStatus.lastSync.status}
              </p>
            )}
          </div>
        </div>

        {/* Content table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Synced Content
            </h2>
          </div>

          {content.length === 0 ? (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No content synced yet. Click &quot;Sync from GitHub&quot; to get started.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Order
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Module
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Last Updated
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {content.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="number"
                          value={item.order}
                          onChange={(e) => handleReorder(item.id, parseInt(e.target.value))}
                          className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {item.title}
                        </div>
                        {item.description && (
                          <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                            {item.description}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {item.category}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {item.module}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(item.syncedAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Link
                          href={`/training/${item.category}/${item.module}`}
                          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Category breakdown */}
        {syncStatus?.categories && syncStatus.categories.length > 0 && (
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Content by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {syncStatus.categories.map(cat => (
                <div key={cat.name} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{cat.name}</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{cat.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
