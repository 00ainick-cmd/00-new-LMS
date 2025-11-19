import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDataMode } from '../../contexts/DataModeContext';
import { clearAllCaches, getStorageEstimate, requestPersistentStorage, isStandalone } from '../../utils/pwa';
import { clearAllData, getStorageUsage } from '../../utils/db';
import styles from './Settings.module.css';

export default function Settings() {
  const { dataMode, setDataMode } = useDataMode();
  const [storageInfo, setStorageInfo] = useState<{ used: string; total: string; percentage: number } | null>(null);
  const [notifications, setNotifications] = useState(false);
  const [isPersistent, setIsPersistent] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    loadStorageInfo();
    checkPermissions();
    setIsInstalled(isStandalone());
  }, []);

  const loadStorageInfo = async () => {
    const estimate = await getStorageEstimate();
    const offlineUsage = await getStorageUsage();

    if (estimate) {
      setStorageInfo({
        used: formatBytes(estimate.usage + offlineUsage),
        total: formatBytes(estimate.quota),
        percentage: estimate.percentage
      });
    }
  };

  const checkPermissions = async () => {
    if ('Notification' in window) {
      setNotifications(Notification.permission === 'granted');
    }

    if (navigator.storage && navigator.storage.persisted) {
      const persistent = await navigator.storage.persisted();
      setIsPersistent(persistent);
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
  };

  const handleRequestPersistence = async () => {
    const granted = await requestPersistentStorage();
    setIsPersistent(granted);
  };

  const handleRequestNotifications = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotifications(permission === 'granted');
    }
  };

  const handleClearCache = async () => {
    if (confirm('Clear all cached data? Downloaded content will need to be re-downloaded.')) {
      await clearAllCaches();
      await loadStorageInfo();
    }
  };

  const handleClearData = async () => {
    if (confirm('Clear all offline data including progress? This cannot be undone.')) {
      await clearAllData();
      await loadStorageInfo();
    }
  };

  return (
    <div className={styles.settings}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text glow`}>SETTINGS</h1>
      </div>

      {/* App Status */}
      <motion.div
        className={styles.section}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className={`${styles.sectionTitle} pixel-text`}>APP STATUS</h2>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>Installation</span>
          <span className={`${styles.statusValue} ${isInstalled ? styles.active : ''}`}>
            {isInstalled ? 'Installed' : 'Browser'}
          </span>
        </div>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>Persistent Storage</span>
          <span className={`${styles.statusValue} ${isPersistent ? styles.active : ''}`}>
            {isPersistent ? 'Enabled' : 'Disabled'}
          </span>
        </div>
        {!isPersistent && (
          <button className={`btn ${styles.actionBtn}`} onClick={handleRequestPersistence}>
            Request Persistent Storage
          </button>
        )}
      </motion.div>

      {/* Data Mode */}
      <motion.div
        className={styles.section}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className={`${styles.sectionTitle} pixel-text`}>DATA MODE</h2>
        <p className={styles.sectionDesc}>
          Reduced mode uses less data by loading lower quality images
        </p>
        <div className={styles.toggleGroup}>
          <button
            className={`${styles.toggleBtn} ${dataMode === 'normal' ? styles.active : ''}`}
            onClick={() => setDataMode('normal')}
          >
            Normal
          </button>
          <button
            className={`${styles.toggleBtn} ${dataMode === 'reduced' ? styles.active : ''}`}
            onClick={() => setDataMode('reduced')}
          >
            Reduced
          </button>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        className={styles.section}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className={`${styles.sectionTitle} pixel-text`}>NOTIFICATIONS</h2>
        <div className={styles.statusItem}>
          <span className={styles.statusLabel}>Push Notifications</span>
          <span className={`${styles.statusValue} ${notifications ? styles.active : ''}`}>
            {notifications ? 'Enabled' : 'Disabled'}
          </span>
        </div>
        {!notifications && 'Notification' in window && (
          <button className={`btn ${styles.actionBtn}`} onClick={handleRequestNotifications}>
            Enable Notifications
          </button>
        )}
      </motion.div>

      {/* Storage */}
      <motion.div
        className={styles.section}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className={`${styles.sectionTitle} pixel-text`}>STORAGE</h2>
        {storageInfo && (
          <>
            <div className={styles.storageInfo}>
              <span>{storageInfo.used} used of {storageInfo.total}</span>
            </div>
            <div className={styles.storageBar}>
              <div
                className={styles.storageFill}
                style={{ width: `${Math.min(storageInfo.percentage, 100)}%` }}
              />
            </div>
          </>
        )}
        <div className={styles.storageActions}>
          <button className={`btn ${styles.actionBtn}`} onClick={handleClearCache}>
            Clear Cache
          </button>
          <button className={`btn btn-secondary ${styles.actionBtn}`} onClick={handleClearData}>
            Clear All Data
          </button>
        </div>
      </motion.div>

      {/* About */}
      <motion.div
        className={styles.section}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className={`${styles.sectionTitle} pixel-text`}>ABOUT</h2>
        <div className={styles.aboutInfo}>
          <div className={styles.aboutItem}>
            <span className={styles.aboutLabel}>Version</span>
            <span className={styles.aboutValue}>1.0.0</span>
          </div>
          <div className={styles.aboutItem}>
            <span className={styles.aboutLabel}>Build</span>
            <span className={styles.aboutValue}>PWA Mobile</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
