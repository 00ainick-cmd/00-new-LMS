// IndexedDB utilities using idb library
import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'retro-lms-db';
const DB_VERSION = 1;

interface LMSDatabase {
  modules: {
    key: string;
    value: {
      id: string;
      title: string;
      content: string;
      downloadedAt: number;
      size: number;
    };
  };
  progress: {
    key: string;
    value: {
      id: string;
      moduleId: string;
      progress: number;
      completed: boolean;
      lastUpdated: number;
      synced: boolean;
    };
  };
  badges: {
    key: string;
    value: {
      id: string;
      name: string;
      icon: string;
      earnedAt: number;
    };
  };
  pendingSync: {
    key: string;
    value: {
      id: string;
      type: 'progress' | 'assessment' | 'chat';
      data: unknown;
      createdAt: number;
    };
  };
  settings: {
    key: string;
    value: {
      key: string;
      value: unknown;
    };
  };
}

let dbInstance: IDBPDatabase<LMSDatabase> | null = null;

// Initialize database
export async function initDB(): Promise<IDBPDatabase<LMSDatabase>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<LMSDatabase>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Modules store
      if (!db.objectStoreNames.contains('modules')) {
        db.createObjectStore('modules', { keyPath: 'id' });
      }

      // Progress store
      if (!db.objectStoreNames.contains('progress')) {
        const progressStore = db.createObjectStore('progress', { keyPath: 'id' });
        progressStore.createIndex('moduleId', 'moduleId');
        progressStore.createIndex('synced', 'synced');
      }

      // Badges store
      if (!db.objectStoreNames.contains('badges')) {
        db.createObjectStore('badges', { keyPath: 'id' });
      }

      // Pending sync store
      if (!db.objectStoreNames.contains('pendingSync')) {
        const syncStore = db.createObjectStore('pendingSync', { keyPath: 'id' });
        syncStore.createIndex('type', 'type');
      }

      // Settings store
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    }
  });

  return dbInstance;
}

// Module operations
export async function saveModule(module: LMSDatabase['modules']['value']): Promise<void> {
  const db = await initDB();
  await db.put('modules', module);
}

export async function getModule(id: string): Promise<LMSDatabase['modules']['value'] | undefined> {
  const db = await initDB();
  return db.get('modules', id);
}

export async function getAllModules(): Promise<LMSDatabase['modules']['value'][]> {
  const db = await initDB();
  return db.getAll('modules');
}

export async function deleteModule(id: string): Promise<void> {
  const db = await initDB();
  await db.delete('modules', id);
}

// Progress operations
export async function saveProgress(progress: LMSDatabase['progress']['value']): Promise<void> {
  const db = await initDB();
  await db.put('progress', progress);
}

export async function getProgress(moduleId: string): Promise<LMSDatabase['progress']['value'] | undefined> {
  const db = await initDB();
  const index = db.transaction('progress').store.index('moduleId');
  return index.get(moduleId);
}

export async function getAllProgress(): Promise<LMSDatabase['progress']['value'][]> {
  const db = await initDB();
  return db.getAll('progress');
}

export async function getUnsyncedProgress(): Promise<LMSDatabase['progress']['value'][]> {
  const db = await initDB();
  const index = db.transaction('progress').store.index('synced');
  return index.getAll(false);
}

export async function markProgressSynced(id: string): Promise<void> {
  const db = await initDB();
  const progress = await db.get('progress', id);
  if (progress) {
    progress.synced = true;
    await db.put('progress', progress);
  }
}

// Badges operations
export async function saveBadge(badge: LMSDatabase['badges']['value']): Promise<void> {
  const db = await initDB();
  await db.put('badges', badge);
}

export async function getAllBadges(): Promise<LMSDatabase['badges']['value'][]> {
  const db = await initDB();
  return db.getAll('badges');
}

// Pending sync operations
export async function addPendingSync(item: Omit<LMSDatabase['pendingSync']['value'], 'id' | 'createdAt'>): Promise<void> {
  const db = await initDB();
  await db.put('pendingSync', {
    ...item,
    id: crypto.randomUUID(),
    createdAt: Date.now()
  });
}

export async function getPendingSync(): Promise<LMSDatabase['pendingSync']['value'][]> {
  const db = await initDB();
  return db.getAll('pendingSync');
}

export async function clearPendingSync(id: string): Promise<void> {
  const db = await initDB();
  await db.delete('pendingSync', id);
}

// Settings operations
export async function saveSetting(key: string, value: unknown): Promise<void> {
  const db = await initDB();
  await db.put('settings', { key, value });
}

export async function getSetting<T>(key: string): Promise<T | undefined> {
  const db = await initDB();
  const setting = await db.get('settings', key);
  return setting?.value as T | undefined;
}

// Storage info
export async function getStorageUsage(): Promise<number> {
  const db = await initDB();
  let totalSize = 0;

  const modules = await db.getAll('modules');
  modules.forEach(m => {
    totalSize += m.size || 0;
  });

  return totalSize;
}

// Clear all data
export async function clearAllData(): Promise<void> {
  const db = await initDB();
  await db.clear('modules');
  await db.clear('progress');
  await db.clear('badges');
  await db.clear('pendingSync');
  // Keep settings
}
