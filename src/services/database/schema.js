export const DB_NAME = 'js_quest_db';
export const DB_VERSION = 1;

export const STORES = {
  SINGLETONS: 'singletons',
  NOTES: 'notes',
  SNIPPETS: 'snippets',
  BOOKMARKS: 'bookmarks',
  ATTEMPTS: 'attempts',
  SYNC_HISTORY: 'syncHistory',
};

export const SINGLETON_KEYS = {
  PROFILE: 'profile',
  SETTINGS: 'settings',
  PROGRESS: 'progress',
  GAMIFICATION: 'gamification',
  CERTIFICATE: 'certificate',
  GITHUB_PREFS: 'githubPrefs',
  META: 'meta',
};

export function createDefaultProfile() {
  return {
    key: SINGLETON_KEYS.PROFILE,
    fullName: '',
    dateOfBirth: '',
    phoneNumber: '',
    githubProfileLink: '',
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultSettings() {
  let storedTheme = 'dark';
  let storedLanguage = 'en';
  let storedFontSize = 14;
  let storedAutoSave = true;

  try {
    const t = window.localStorage.getItem('js_quest_theme');
    if (t === 'dark' || t === 'light') storedTheme = t;
    const l = window.localStorage.getItem('js_quest_language');
    if (l === 'en' || l === 'bn') storedLanguage = l;
    const p = window.localStorage.getItem('js_quest_preferences');
    if (p) {
      const parsed = JSON.parse(p);
      if (typeof parsed.editorFontSize === 'number') storedFontSize = parsed.editorFontSize;
      if (typeof parsed.autoSave === 'boolean') storedAutoSave = parsed.autoSave;
    }
  } catch {
    // Ignore localStorage read errors
  }

  return {
    key: SINGLETON_KEYS.SETTINGS,
    language: storedLanguage,
    theme: storedTheme,
    editorFontSize: storedFontSize,
    autoSave: storedAutoSave,
    soundEnabled: true,
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultProgress() {
  return {
    key: SINGLETON_KEYS.PROGRESS,
    completedLessons: [],
    solvedProblems: [],
    lessonDrafts: {},
    topicProgress: {},
    missionProgress: {},
    assessmentHistory: [],
    lastActiveTopicId: null,
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultGamification() {
  return {
    key: SINGLETON_KEYS.GAMIFICATION,
    xp: 0,
    topicXp: 0,
    problemXp: 0,
    level: 0,
    stars: 0,
    badges: [],
    achievements: [],
    dailyStreak: 0,
    bestDailyStreak: 0,
    lastActivityDate: null,
    problemStreak: 0,
    bestProblemStreak: 0,
    claimedRewardKeys: [],
    xpTransactions: [],
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultCertificate() {
  return {
    key: SINGLETON_KEYS.CERTIFICATE,
    eligible: false,
    issued: false,
    issueDate: null,
    repositoryUrl: '',
    publishedToGithub: false,
    finalAssessment: {
      passed: false,
      quizScore: 0,
      quizTotal: 5,
      codingPassedIds: [],
      completedAt: null,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultGithubPrefs() {
  return {
    key: SINGLETON_KEYS.GITHUB_PREFS,
    connected: false,
    authStatus: 'disconnected',
    username: '',
    profileUrl: '',
    repoId: null,
    selectedRepo: '',
    repoOwner: '',
    repoName: '',
    defaultBranch: 'main',
    repoVisibility: 'public',
    autoSync: true,
    lastSyncAt: null,
    lastSyncStatus: 'idle',
    lastSyncError: '',
    lastRemoteSha: '',
    syncMeta: {
      localVersion: 1,
      remoteVersion: 0,
      lastSyncedAt: null,
      lastStatus: 'idle',
      pendingChanges: [],
      tombstones: [],
      lastDiff: { created: [], updated: [], deleted: [] },
      fileHashes: {},
      practiceFolders: {},
      conflictInfo: null,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function generateDeviceInstallId() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return `dev-${crypto.randomUUID()}`;
    }
  } catch {
    // Fallback below
  }
  return `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createDefaultMeta() {
  const now = new Date().toISOString();
  return {
    key: SINGLETON_KEYS.META,
    schemaVersion: DB_VERSION,
    deviceId: generateDeviceInstallId(),
    onboardingStatus: 'pending',
    firstLaunchAt: now,
    lastRestoredAt: null,
    createdAt: now,
    updatedAt: now,
  };
}

export function validateProfile(data) {
  if (!data || typeof data !== 'object') return false;
  const stringFields = ['fullName', 'dateOfBirth', 'phoneNumber', 'githubProfileLink'];
  return stringFields.every((field) => data[field] === undefined || typeof data[field] === 'string');
}

export function validateSettings(data) {
  if (!data || typeof data !== 'object') return false;
  if (data.language !== undefined && data.language !== 'en' && data.language !== 'bn') return false;
  if (data.theme !== undefined && data.theme !== 'dark' && data.theme !== 'light') return false;
  if (
    data.editorFontSize !== undefined &&
    (typeof data.editorFontSize !== 'number' || data.editorFontSize < 12 || data.editorFontSize > 24)
  ) {
    return false;
  }
  if (data.autoSave !== undefined && typeof data.autoSave !== 'boolean') return false;
  if (data.soundEnabled !== undefined && typeof data.soundEnabled !== 'boolean') return false;
  return true;
}

export function validateNote(note) {
  return Boolean(
    note &&
      typeof note === 'object' &&
      typeof note.id === 'string' &&
      note.id.trim().length > 0 &&
      typeof note.title === 'string' &&
      typeof note.content === 'string'
  );
}

export function validateSnippet(snippet) {
  return Boolean(
    snippet &&
      typeof snippet === 'object' &&
      typeof snippet.id === 'string' &&
      snippet.id.trim().length > 0 &&
      typeof snippet.title === 'string' &&
      typeof snippet.code === 'string'
  );
}

export function validateBookmark(bookmark) {
  return Boolean(
    bookmark &&
      typeof bookmark === 'object' &&
      typeof bookmark.id === 'string' &&
      bookmark.id.trim().length > 0 &&
      (bookmark.type === 'topic' || bookmark.type === 'problem') &&
      typeof bookmark.targetId === 'string' &&
      typeof bookmark.title === 'string'
  );
}

export function validateAttempt(attempt) {
  return Boolean(
    attempt &&
      typeof attempt === 'object' &&
      typeof attempt.id === 'string' &&
      attempt.id.trim().length > 0 &&
      typeof attempt.problemId === 'string' &&
      typeof attempt.passed === 'boolean'
  );
}

export function validateXpTransaction(tx) {
  return Boolean(
    tx &&
      typeof tx === 'object' &&
      typeof tx.id === 'string' &&
      tx.id.trim().length > 0 &&
      typeof tx.activityId === 'string' &&
      tx.activityId.trim().length > 0 &&
      (tx.activityType === 'topic' || tx.activityType === 'problem') &&
      typeof tx.rewardAmount === 'number' &&
      Number.isFinite(tx.rewardAmount) &&
      tx.rewardAmount > 0 &&
      typeof tx.completionDate === 'string' &&
      tx.completionDate.trim().length > 0
  );
}

export function validateBackupPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, errorKey: 'backup.errors.invalidJson' };
  }
  if (payload.app !== 'JS Quest' || typeof payload.schemaVersion !== 'number') {
    return { valid: false, errorKey: 'backup.errors.unrecognizedFormat' };
  }
  if (payload.schemaVersion > DB_VERSION) {
    return { valid: false, errorKey: 'backup.errors.newerSchema' };
  }
  if (!payload.stores || typeof payload.stores !== 'object') {
    return { valid: false, errorKey: 'backup.errors.missingStores' };
  }

  const { singletons, notes, snippets, bookmarks, attempts, syncHistory } = payload.stores;

  if (singletons && typeof singletons === 'object') {
    if (singletons.profile && !validateProfile(singletons.profile)) {
      return { valid: false, errorKey: 'backup.errors.corruptProfile' };
    }
    if (singletons.settings && !validateSettings(singletons.settings)) {
      return { valid: false, errorKey: 'backup.errors.corruptSettings' };
    }
  }

  if (notes !== undefined && (!Array.isArray(notes) || !notes.every(validateNote))) {
    return { valid: false, errorKey: 'backup.errors.corruptNotes' };
  }
  if (snippets !== undefined && (!Array.isArray(snippets) || !snippets.every(validateSnippet))) {
    return { valid: false, errorKey: 'backup.errors.corruptSnippets' };
  }
  if (bookmarks !== undefined && (!Array.isArray(bookmarks) || !bookmarks.every(validateBookmark))) {
    return { valid: false, errorKey: 'backup.errors.corruptBookmarks' };
  }
  if (attempts !== undefined && (!Array.isArray(attempts) || !attempts.every(validateAttempt))) {
    return { valid: false, errorKey: 'backup.errors.corruptAttempts' };
  }
  if (syncHistory !== undefined && (!Array.isArray(syncHistory) || !syncHistory.every((s) => s && typeof s.id === 'string'))) {
    return { valid: false, errorKey: 'backup.errors.corruptSyncHistory' };
  }

  return { valid: true };
}
