import { STORES } from './schema.js';

export function applyMigrations(db, oldVersion, _newVersion, _transaction) {
  if (oldVersion < 1) {
    if (!db.objectStoreNames.contains(STORES.SINGLETONS)) {
      db.createObjectStore(STORES.SINGLETONS, { keyPath: 'key' });
    }

    if (!db.objectStoreNames.contains(STORES.NOTES)) {
      const notesStore = db.createObjectStore(STORES.NOTES, { keyPath: 'id' });
      notesStore.createIndex('updatedAt', 'updatedAt');
    }

    if (!db.objectStoreNames.contains(STORES.SNIPPETS)) {
      const snippetsStore = db.createObjectStore(STORES.SNIPPETS, { keyPath: 'id' });
      snippetsStore.createIndex('updatedAt', 'updatedAt');
    }

    if (!db.objectStoreNames.contains(STORES.BOOKMARKS)) {
      const bookmarksStore = db.createObjectStore(STORES.BOOKMARKS, { keyPath: 'id' });
      bookmarksStore.createIndex('type', 'type');
      bookmarksStore.createIndex('targetId', 'targetId');
    }

    if (!db.objectStoreNames.contains(STORES.ATTEMPTS)) {
      const attemptsStore = db.createObjectStore(STORES.ATTEMPTS, { keyPath: 'id' });
      attemptsStore.createIndex('problemId', 'problemId');
      attemptsStore.createIndex('timestamp', 'timestamp');
    }

    if (!db.objectStoreNames.contains(STORES.SYNC_HISTORY)) {
      const syncStore = db.createObjectStore(STORES.SYNC_HISTORY, { keyPath: 'id' });
      syncStore.createIndex('timestamp', 'timestamp');
    }
  }
}
