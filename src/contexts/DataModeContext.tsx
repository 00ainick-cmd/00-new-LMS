import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getSetting, saveSetting } from '../utils/db';

type DataMode = 'normal' | 'reduced';

interface DataModeContextType {
  dataMode: DataMode;
  setDataMode: (mode: DataMode) => void;
  isReducedData: boolean;
}

const DataModeContext = createContext<DataModeContextType | null>(null);

export function DataModeProvider({ children }: { children: ReactNode }) {
  const [dataMode, setDataModeState] = useState<DataMode>('normal');

  useEffect(() => {
    // Load saved preference
    getSetting<DataMode>('dataMode').then((mode) => {
      if (mode) setDataModeState(mode);
    });

    // Check for Save-Data header preference
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) {
      setDataModeState('reduced');
    }
  }, []);

  const setDataMode = async (mode: DataMode) => {
    setDataModeState(mode);
    await saveSetting('dataMode', mode);
  };

  return (
    <DataModeContext.Provider
      value={{
        dataMode,
        setDataMode,
        isReducedData: dataMode === 'reduced'
      }}
    >
      {children}
    </DataModeContext.Provider>
  );
}

export function useDataMode() {
  const context = useContext(DataModeContext);
  if (!context) {
    throw new Error('useDataMode must be used within a DataModeProvider');
  }
  return context;
}
