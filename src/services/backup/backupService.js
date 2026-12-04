import { ensureInitializedDefaults, getAllRecords, getDatabase } from '../database/dbClient.js';
import {
  createDefaultCertificate,
  createDefaultGamification,
  createDefaultGithubPrefs,
  createDefaultMeta,
  createDefaultProfile,
  createDefaultProgress,
  createDefaultSettings,
  DB_VERSION,
  SINGLETON_KEYS,
  STORES,
  validateBackupPayload,
} from '../database/schema.js';

export async function buildExportPayload() {
  const singletons = await ensureInitializedDefaults();
  const [notes, snippets, bookmarks, attempts, syncHistory] = await Promise.all([
    getAllRecords(STORES.NOTES),
    getAllRecords(STORES.SNIPPETS),
    getAllRecords(STORES.BOOKMARKS),
    getAllRecords(STORES.ATTEMPTS),
    getAllRecords(STORES.SYNC_HISTORY),
  ]);

  return {
    app: 'JS Quest',
    schemaVersion: DB_VERSION,
    exportedAt: new Date().toISOString(),
    stores: {
      singletons,
      notes,
      snippets,
      bookmarks,
      attempts,
      syncHistory,
    },
  };
}

export function triggerJsonDownload(payload) {
  const datePart = new Date().toISOString().slice(0, 10);
  const filename = `js-quest-backup-${datePart}.json`;
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return filename;
}

export function parseAndValidateBackup(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { valid: false, errorKey: 'backup.errors.invalidJson' };
  }

  const validation = validateBackupPayload(parsed);
  if (!validation.valid) {
    return validation;
  }

  const stores = parsed.stores;
  const summary = {
    schemaVersion: parsed.schemaVersion,
    exportedAt: parsed.exportedAt || null,
    notesCount: Array.isArray(stores.notes) ? stores.notes.length : 0,
    snippetsCount: Array.isArray(stores.snippets) ? stores.snippets.length : 0,
    bookmarksCount: Array.isArray(stores.bookmarks) ? stores.bookmarks.length : 0,
    attemptsCount: Array.isArray(stores.attempts) ? stores.attempts.length : 0,
    completedLessonsCount: Array.isArray(stores.singletons?.progress?.completedLessons)
      ? stores.singletons.progress.completedLessons.length
      : 0,
  };

  return {
    valid: true,
    data: parsed,
    summary,
  };
}

export async function restoreBackupData(backupPayload) {
  const validation = validateBackupPayload(backupPayload);
  if (!validation.valid) {
    throw new Error(validation.errorKey || 'Invalid backup payload');
  }

  const db = await getDatabase();
  const storeNames = Object.values(STORES);
  const tx = db.transaction(storeNames, 'readwrite');

  for (const storeName of storeNames) {
    await tx.objectStore(storeName).clear();
  }

  const stores = backupPayload.stores;
  const singletonStore = tx.objectStore(STORES.SINGLETONS);

  const mergedSingletons = {
    [SINGLETON_KEYS.PROFILE]: { ...createDefaultProfile(), ...(stores.singletons?.profile || {}), key: SINGLETON_KEYS.PROFILE },
    [SINGLETON_KEYS.SETTINGS]: { ...createDefaultSettings(), ...(stores.singletons?.settings || {}), key: SINGLETON_KEYS.SETTINGS },
    [SINGLETON_KEYS.PROGRESS]: { ...createDefaultProgress(), ...(stores.singletons?.progress || {}), key: SINGLETON_KEYS.PROGRESS },
    [SINGLETON_KEYS.GAMIFICATION]: { ...createDefaultGamification(), ...(stores.singletons?.gamification || {}), key: SINGLETON_KEYS.GAMIFICATION },
    [SINGLETON_KEYS.CERTIFICATE]: { ...createDefaultCertificate(), ...(stores.singletons?.certificate || {}), key: SINGLETON_KEYS.CERTIFICATE },
    [SINGLETON_KEYS.GITHUB_PREFS]: { ...createDefaultGithubPrefs(), ...(stores.singletons?.githubPrefs || {}), key: SINGLETON_KEYS.GITHUB_PREFS },
    [SINGLETON_KEYS.META]: { ...createDefaultMeta(), ...(stores.singletons?.meta || {}), key: SINGLETON_KEYS.META, schemaVersion: DB_VERSION },
  };

  for (const record of Object.values(mergedSingletons)) {
    await singletonStore.put(record);
  }

  const arrayStores = [
    [STORES.NOTES, stores.notes],
    [STORES.SNIPPETS, stores.snippets],
    [STORES.BOOKMARKS, stores.bookmarks],
    [STORES.ATTEMPTS, stores.attempts],
    [STORES.SYNC_HISTORY, stores.syncHistory],
  ];

  for (const [storeName, records] of arrayStores) {
    if (Array.isArray(records)) {
      const os = tx.objectStore(storeName);
      for (const item of records) {
        await os.put(item);
      }
    }
  }

  await tx.done;

  try {
    const restoredSettings = mergedSingletons[SINGLETON_KEYS.SETTINGS];
    window.localStorage.setItem('js_quest_theme', restoredSettings.theme);
    window.localStorage.setItem('js_quest_language', restoredSettings.language);
    window.localStorage.setItem(
      'js_quest_preferences',
      JSON.stringify({
        editorFontSize: restoredSettings.editorFontSize,
        autoSave: restoredSettings.autoSave,
      })
    );
  } catch {
    // Ignore localStorage mirror errors
  }

  return mergedSingletons;
}

export async function resetAllApplicationData() {
  const db = await getDatabase();
  const storeNames = Object.values(STORES);
  const tx = db.transaction(storeNames, 'readwrite');

  for (const storeName of storeNames) {
    await tx.objectStore(storeName).clear();
  }
  await tx.done;

  try {
    window.localStorage.removeItem('js_quest_theme');
    window.localStorage.removeItem('js_quest_language');
    window.localStorage.removeItem('js_quest_preferences');
  } catch {
    // Ignore localStorage cleanup errors
  }

  return ensureInitializedDefaults();
}
