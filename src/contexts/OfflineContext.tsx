import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { isOnline, onConnectionChange } from '../utils/pwa';

interface OfflineContextType {
  online: boolean;
  offlineReady: boolean;
  setOfflineReady: (ready: boolean) => void;
}

const OfflineContext = createContext<OfflineContextType | null>(null);

export function OfflineProvider({ children }: { children: ReactNode }) {
  const [online, setOnline] = useState(isOnline());
  const [offlineReady, setOfflineReady] = useState(false);

  useEffect(() => {
    const cleanup = onConnectionChange(setOnline);
    return cleanup;
  }, []);

  return (
    <OfflineContext.Provider value={{ online, offlineReady, setOfflineReady }}>
      {children}
    </OfflineContext.Provider>
  );
}

export function useOffline() {
  const context = useContext(OfflineContext);
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider');
  }
  return context;
}
