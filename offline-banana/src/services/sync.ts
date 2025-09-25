import type { Submission } from '../types';
import { StorageService } from './storage';

const SYNC_STATE_KEY = 'banana.sync.online';

function getOnlineFlag(): boolean {
  const raw = localStorage.getItem(SYNC_STATE_KEY);
  if (raw == null) return false; // por defecto OFFLINE
  return raw === 'true';
}

export const SyncService = {
  isOnline: (): boolean => getOnlineFlag(),
  setOnline: (online: boolean) => {
    localStorage.setItem(SYNC_STATE_KEY, String(online));
  },
  getPendingCount: (): number => StorageService.getSubmissions().filter((s) => !s.synced).length,
  forceSync: async (): Promise<{ syncedIds: string[] }> => {
    if (!getOnlineFlag()) return { syncedIds: [] };
    const items = StorageService.getSubmissions();
    const pending = items.filter((s) => !s.synced);
    // Simular envío a servidor con delay
    await new Promise((r) => setTimeout(r, 3000));
    pending.forEach((p) => {
      StorageService.updateSubmission(p.id, (s) => ({ ...s, synced: true }));
    });
    return { syncedIds: pending.map((p) => p.id) };
  },
};



