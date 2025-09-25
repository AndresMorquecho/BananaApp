import type { Producer, Submission } from '../types';

const PRODUCERS_KEY = 'banana.data.producers';
const SUBMISSIONS_KEY = 'banana.data.submissions';

const DEFAULT_PRODUCERS: Producer[] = [
  { id: 'p1', name: 'Juan Pérez', farmName: 'La Esperanza', zone: 'Zona Norte' },
  { id: 'p2', name: 'María García', farmName: 'El Edén', zone: 'Zona Sur' },
  { id: 'p3', name: 'Carlos López', farmName: 'San José', zone: 'Zona Este' },
  { id: 'p4', name: 'Ana Martínez', farmName: 'Santa Ana', zone: 'Zona Oeste' },
  { id: 'p5', name: 'Pedro Rodríguez', farmName: 'La Aurora', zone: 'Zona Centro' },
];

function readJson<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StorageService = {
  initDefaults: () => {
    if (!localStorage.getItem(PRODUCERS_KEY)) {
      localStorage.setItem(PRODUCERS_KEY, JSON.stringify(DEFAULT_PRODUCERS));
    }
    if (!localStorage.getItem(SUBMISSIONS_KEY)) {
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify([]));
    }
  },
  getProducers: (): Producer[] => readJson(PRODUCERS_KEY, DEFAULT_PRODUCERS),
  getSubmissions: (): Submission[] => readJson(SUBMISSIONS_KEY, [] as Submission[]),
  saveSubmissions: (items: Submission[]) => {
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(items));
  },
  addSubmission: (item: Submission) => {
    const list = StorageService.getSubmissions();
    list.push(item);
    StorageService.saveSubmissions(list);
  },
  updateSubmission: (id: string, updater: (s: Submission) => Submission) => {
    const list = StorageService.getSubmissions();
    const idx = list.findIndex((s) => s.id === id);
    if (idx >= 0) {
      list[idx] = updater(list[idx]);
      StorageService.saveSubmissions(list);
    }
  },
  clearAll: () => {
    localStorage.removeItem(PRODUCERS_KEY);
    localStorage.removeItem(SUBMISSIONS_KEY);
  },
};



