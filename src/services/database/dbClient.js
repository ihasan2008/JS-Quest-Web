import { Capacitor } from '@capacitor/core';
import { openDB } from 'idb';
import { applyMigrations } from './migrations.js';
import {
  createDefaultCertificate,
  createDefaultGamification,
  createDefaultGithubPrefs,
  createDefaultMeta,
  createDefaultProfile,
  createDefaultProgress,
  createDefaultSettings,
  DB_NAME,
  DB_VERSION,
  generateDeviceInstallId,
  SINGLETON_KEYS,
  STORES,
} from './schema.js';

let dbPromise = null;

export function getDatabase() {
  if (!dbPromise) {
    if (typeof indexedDB === 'undefined') {
      return Promise.reject(new Error('IndexedDB is not supported in this environment.'));
    }

    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion, newVersion, transaction) {
        applyMigrations(db, oldVersion, newVersion, transaction);
      },
      blocked() {
        console.warn('JS Quest database upgrade blocked by another open tab.');
      },
      blocking() {
        if (dbPromise) {
          dbPromise.then((db) => db.close()).catch(() => {});
          dbPromise = null;
        }
      },
      terminated() {
        dbPromise = null;
      },
    });
  }

  return dbPromise;
}

export async function ensureInitializedDefaults() {
  const db = await getDatabase();
  const tx = db.transaction(STORES.SINGLETONS, 'readwrite');
  const store = tx.objectStore(STORES.SINGLETONS);

  const defaults = [
    [SINGLETON_KEYS.PROFILE, createDefaultProfile],
    [SINGLETON_KEYS.SETTINGS, createDefaultSettings],
    [SINGLETON_KEYS.PROGRESS, createDefaultProgress],
    [SINGLETON_KEYS.GAMIFICATION, createDefaultGamification],
    [SINGLETON_KEYS.CERTIFICATE, createDefaultCertificate],
    [SINGLETON_KEYS.GITHUB_PREFS, createDefaultGithubPrefs],
    [SINGLETON_KEYS.META, createDefaultMeta],
  ];

  for (const [key, factory] of defaults) {
    const existing = await store.get(key);
    if (!existing) {
      await store.put(factory());
    } else if (key === SINGLETON_KEYS.META && (!existing.deviceId || !existing.onboardingStatus)) {
      await store.put({
        ...createDefaultMeta(),
        ...existing,
        deviceId: existing.deviceId || generateDeviceInstallId(),
        onboardingStatus: existing.onboardingStatus || 'pending',
        key: SINGLETON_KEYS.META,
      });
    }
  }

  await tx.done;

  const result = {};
  for (const [key] of defaults) {
    result[key] = await db.get(STORES.SINGLETONS, key);
  }
  return result;
}

export async function getSingleton(key) {
  const db = await getDatabase();
  return db.get(STORES.SINGLETONS, key);
}

export async function putSingleton(key, value) {
  const db = await getDatabase();
  const record = {
    ...value,
    key,
    updatedAt: new Date().toISOString(),
  };
  await db.put(STORES.SINGLETONS, record);
  return record;
}

export async function getAllRecords(storeName) {
  const db = await getDatabase();
  return db.getAll(storeName);
}

export async function putRecord(storeName, record) {
  const db = await getDatabase();
  await db.put(storeName, record);
  return record;
}

export async function deleteRecord(storeName, id) {
  const db = await getDatabase();
  await db.delete(storeName, id);
}

export async function clearObjectStore(storeName) {
  const db = await getDatabase();
  await db.clear(storeName);
}

export async function getStorageDiagnostics() {
  const db = await getDatabase();
  const [notesCount, snippetsCount, bookmarksCount, attemptsCount, syncCount] = await Promise.all([
    db.count(STORES.NOTES),
    db.count(STORES.SNIPPETS),
    db.count(STORES.BOOKMARKS),
    db.count(STORES.ATTEMPTS),
    db.count(STORES.SYNC_HISTORY),
  ]);

  let persisted = null;
  let estimate = null;

  try {
    if (navigator.storage?.persisted) {
      persisted = await navigator.storage.persisted();
    }
    if (navigator.storage?.estimate) {
      estimate = await navigator.storage.estimate();
    }
  } catch {
    // StorageManager API optional on some browsers/WebViews
  }

  const runtimePlatform = Capacitor.isNativePlatform() ? Capacitor.getPlatform() : 'web';

  return {
    schemaVersion: DB_VERSION,
    platform: runtimePlatform,
    counts: {
      notes: notesCount,
      snippets: snippetsCount,
      bookmarks: bookmarksCount,
      attempts: attemptsCount,
      syncHistory: syncCount,
    },
    persisted,
    usageBytes: estimate?.usage ?? null,
    quotaBytes: estimate?.quota ?? null,
  };
}

export async function requestPersistentStorage() {
  try {
    if (navigator.storage?.persist) {
      return await navigator.storage.persist();
    }
  } catch {
    // Ignore if unavailable
  }
  return false;
}
