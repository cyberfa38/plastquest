const DB_NAME = 'plastquest-cache';
const DB_VERSION = 1;
const STORE_NAME = 'translations';
const MAX_ENTRIES = 120;
const MAX_TEXT_LENGTH = 160000;

type CachedTranslation = { key: string; value: string; updatedAt: number };
let databasePromise: Promise<IDBDatabase | null> | null = null;

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (databasePromise) return databasePromise;
  databasePromise = new Promise(resolve => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'key' });
          store.createIndex('updatedAt', 'updatedAt');
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch { resolve(null); }
  });
  return databasePromise;
}

function legacyRead(key: string): string | null {
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try { const value = storage.getItem(key); if (value) return value; } catch { /* Storage may be unavailable. */ }
  }
  return null;
}

export async function readTranslationCache(key: string): Promise<string | null> {
  const db = await openDatabase();
  if (db) {
    try {
      const value = await new Promise<string | null>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readonly');
        const request = transaction.objectStore(STORE_NAME).get(key);
        request.onsuccess = () => resolve((request.result as CachedTranslation | undefined)?.value || null);
        request.onerror = () => reject(request.error);
      });
      if (value) {
        void touchTranslationCache(key, value);
        return value;
      }
    } catch { /* Fall back to legacy browser storage. */ }
  }
  const legacy = legacyRead(key);
  if (legacy) void writeTranslationCache(key, legacy);
  return legacy;
}

export async function writeTranslationCache(key: string, value: string): Promise<void> {
  if (!value || value.length > MAX_TEXT_LENGTH) return;
  const db = await openDatabase();
  if (db) {
    try {
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        transaction.objectStore(STORE_NAME).put({ key, value, updatedAt: Date.now() } satisfies CachedTranslation);
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
      });
      await pruneTranslations(db);
      return;
    } catch { /* Best-effort fallback. */ }
  }
  try { window.localStorage.setItem(key, value); } catch { /* Quota/private mode. */ }
  try { window.sessionStorage.setItem(key, value); } catch { /* Best-effort fallback. */ }
}

async function touchTranslationCache(key: string, value: string): Promise<void> {
  const db = await openDatabase();
  if (!db) return;
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      transaction.objectStore(STORE_NAME).put({ key, value, updatedAt: Date.now() } satisfies CachedTranslation);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch { /* Cache reads must never block translation. */ }
}

async function pruneTranslations(db: IDBDatabase): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    request.onsuccess = () => {
      const records = (request.result as CachedTranslation[]).sort((a, b) => b.updatedAt - a.updatedAt);
      for (const record of records.slice(MAX_ENTRIES)) store.delete(record.key);
    };
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}
