import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { SyncState } from '../types';
import { SyncService } from '../services/sync';

interface SyncContextValue extends SyncState {
  toggleOnline: () => void;
  forceSync: () => Promise<void>;
}

const SyncContext = createContext<SyncContextValue | undefined>(undefined);

export const SyncProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<SyncState>({ online: SyncService.isOnline(), pendingCount: 0, syncing: false });

  const refresh = () => {
    setState((s) => ({ ...s, online: SyncService.isOnline(), pendingCount: SyncService.getPendingCount() }));
  };

  useEffect(() => {
    refresh();
  }, []);

  const value = useMemo<SyncContextValue>(() => ({
    ...state,
    toggleOnline: () => {
      SyncService.setOnline(!SyncService.isOnline());
      refresh();
    },
    forceSync: async () => {
      setState((s) => ({ ...s, syncing: true }));
      await SyncService.forceSync();
      setState((s) => ({ ...s, syncing: false }));
      refresh();
    },
  }), [state]);

  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
};

export const useSync = () => {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error('useSync debe usarse dentro de SyncProvider');
  return ctx;
};



