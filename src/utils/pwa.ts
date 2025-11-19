// PWA Registration and Utilities

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let isInstallable = false;

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

// Register Service Worker
export async function registerSW(): Promise<void> {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });

      console.log('SW registered:', registration.scope);

      // Check for updates periodically
      setInterval(() => {
        registration.update();
      }, 60 * 60 * 1000); // Check every hour
    } catch (error) {
      console.error('SW registration failed:', error);
    }
  }
}

// Listen for install prompt
export function setupInstallPrompt(
  onInstallable: () => void,
  onInstalled: () => void
): void {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    isInstallable = true;
    onInstallable();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    isInstallable = false;
    onInstalled();
  });
}

// Trigger install prompt
export async function installApp(): Promise<boolean> {
  if (!deferredPrompt) return false;

  try {
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      deferredPrompt = null;
      isInstallable = false;
      return true;
    }

    return false;
  } catch (error) {
    console.error('Install prompt failed:', error);
    return false;
  }
}

// Check if app is installable
export function canInstall(): boolean {
  return isInstallable;
}

// Check if app is installed (standalone mode)
export function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

// Check online status
export function isOnline(): boolean {
  return navigator.onLine;
}

// Listen for online/offline changes
export function onConnectionChange(
  callback: (isOnline: boolean) => void
): () => void {
  const handleOnline = () => callback(true);
  const handleOffline = () => callback(false);

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}

// Request persistent storage
export async function requestPersistentStorage(): Promise<boolean> {
  if (navigator.storage && navigator.storage.persist) {
    return await navigator.storage.persist();
  }
  return false;
}

// Get storage estimate
export async function getStorageEstimate(): Promise<{
  usage: number;
  quota: number;
  percentage: number;
} | null> {
  if (navigator.storage && navigator.storage.estimate) {
    const { usage = 0, quota = 0 } = await navigator.storage.estimate();
    return {
      usage,
      quota,
      percentage: quota > 0 ? (usage / quota) * 100 : 0
    };
  }
  return null;
}

// Clear all caches
export async function clearAllCaches(): Promise<void> {
  if ('caches' in window) {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames.map((cacheName) => caches.delete(cacheName))
    );
  }
}

// Background sync registration
export async function registerBackgroundSync(tag: string): Promise<boolean> {
  if ('serviceWorker' in navigator) {
    const registration = await navigator.serviceWorker.ready;
    if ('sync' in registration) {
      try {
        await (registration as ServiceWorkerRegistration & { sync: { register: (tag: string) => Promise<void> } }).sync.register(tag);
        return true;
      } catch (error) {
        console.error('Background sync registration failed:', error);
      }
    }
  }
  return false;
}

// Periodic background sync (if supported)
export async function registerPeriodicSync(
  tag: string,
  minInterval: number
): Promise<boolean> {
  if ('serviceWorker' in navigator) {
    const registration = await navigator.serviceWorker.ready;
    if ('periodicSync' in registration) {
      try {
        const status = await navigator.permissions.query({
          name: 'periodic-background-sync' as PermissionName
        });

        if (status.state === 'granted') {
          await (registration as ServiceWorkerRegistration & {
            periodicSync: { register: (tag: string, options: { minInterval: number }) => Promise<void> }
          }).periodicSync.register(tag, { minInterval });
          return true;
        }
      } catch (error) {
        console.error('Periodic sync registration failed:', error);
      }
    }
  }
  return false;
}
