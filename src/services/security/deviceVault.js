const VAULT_DB_NAME = 'js_quest_device_vault';
const VAULT_DB_VERSION = 1;
const STORE_KEYS = 'keys';
const STORE_SECRETS = 'secrets';
const MASTER_KEY_ID = 'device_aes_gcm';

function openVaultDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(VAULT_DB_NAME, VAULT_DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KEYS)) {
        db.createObjectStore(STORE_KEYS);
      }
      if (!db.objectStoreNames.contains(STORE_SECRETS)) {
        db.createObjectStore(STORE_SECRETS);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open device vault'));
  });
}

function idbGet(db, storeName, key) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).get(key);
    req.onsuccess = () => resolve(req.result ?? null);
    req.onerror = () => reject(req.error);
  });
}

function idbPut(db, storeName, key, value) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function idbDelete(db, storeName, key) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getOrCreateMasterKey(db) {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    return null;
  }
  const existing = await idbGet(db, STORE_KEYS, MASTER_KEY_ID);
  if (existing) {
    return existing;
  }
  const generated = await window.crypto.subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
  await idbPut(db, STORE_KEYS, MASTER_KEY_ID, generated);
  return generated;
}

export async function setDeviceSecret(key, value) {
  if (!key || typeof value !== 'string') return;
  const db = await openVaultDB();
  try {
    const masterKey = await getOrCreateMasterKey(db);
    if (masterKey && window.crypto?.subtle) {
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const encoded = new TextEncoder().encode(value);
      const ciphertext = await window.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        masterKey,
        encoded
      );
      await idbPut(db, STORE_SECRETS, key, {
        encrypted: true,
        iv: Array.from(iv),
        data: Array.from(new Uint8Array(ciphertext)),
        updatedAt: new Date().toISOString(),
      });
    } else {
      await idbPut(db, STORE_SECRETS, key, {
        encrypted: false,
        raw: value,
        updatedAt: new Date().toISOString(),
      });
    }
  } finally {
    db.close();
  }
}

export async function getDeviceSecret(key) {
  if (!key) return null;
  try {
    const db = await openVaultDB();
    try {
      const record = await idbGet(db, STORE_SECRETS, key);
      if (!record) return null;

      if (record.encrypted === false && typeof record.raw === 'string') {
        return record.raw || null;
      }

      if (!Array.isArray(record.iv) || !Array.isArray(record.data) || !window.crypto?.subtle) {
        return null;
      }
      const masterKey = await idbGet(db, STORE_KEYS, MASTER_KEY_ID);
      if (!masterKey) return null;

      const decrypted = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: new Uint8Array(record.iv) },
        masterKey,
        new Uint8Array(record.data)
      );
      return new TextDecoder().decode(decrypted) || null;
    } finally {
      db.close();
    }
  } catch {
    return null;
  }
}

export async function removeDeviceSecret(key) {
  if (!key) return;
  try {
    const db = await openVaultDB();
    try {
      await idbDelete(db, STORE_SECRETS, key);
    } finally {
      db.close();
    }
  } catch {
    // Ignore vault cleanup errors
  }
}
