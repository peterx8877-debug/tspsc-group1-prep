import type {
  AppSettings,
  ChapterProgress,
  DailyFeedPayload,
  MainsAttempt,
  MockAttempt,
  MonthlyDigestPayload,
  VaultDocument,
} from '../types';

const STORAGE_KEY = 'tspsc_g1_state_v1';
const DB_NAME = 'tspsc_g1_vault_db';
const DB_STORE = 'files';

export interface PersistedAppState {
  chapterProgress: Record<string, ChapterProgress>;
  bookmarkedNewsIds: string[];
  readNewsIds: string[];
  bookmarkedQuestionIds: string[];
  mistakeQuestionIds: string[];
  mockAttempts: MockAttempt[];
  mainsAttempts: MainsAttempt[];
  vaultDocs: VaultDocument[];
  studySecondsByDate: Record<string, number>;
  settings: AppSettings;
  cachedDailyFeed: DailyFeedPayload | null;
  cachedMonthlyArchive: MonthlyDigestPayload | null;
}

const DEFAULT_FEED_BASE =
  (import.meta.env.VITE_FEED_BASE_URL as string | undefined)?.trim() || './data';

export const DEFAULT_SETTINGS: AppSettings = {
  examDate: '2027-06-15',
  dailyTargetMinutes: 240,
  dailyTargetQuestions: 50,
  feedBaseUrl: DEFAULT_FEED_BASE,
  theme: 'dark',
  scoringPreference: 'tspsc_no_neg',
};

export const INITIAL_APP_STATE: PersistedAppState = {
  chapterProgress: {},
  bookmarkedNewsIds: [],
  readNewsIds: [],
  bookmarkedQuestionIds: [],
  mistakeQuestionIds: [],
  mockAttempts: [],
  mainsAttempts: [],
  vaultDocs: [],
  studySecondsByDate: {},
  settings: DEFAULT_SETTINGS,
  cachedDailyFeed: null,
  cachedMonthlyArchive: null,
};

export function loadAppState(): PersistedAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    return {
      ...INITIAL_APP_STATE,
      ...parsed,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    return INITIAL_APP_STATE;
  }
}

export function saveAppState(state: PersistedAppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not persist app state:', err);
  }
}

export function getTodayIstKey(): string {
  const now = new Date();
  const istMs = now.getTime() + 5.5 * 60 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 10);
}

export function computeStudyStreak(studySecondsByDate: Record<string, number>): number {
  let streak = 0;
  const today = new Date();
  for (let offset = 0; offset < 365; offset += 1) {
    const d = new Date(today.getTime() - offset * 86400000);
    const key = new Date(d.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const secs = studySecondsByDate[key] || 0;
    if (secs >= 60) {
      streak += 1;
    } else if (offset === 0) {
      // Today might still be in progress; keep checking yesterday
      continue;
    } else {
      break;
    }
  }
  return streak;
}

// IndexedDB Blob Vault for offline PDFs & handwritten note images
function openVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveVaultBlob(id: string, blob: Blob): Promise<void> {
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put(blob, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getVaultBlob(id: string): Promise<Blob | null> {
  const db = await openVaultDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readonly');
    const req = tx.objectStore(DB_STORE).get(id);
    req.onsuccess = () => resolve((req.result as Blob | undefined) || null);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteVaultBlob(id: string): Promise<void> {
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
