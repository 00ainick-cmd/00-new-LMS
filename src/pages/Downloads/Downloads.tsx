import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getAllModules, deleteModule, getStorageUsage } from '../../utils/db';
import styles from './Downloads.module.css';

interface DownloadedModule {
  id: string;
  title: string;
  downloadedAt: number;
  size: number;
}

export default function Downloads() {
  const [downloads, setDownloads] = useState<DownloadedModule[]>([]);
  const [totalSize, setTotalSize] = useState(0);

  useEffect(() => {
    loadDownloads();
  }, []);

  const loadDownloads = async () => {
    const modules = await getAllModules();
    setDownloads(modules);

    const usage = await getStorageUsage();
    setTotalSize(usage);
  };

  const handleDelete = async (id: string) => {
    await deleteModule(id);
    await loadDownloads();
  };

  const handleDeleteAll = async () => {
    if (confirm('Delete all downloaded content?')) {
      for (const download of downloads) {
        await deleteModule(download.id);
      }
      await loadDownloads();
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className={styles.downloads}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text glow`}>DOWNLOADS</h1>
        <p className={styles.subtitle}>Manage offline content</p>
      </div>

      <motion.div
        className={styles.summary}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.summaryItem}>
          <span className={styles.summaryValue}>{downloads.length}</span>
          <span className={styles.summaryLabel}>Items</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryValue}>{formatBytes(totalSize)}</span>
          <span className={styles.summaryLabel}>Total Size</span>
        </div>
      </motion.div>

      {downloads.length > 0 && (
        <button
          className={`btn btn-secondary ${styles.deleteAllBtn}`}
          onClick={handleDeleteAll}
        >
          Delete All Downloads
        </button>
      )}

      {downloads.length === 0 ? (
        <motion.div
          className={styles.empty}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className={styles.emptyIcon}>📥</span>
          <p className={styles.emptyText}>No downloaded content</p>
          <p className={styles.emptyHint}>
            Download modules from the Modules page to access them offline
          </p>
        </motion.div>
      ) : (
        <div className={styles.list}>
          {downloads.map((download, index) => (
            <motion.div
              key={download.id}
              className={styles.downloadItem}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className={styles.downloadInfo}>
                <h3 className={styles.downloadTitle}>{download.title}</h3>
                <div className={styles.downloadMeta}>
                  <span>{formatBytes(download.size)}</span>
                  <span>•</span>
                  <span>{formatDate(download.downloadedAt)}</span>
                </div>
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => handleDelete(download.id)}
                aria-label={`Delete ${download.title}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                </svg>
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
