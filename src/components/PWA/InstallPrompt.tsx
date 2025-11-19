import { useState, useEffect } from 'react';
import { setupInstallPrompt, installApp, canInstall, isStandalone } from '../../utils/pwa';
import styles from './InstallPrompt.module.css';

export default function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Don't show if already installed or dismissed
    if (isStandalone()) return;

    const dismissedAt = localStorage.getItem('installPromptDismissed');
    if (dismissedAt) {
      const daysSinceDismissed = (Date.now() - parseInt(dismissedAt)) / (1000 * 60 * 60 * 24);
      if (daysSinceDismissed < 7) {
        setDismissed(true);
        return;
      }
    }

    setupInstallPrompt(
      () => setShowPrompt(true),
      () => setShowPrompt(false)
    );

    // Also check if we can install immediately
    if (canInstall()) {
      setShowPrompt(true);
    }
  }, []);

  const handleInstall = async () => {
    const installed = await installApp();
    if (installed) {
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDismissed(true);
    localStorage.setItem('installPromptDismissed', Date.now().toString());
  };

  if (!showPrompt || dismissed) return null;

  return (
    <div className={styles.prompt}>
      <div className={styles.content}>
        <div className={styles.icon}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
          </svg>
        </div>
        <div className={styles.text}>
          <h3 className={`${styles.title} pixel-text`}>Install App</h3>
          <p className={styles.description}>
            Install Retro LMS for offline access and a better experience!
          </p>
        </div>
      </div>
      <div className={styles.actions}>
        <button
          className={`${styles.button} ${styles.dismiss}`}
          onClick={handleDismiss}
        >
          Later
        </button>
        <button
          className={`${styles.button} ${styles.install}`}
          onClick={handleInstall}
        >
          Install
        </button>
      </div>
    </div>
  );
}
