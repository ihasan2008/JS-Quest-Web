import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  buildExportPayload,
  parseAndValidateBackup,
  resetAllApplicationData,
  restoreBackupData,
  triggerJsonDownload,
} from '../../services/backup/backupService.js';
import {
  clearObjectStore,
  deleteRecord,
  ensureInitializedDefaults,
  getAllRecords,
  getSingleton,
  getStorageDiagnostics,
  putRecord,
  putSingleton,
  requestPersistentStorage,
} from '../../services/database/dbClient.js';
import { APP_VERSION_DISPLAY } from '../../config/version.js';
import { isLeafTopicUnlocked, LEAF_TOPICS } from '../../data/curriculum/curriculumTree.js';
import {
  createDefaultCertificate,
  createDefaultGamification,
  createDefaultGithubPrefs,
  createDefaultMeta,
  createDefaultProfile,
  createDefaultProgress,
  createDefaultSettings,
  SINGLETON_KEYS,
  STORES,
} from '../../services/database/schema.js';
import { reconcileGamificationState } from '../../services/gamification/gamificationEngine.js';
import {
  buildSyncFiles,
  DEFAULT_JS_QUEST_REPO_NAME,
  detectSyncConflict,
  ensureDefaultJsQuestRepo,
  fetchAndVerifyRemoteBackup,
  formatPracticeFolderName,
  inspectRemoteProgress,
  inspectRepositoryForRestore,
  pushFilesToGitHub,
  verifyGitHubToken,
} from '../../services/github/githubService.js';
import {
  computeLocalDataSummary,
  mergeCollectionByPermanentId,
  mergeGamificationState,
  mergeLearningProgress,
  verifyRemoteBackupIntegrity,
} from '../../services/github/restoreMerge.js';
import {
  getDeviceSecret,
  removeDeviceSecret,
  setDeviceSecret,
} from '../../services/security/deviceVault.js';
import { generateId } from '../../utils/id.js';
import { playFeedbackSound } from '../../utils/soundFeedback.js';
import { useLanguage } from './LanguageProvider.jsx';
import { usePreferences } from './PreferencesProvider.jsx';
import { useTheme } from './ThemeProvider.jsx';

const DEVICE_GITHUB_TOKEN_KEY = 'github_device_token';

const DatabaseContext = createContext(null);

function sortByUpdatedDesc(items) {
  return [...items].sort((a, b) => {
    const tA = new Date(a.updatedAt || a.createdAt || 0).getTime();
    const tB = new Date(b.updatedAt || b.createdAt || 0).getTime();
    return tB - tA;
  });
}

export function DatabaseProvider({ children }) {
  const { setTheme } = useTheme();
  const { setLanguage } = useLanguage();
  const { updatePreferences } = usePreferences();

  const [isLoading, setIsLoading] = useState(true);
  const [storageError, setStorageError] = useState(null);

  const [profile, setProfile] = useState(null);
  const [settings, setSettings] = useState(null);
  const [progress, setProgress] = useState(null);
  const [gamification, setGamification] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const [githubPrefs, setGithubPrefs] = useState(null);
  const [meta, setMeta] = useState(null);

  const [notes, setNotes] = useState([]);
  const [snippets, setSnippets] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [syncHistory, setSyncHistory] = useState([]);
  const [githubToken, setGithubToken] = useState('');
  const [githubAuthNotice, setGithubAuthNotice] = useState(null);
  const [remoteUpdateNotice, setRemoteUpdateNotice] = useState(null);
  const [diagnostics, setDiagnostics] = useState(null);

  const profileRef = useRef(profile);
  const settingsRef = useRef(settings);
  const progressRef = useRef(progress);
  const certificateRef = useRef(certificate);
  const githubPrefsRef = useRef(githubPrefs);
  const metaRef = useRef(meta);
  const githubTokenRef = useRef(githubToken);
  const notesRef = useRef(notes);
  const snippetsRef = useRef(snippets);
  const bookmarksRef = useRef(bookmarks);
  const attemptsRef = useRef(attempts);
  const autoSyncTimerRef = useRef(null);

  profileRef.current = profile;
  settingsRef.current = settings;
  progressRef.current = progress;
  certificateRef.current = certificate;
  githubPrefsRef.current = githubPrefs;
  metaRef.current = meta;
  githubTokenRef.current = githubToken;
  notesRef.current = notes;
  snippetsRef.current = snippets;
  bookmarksRef.current = bookmarks;
  attemptsRef.current = attempts;

  const syncUIFromSettings = useCallback(
    (nextSettings) => {
      if (!nextSettings) return;
      if (nextSettings.theme === 'dark' || nextSettings.theme === 'light') {
        setTheme(nextSettings.theme);
      }
      if (nextSettings.language === 'en' || nextSettings.language === 'bn') {
        setLanguage(nextSettings.language);
      }
      updatePreferences({
        editorFontSize: nextSettings.editorFontSize ?? 14,
        autoSave: nextSettings.autoSave ?? true,
      });
    },
    [setTheme, setLanguage, updatePreferences]
  );

  const refreshDiagnostics = useCallback(async () => {
    try {
      const diag = await getStorageDiagnostics();
      setDiagnostics(diag);
    } catch {
      // Ignore diagnostics failure
    }
  }, []);

  const loadAllFromDatabase = useCallback(async () => {
    setIsLoading(true);
    setStorageError(null);
    try {
      await requestPersistentStorage();
      const singletons = await ensureInitializedDefaults();
      const [allNotes, allSnippets, allBookmarks, allAttempts, allSyncHistory, diag] = await Promise.all([
        getAllRecords(STORES.NOTES),
        getAllRecords(STORES.SNIPPETS),
        getAllRecords(STORES.BOOKMARKS),
        getAllRecords(STORES.ATTEMPTS),
        getAllRecords(STORES.SYNC_HISTORY),
        getStorageDiagnostics(),
      ]);

      const reconciled = reconcileGamificationState({
        gamification: singletons[SINGLETON_KEYS.GAMIFICATION],
        progress: singletons[SINGLETON_KEYS.PROGRESS],
        attempts: allAttempts,
        notesCount: allNotes.length,
        snippetsCount: allSnippets.length,
        recordActivityToday: false,
      });
      const prevGam = singletons[SINGLETON_KEYS.GAMIFICATION] || {};
      const finalGamification =
        reconciled.gamification.xp !== (prevGam.xp ?? 0) ||
        reconciled.gamification.level !== (prevGam.level ?? 0) ||
        reconciled.gamification.topicXp !== (prevGam.topicXp ?? 0) ||
        reconciled.gamification.problemXp !== (prevGam.problemXp ?? 0) ||
        (reconciled.gamification.xpTransactions?.length || 0) !==
          (prevGam.xpTransactions?.length || 0) ||
        (reconciled.gamification.achievements?.length || 0) !==
          (prevGam.achievements?.length || 0)
          ? await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification)
          : singletons[SINGLETON_KEYS.GAMIFICATION];

      setProfile(singletons[SINGLETON_KEYS.PROFILE]);
      setSettings(singletons[SINGLETON_KEYS.SETTINGS]);
      setProgress(singletons[SINGLETON_KEYS.PROGRESS]);
      setGamification(finalGamification);
      const rawCert = singletons[SINGLETON_KEYS.CERTIFICATE];
      const certDefaults = createDefaultCertificate();
      setCertificate({
        ...certDefaults,
        ...(rawCert || {}),
        finalAssessment: {
          ...certDefaults.finalAssessment,
          ...(rawCert?.finalAssessment || {}),
        },
      });
      const persistedToken = await getDeviceSecret(DEVICE_GITHUB_TOKEN_KEY);
      let loadedGithubPrefs = singletons[SINGLETON_KEYS.GITHUB_PREFS];

      if (persistedToken) {
        setGithubToken(persistedToken);
        githubTokenRef.current = persistedToken;
        if (!loadedGithubPrefs?.connected || loadedGithubPrefs?.authStatus !== 'valid') {
          loadedGithubPrefs = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
            ...(loadedGithubPrefs || {}),
            connected: true,
            authStatus: 'valid',
          });
        }
      } else if (loadedGithubPrefs?.connected) {
        loadedGithubPrefs = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
          ...loadedGithubPrefs,
          connected: false,
          authStatus: loadedGithubPrefs.authStatus === 'expired' ? 'expired' : 'disconnected',
        });
      }

      setGithubPrefs(loadedGithubPrefs);
      githubPrefsRef.current = loadedGithubPrefs;

      const sortedNotes = sortByUpdatedDesc(allNotes);
      const sortedSnippets = sortByUpdatedDesc(allSnippets);
      const sortedBookmarks = sortByUpdatedDesc(allBookmarks);
      const sortedAttempts = sortByUpdatedDesc(allAttempts);

      setNotes(sortedNotes);
      setSnippets(sortedSnippets);
      setBookmarks(sortedBookmarks);
      setAttempts(sortedAttempts);
      notesRef.current = sortedNotes;
      snippetsRef.current = sortedSnippets;
      bookmarksRef.current = sortedBookmarks;
      attemptsRef.current = sortedAttempts;
      setSyncHistory(sortByUpdatedDesc(allSyncHistory));
      setDiagnostics(diag);

      // Determine & persist onboarding status cleanly without blocking existing learners
      let loadedMeta = singletons[SINGLETON_KEYS.META] || createDefaultMeta();
      const summary = computeLocalDataSummary({
        profile: singletons[SINGLETON_KEYS.PROFILE],
        progress: singletons[SINGLETON_KEYS.PROGRESS],
        notes: sortedNotes,
        snippets: sortedSnippets,
        bookmarks: sortedBookmarks,
        attempts: sortedAttempts,
      });
      const alreadyInitializedUser =
        summary.hasLocalData || Boolean(persistedToken && loadedGithubPrefs?.selectedRepo);
      if (loadedMeta.onboardingStatus !== 'completed' && alreadyInitializedUser) {
        loadedMeta = await putSingleton(SINGLETON_KEYS.META, {
          ...loadedMeta,
          onboardingStatus: 'completed',
        });
      }
      setMeta(loadedMeta);
      metaRef.current = loadedMeta;

      syncUIFromSettings(singletons[SINGLETON_KEYS.SETTINGS]);

      // Silently verify restored device GitHub token, check remote changes, and sync pending queue if online
      if (persistedToken && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        (async () => {
          try {
            const user = await verifyGitHubToken(persistedToken);
            const lockedRepoFullName = `${user.login}/${DEFAULT_JS_QUEST_REPO_NAME}`;
            let nextPrefs = {
              ...(loadedGithubPrefs || {}),
              connected: true,
              authStatus: 'valid',
              username: user.login,
              profileUrl: user.profileUrl,
              repoOwner: user.login,
              repoName: DEFAULT_JS_QUEST_REPO_NAME,
              selectedRepo: lockedRepoFullName,
              repoVisibility: 'public',
            };

            if (nextPrefs.selectedRepo) {
              try {
                const remoteInspection = await inspectRemoteProgress(
                  persistedToken,
                  nextPrefs.selectedRepo
                );
                const conflict = detectSyncConflict({
                  localProgress: singletons[SINGLETON_KEYS.PROGRESS],
                  localGamification: finalGamification,
                  remoteInspection,
                  lastRemoteSha: nextPrefs.lastRemoteSha,
                });
                const pendingCount = Array.isArray(nextPrefs.syncMeta?.pendingChanges)
                  ? nextPrefs.syncMeta.pendingChanges.length
                  : 0;

                if (conflict.hasConflict) {
                  setRemoteUpdateNotice({
                    repo: nextPrefs.selectedRepo,
                    conflict,
                    detectedAt: new Date().toISOString(),
                  });
                } else if (pendingCount > 0 && nextPrefs.autoSync !== false) {
                  // Offline changes exist and no remote conflict — schedule safe background sync
                  setTimeout(() => {
                    const activeToken = githubTokenRef.current;
                    const activePrefs = githubPrefsRef.current;
                    if (activeToken && activePrefs?.connected && activePrefs?.selectedRepo) {
                      performPushSyncWithToken(activeToken, activePrefs.selectedRepo, {
                        forcePush: false,
                        silent: true,
                      }).catch(() => {});
                    }
                  }, 1500);
                }
              } catch {
                // Ignore transient remote inspection errors on launch
              }
            }

            const savedPrefs = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, nextPrefs);
            setGithubPrefs(savedPrefs);
            githubPrefsRef.current = savedPrefs;
            setGithubAuthNotice(null);
          } catch (err) {
            if (err?.code === 'AUTH_EXPIRED' || err?.status === 401) {
              await removeDeviceSecret(DEVICE_GITHUB_TOKEN_KEY);
              setGithubToken('');
              githubTokenRef.current = '';
              const expiredPrefs = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
                ...(loadedGithubPrefs || {}),
                connected: false,
                authStatus: 'expired',
              });
              setGithubPrefs(expiredPrefs);
              githubPrefsRef.current = expiredPrefs;
              setGithubAuthNotice({ code: 'AUTH_EXPIRED', message: err.message });
            }
          }
        })();
      }
    } catch (error) {
      setStorageError(error?.message || 'Unable to initialize device IndexedDB storage.');
    } finally {
      setIsLoading(false);
    }
  }, [syncUIFromSettings]);

  useEffect(() => {
    loadAllFromDatabase();
    return () => {
      if (autoSyncTimerRef.current) {
        clearTimeout(autoSyncTimerRef.current);
      }
    };
  }, [loadAllFromDatabase]);

  const updateProfile = useCallback(async (patch) => {
    try {
      const current = (await getSingleton(SINGLETON_KEYS.PROFILE)) || profileRef.current || {};
      const updated = await putSingleton(SINGLETON_KEYS.PROFILE, {
        ...current,
        ...patch,
      });
      profileRef.current = updated;
      setProfile(updated);
      setStorageError(null);
      return updated;
    } catch (error) {
      setStorageError(error?.message || 'Failed to save profile.');
      throw error;
    }
  }, []);

  const updateSettings = useCallback(
    async (patch) => {
      try {
        const current = (await getSingleton(SINGLETON_KEYS.SETTINGS)) || settingsRef.current || {};
        const updated = await putSingleton(SINGLETON_KEYS.SETTINGS, {
          ...current,
          ...patch,
        });
        settingsRef.current = updated;
        setSettings(updated);
        syncUIFromSettings(updated);
        setStorageError(null);
        return updated;
      } catch (error) {
        setStorageError(error?.message || 'Failed to save settings.');
        throw error;
      }
    },
    [syncUIFromSettings]
  );

  const queuePendingSyncChange = useCallback(async (changeEntry, tombstoneEntry = null) => {
    try {
      const defaults = createDefaultGithubPrefs();
      const fresh = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || defaults;
      const prevMeta = {
        ...defaults.syncMeta,
        ...(fresh.syncMeta || {}),
      };
      const nextPending = [changeEntry, ...(Array.isArray(prevMeta.pendingChanges) ? prevMeta.pendingChanges : [])].slice(0, 100);
      const nextTombstones = tombstoneEntry
        ? [tombstoneEntry, ...(Array.isArray(prevMeta.tombstones) ? prevMeta.tombstones : [])].slice(0, 200)
        : Array.isArray(prevMeta.tombstones)
          ? prevMeta.tombstones
          : [];
      const updated = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
        ...fresh,
        syncMeta: {
          ...prevMeta,
          localVersion: (Number(prevMeta.localVersion) || 1) + 1,
          lastStatus: 'pending',
          pendingChanges: nextPending,
          tombstones: nextTombstones,
        },
      });
      setGithubPrefs(updated);
      githubPrefsRef.current = updated;
    } catch {
      // Non-blocking metadata queueing
    }
  }, []);

  const saveNote = useCallback(
    async ({ id, title, content, category = null, linkedTopicId = null, linkedProblemId = null }) => {
      const now = new Date().toISOString();
      const existing = id ? notesRef.current.find((n) => n.id === id) : null;
      const record = {
        id: existing ? existing.id : generateId('note'),
        title: title.trim() || 'Untitled Note',
        category: category || existing?.category || 'Learning',
        content,
        linkedTopicId: existing ? existing.linkedTopicId : linkedTopicId,
        linkedProblemId: existing ? existing.linkedProblemId : linkedProblemId,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now,
      };
      await putRecord(STORES.NOTES, record);
      const nextNotes = sortByUpdatedDesc([
        record,
        ...notesRef.current.filter((n) => n.id !== record.id),
      ]);
      notesRef.current = nextNotes;
      setNotes(nextNotes);
      queuePendingSyncChange({ type: existing ? 'note-update' : 'note-create', id: record.id, timestamp: now });
      try {
        const [freshGam, freshProg] = await Promise.all([
          getSingleton(SINGLETON_KEYS.GAMIFICATION),
          getSingleton(SINGLETON_KEYS.PROGRESS),
        ]);
        const reconciled = reconcileGamificationState({
          gamification: freshGam,
          progress: freshProg,
          attempts: attemptsRef.current,
          notesCount: nextNotes.length,
          snippetsCount: snippetsRef.current.length,
        });
        const savedGam = await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification);
        setGamification(savedGam);
      } catch {
        // Non-blocking gamification sync
      }
      refreshDiagnostics();
      return record;
    },
    [refreshDiagnostics, queuePendingSyncChange]
  );

  const removeNote = useCallback(
    async (id) => {
      await deleteRecord(STORES.NOTES, id);
      const nextNotes = notesRef.current.filter((n) => n.id !== id);
      notesRef.current = nextNotes;
      setNotes(nextNotes);
      queuePendingSyncChange(
        { type: 'note-delete', id, timestamp: new Date().toISOString() },
        { type: 'note-delete', id, deletedAt: new Date().toISOString() }
      );
      refreshDiagnostics();
    },
    [refreshDiagnostics, queuePendingSyncChange]
  );

  const saveSnippet = useCallback(
    async ({ id, title, code, description = '' }) => {
      const now = new Date().toISOString();
      const existing = id ? snippetsRef.current.find((s) => s.id === id) : null;
      const nextTitle = title.trim() || 'Untitled Practice';
      const renamedFrom = existing && existing.title !== nextTitle ? existing.title : null;
      const record = {
        id: existing ? existing.id : generateId('practice'),
        title: nextTitle,
        code,
        description,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now,
      };
      await putRecord(STORES.SNIPPETS, record);
      const nextSnippets = sortByUpdatedDesc([
        record,
        ...snippetsRef.current.filter((s) => s.id !== record.id),
      ]);
      snippetsRef.current = nextSnippets;
      setSnippets(nextSnippets);

      const tombstone = renamedFrom
        ? {
            type: 'practice-rename',
            id: record.id,
            oldPath: `Practice/${formatPracticeFolderName(renamedFrom)}`,
            newPath: `Practice/${formatPracticeFolderName(nextTitle)}`,
            deletedAt: now,
          }
        : null;
      queuePendingSyncChange(
        { type: existing ? 'practice-update' : 'practice-create', id: record.id, timestamp: now },
        tombstone
      );

      try {
        const [freshGam, freshProg] = await Promise.all([
          getSingleton(SINGLETON_KEYS.GAMIFICATION),
          getSingleton(SINGLETON_KEYS.PROGRESS),
        ]);
        const reconciled = reconcileGamificationState({
          gamification: freshGam,
          progress: freshProg,
          attempts: attemptsRef.current,
          notesCount: notesRef.current.length,
          snippetsCount: nextSnippets.length,
        });
        const savedGam = await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification);
        setGamification(savedGam);
      } catch {
        // Non-blocking gamification sync
      }
      refreshDiagnostics();
      return record;
    },
    [refreshDiagnostics, queuePendingSyncChange]
  );

  const renameSnippet = useCallback(
    async (id, newTitle) => {
      const existing = snippetsRef.current.find((s) => s.id === id);
      if (!existing) return null;
      const cleanTitle = String(newTitle || '').trim();
      if (!cleanTitle || cleanTitle === existing.title) return existing;
      return saveSnippet({
        id: existing.id,
        title: cleanTitle,
        code: existing.code,
        description: existing.description || '',
      });
    },
    [saveSnippet]
  );

  const removeSnippet = useCallback(
    async (id) => {
      const existing = snippetsRef.current.find((s) => s.id === id);
      const now = new Date().toISOString();
      await deleteRecord(STORES.SNIPPETS, id);
      const nextSnippets = snippetsRef.current.filter((s) => s.id !== id);
      snippetsRef.current = nextSnippets;
      setSnippets(nextSnippets);
      queuePendingSyncChange(
        { type: 'practice-delete', id, timestamp: now },
        {
          type: 'practice-delete',
          id,
          oldPath: existing ? `Practice/${formatPracticeFolderName(existing.title)}` : `Practice/${id}`,
          deletedAt: now,
        }
      );
      refreshDiagnostics();
    },
    [refreshDiagnostics, queuePendingSyncChange]
  );

  const addBookmark = useCallback(
    async ({ type, targetId, title }) => {
      const existing = bookmarksRef.current.find((b) => b.type === type && b.targetId === targetId);
      if (existing) return existing;
      const now = new Date().toISOString();
      const record = {
        id: generateId('bm'),
        type,
        targetId,
        title,
        createdAt: now,
        updatedAt: now,
      };
      await putRecord(STORES.BOOKMARKS, record);
      const nextBookmarks = sortByUpdatedDesc([record, ...bookmarksRef.current]);
      bookmarksRef.current = nextBookmarks;
      setBookmarks(nextBookmarks);
      refreshDiagnostics();
      return record;
    },
    [refreshDiagnostics]
  );

  const removeBookmark = useCallback(
    async (id) => {
      await deleteRecord(STORES.BOOKMARKS, id);
      const nextBookmarks = bookmarksRef.current.filter((b) => b.id !== id);
      bookmarksRef.current = nextBookmarks;
      setBookmarks(nextBookmarks);
      refreshDiagnostics();
    },
    [refreshDiagnostics]
  );

  const updateProgress = useCallback(async (updater) => {
    try {
      const current = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progressRef.current || {};
      const nextData = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
      const updated = await putSingleton(SINGLETON_KEYS.PROGRESS, nextData);
      progressRef.current = updated;
      setProgress(updated);
      setStorageError(null);
      return updated;
    } catch (error) {
      setStorageError(error?.message || 'Failed to save learning progress.');
      throw error;
    }
  }, []);

  const markTopicCompleted = useCallback(
    async (topicId, details = {}) => {
      const updatedProgress = await updateProgress((current) => {
        const existingCompleted = Array.isArray(current.completedLessons)
          ? current.completedLessons
          : [];
        const nextCompleted = existingCompleted.includes(topicId)
          ? existingCompleted
          : [...existingCompleted, topicId];
        const prevTopicState = current.topicProgress?.[topicId] || {};
        return {
          ...current,
          lastActiveTopicId: topicId,
          completedLessons: nextCompleted,
          topicProgress: {
            ...(current.topicProgress || {}),
            [topicId]: {
              ...prevTopicState,
              ...details,
              completed: true,
              completedAt: prevTopicState.completedAt || new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });

      try {
        const freshGam = await getSingleton(SINGLETON_KEYS.GAMIFICATION);
        const reconciled = reconcileGamificationState({
          gamification: freshGam,
          progress: updatedProgress,
          attempts,
          notesCount: notes.length,
          snippetsCount: snippets.length,
          recordActivityToday: true,
        });
        const savedGam = await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification);
        setGamification(savedGam);
        playFeedbackSound('success', settingsRef.current?.soundEnabled !== false);
      } catch {
        // Non-blocking gamification sync
      }

      return updatedProgress;
    },
    [updateProgress, attempts, notes.length, snippets.length]
  );

  const recordTopicQuizAttempt = useCallback(
    async (topicId, { score, total, passed, durationMs = null }) => {
      const now = new Date().toISOString();
      let newlyCompleted = false;

      const updatedProgress = await updateProgress((current) => {
        const existingCompleted = Array.isArray(current.completedLessons)
          ? current.completedLessons
          : [];
        const completedSet = new Set(existingCompleted);
        const prev = current.topicProgress?.[topicId] || {};

        const nextQuizAttempts = (Number(prev.quizAttempts) || 0) + 1;
        const nextQuizPassCount = (Number(prev.quizPassCount) || 0) + (passed ? 1 : 0);
        const nextBestQuizScore = Math.max(Number(prev.bestQuizScore) || 0, Number(score) || 0);
        const nextQuizPassed = Boolean(prev.quizPassed || passed);
        const passedExamIds = Array.isArray(prev.passedExamIds) ? prev.passedExamIds : [];
        const canComplete =
          nextQuizPassed &&
          passedExamIds.length >= 1 &&
          (completedSet.has(topicId) || isLeafTopicUnlocked(topicId, completedSet));

        if (canComplete && !completedSet.has(topicId)) {
          newlyCompleted = true;
        }

        const nextCompleted = canComplete && !existingCompleted.includes(topicId)
          ? [...existingCompleted, topicId]
          : existingCompleted;

        const existingHistory = Array.isArray(current.assessmentHistory)
          ? current.assessmentHistory
          : [];
        const historyEntry = {
          id: generateId('hist'),
          type: 'quiz',
          topicId,
          attemptNumber: nextQuizAttempts,
          obtainedMarks: Number(score) || 0,
          totalMarks: Number(total) || 6,
          passed: Boolean(passed),
          durationMs: typeof durationMs === 'number' && durationMs >= 0 ? Math.round(durationMs) : null,
          timestamp: now,
        };

        return {
          ...current,
          lastActiveTopicId: topicId,
          completedLessons: nextCompleted,
          assessmentHistory: [...existingHistory, historyEntry],
          topicProgress: {
            ...(current.topicProgress || {}),
            [topicId]: {
              ...prev,
              quizAttempts: nextQuizAttempts,
              quizPassCount: nextQuizPassCount,
              lastQuizScore: Number(score) || 0,
              quizTotal: Number(total) || 6,
              bestQuizScore: nextBestQuizScore,
              quizPassed: nextQuizPassed,
              completed: Boolean(prev.completed || canComplete),
              completedAt: canComplete ? prev.completedAt || now : prev.completedAt || null,
              updatedAt: now,
            },
          },
        };
      });

      queuePendingSyncChange({ type: 'quiz-attempt', topicId, timestamp: now });

      try {
        const freshGam = await getSingleton(SINGLETON_KEYS.GAMIFICATION);
        const reconciled = reconcileGamificationState({
          gamification: freshGam,
          progress: updatedProgress,
          attempts: attemptsRef.current,
          notesCount: notesRef.current.length,
          snippetsCount: snippetsRef.current.length,
          recordActivityToday: Boolean(passed || newlyCompleted),
        });
        const savedGam = await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification);
        setGamification(savedGam);
        playFeedbackSound(passed ? 'success' : 'error', settingsRef.current?.soundEnabled !== false);
      } catch {
        // Non-blocking gamification sync
      }

      refreshDiagnostics();
      return {
        progress: updatedProgress,
        newlyCompleted,
        topicState: updatedProgress.topicProgress?.[topicId] || {},
      };
    },
    [updateProgress, refreshDiagnostics, queuePendingSyncChange]
  );

  const recordTopicExamAttempt = useCallback(
    async (topicId, examId, { passed, passedCount, totalCount, durationMs = null }) => {
      const now = new Date().toISOString();
      let newlyCompleted = false;

      const updatedProgress = await updateProgress((current) => {
        const existingCompleted = Array.isArray(current.completedLessons)
          ? current.completedLessons
          : [];
        const completedSet = new Set(existingCompleted);
        const prev = current.topicProgress?.[topicId] || {};

        const prevPassedExams = Array.isArray(prev.passedExamIds) ? prev.passedExamIds : [];
        const nextPassedExamIds =
          passed && !prevPassedExams.includes(examId)
            ? [...prevPassedExams, examId]
            : prevPassedExams;

        const nextExamAttempts = (Number(prev.examAttempts) || 0) + 1;
        const nextExamPassCount = (Number(prev.examPassCount) || 0) + (passed ? 1 : 0);
        const nextQuizPassed = Boolean(prev.quizPassed);

        const canComplete =
          nextQuizPassed &&
          nextPassedExamIds.length >= 1 &&
          (completedSet.has(topicId) || isLeafTopicUnlocked(topicId, completedSet));

        if (canComplete && !completedSet.has(topicId)) {
          newlyCompleted = true;
        }

        const nextCompleted = canComplete && !existingCompleted.includes(topicId)
          ? [...existingCompleted, topicId]
          : existingCompleted;

        const existingHistory = Array.isArray(current.assessmentHistory)
          ? current.assessmentHistory
          : [];
        const historyEntry = {
          id: generateId('hist'),
          type: 'exam',
          topicId,
          examId,
          attemptNumber: nextExamAttempts,
          obtainedMarks: Number(passedCount) || 0,
          totalMarks: Number(totalCount) || 0,
          passed: Boolean(passed),
          durationMs: typeof durationMs === 'number' && durationMs >= 0 ? Math.round(durationMs) : null,
          timestamp: now,
        };

        return {
          ...current,
          lastActiveTopicId: topicId,
          completedLessons: nextCompleted,
          assessmentHistory: [...existingHistory, historyEntry],
          topicProgress: {
            ...(current.topicProgress || {}),
            [topicId]: {
              ...prev,
              examAttempts: nextExamAttempts,
              examPassCount: nextExamPassCount,
              passedExamIds: nextPassedExamIds,
              examResults: {
                ...(prev.examResults || {}),
                [examId]: {
                  passed: Boolean(passed),
                  passedCount: Number(passedCount) || 0,
                  totalCount: Number(totalCount) || 0,
                  updatedAt: now,
                },
              },
              completed: Boolean(prev.completed || canComplete),
              completedAt: canComplete ? prev.completedAt || now : prev.completedAt || null,
              updatedAt: now,
            },
          },
        };
      });

      queuePendingSyncChange({ type: 'exam-attempt', topicId, examId, timestamp: now });

      try {
        const freshGam = await getSingleton(SINGLETON_KEYS.GAMIFICATION);
        const reconciled = reconcileGamificationState({
          gamification: freshGam,
          progress: updatedProgress,
          attempts: attemptsRef.current,
          notesCount: notesRef.current.length,
          snippetsCount: snippetsRef.current.length,
          recordActivityToday: Boolean(passed || newlyCompleted),
        });
        const savedGam = await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification);
        setGamification(savedGam);
        playFeedbackSound(passed ? 'success' : 'error', settingsRef.current?.soundEnabled !== false);
      } catch {
        // Non-blocking gamification sync
      }

      refreshDiagnostics();
      return {
        progress: updatedProgress,
        newlyCompleted,
        topicState: updatedProgress.topicProgress?.[topicId] || {},
      };
    },
    [updateProgress, refreshDiagnostics, queuePendingSyncChange]
  );

  const setLastActiveTopic = useCallback(
    async (topicId, topicPatch = null) => {
      const current = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progressRef.current || {};
      if (!topicPatch && current.lastActiveTopicId === topicId) {
        return current;
      }
      return updateProgress((latest) => {
        const nextTopicProgress = topicPatch
          ? {
              ...(latest.topicProgress || {}),
              [topicId]: {
                ...(latest.topicProgress?.[topicId] || {}),
                ...topicPatch,
                updatedAt: new Date().toISOString(),
              },
            }
          : latest.topicProgress || {};
        return {
          ...latest,
          lastActiveTopicId: topicId,
          topicProgress: nextTopicProgress,
        };
      });
    },
    [updateProgress]
  );

  const saveCodeDraft = useCallback(
    async (draftKey, code) => {
      return updateProgress((current) => ({
        ...current,
        lessonDrafts: {
          ...(current.lessonDrafts || {}),
          [draftKey]: code,
        },
      }));
    },
    [updateProgress]
  );

  const recordProblemAttempt = useCallback(
    async ({ problemId, code, passed, passedCount, totalCount, durationMs, errorMessage = null }) => {
      const now = new Date().toISOString();
      const record = {
        id: generateId('att'),
        problemId,
        code,
        passed: Boolean(passed),
        passedCount: Number(passedCount) || 0,
        totalCount: Number(totalCount) || 0,
        durationMs: Number(durationMs) || 0,
        errorMessage: errorMessage || null,
        createdAt: now,
        updatedAt: now,
      };
      await putRecord(STORES.ATTEMPTS, record);
      const nextAttempts = sortByUpdatedDesc([record, ...attempts]);
      setAttempts(nextAttempts);

      let latestProgress = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progress;
      if (record.passed) {
        latestProgress = await updateProgress((current) => {
          const existingSolved = Array.isArray(current.solvedProblems) ? current.solvedProblems : [];
          if (existingSolved.includes(problemId)) {
            return current;
          }
          return {
            ...current,
            solvedProblems: [...existingSolved, problemId],
          };
        });
      }

      queuePendingSyncChange({
        type: 'problem-attempt',
        problemId,
        passed: record.passed,
        timestamp: now,
      });

      try {
        const freshGam = await getSingleton(SINGLETON_KEYS.GAMIFICATION);
        const reconciled = reconcileGamificationState({
          gamification: freshGam,
          progress: latestProgress,
          attempts: nextAttempts,
          notesCount: notes.length,
          snippetsCount: snippets.length,
          recordActivityToday: true,
          latestProblemPassed: record.passed,
        });
        const savedGam = await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification);
        setGamification(savedGam);
        playFeedbackSound(record.passed ? 'success' : 'error', settings?.soundEnabled !== false);
      } catch {
        // Non-blocking gamification sync
      }

      refreshDiagnostics();
      return record;
    },
    [updateProgress, refreshDiagnostics, queuePendingSyncChange, attempts, progress, notes.length, snippets.length, settings?.soundEnabled]
  );

  const exportBackup = useCallback(async () => {
    const payload = await buildExportPayload();
    return triggerJsonDownload(payload);
  }, []);

  const validateBackupFile = useCallback((rawText) => {
    return parseAndValidateBackup(rawText);
  }, []);

  const restoreBackup = useCallback(
    async (validatedPayload) => {
      await restoreBackupData(validatedPayload);
      await loadAllFromDatabase();
    },
    [loadAllFromDatabase]
  );

  const resetApplication = useCallback(async () => {
    setGithubToken('');
    githubTokenRef.current = '';
    setGithubAuthNotice(null);
    setRemoteUpdateNotice(null);
    await removeDeviceSecret(DEVICE_GITHUB_TOKEN_KEY);
    await resetAllApplicationData();
    await loadAllFromDatabase();
  }, [loadAllFromDatabase]);

  const recordSyncEvent = useCallback(
    async ({ repo, action, status, filesCount = 0, message = '' }) => {
      const now = new Date().toISOString();
      const entry = {
        id: generateId('sync'),
        repo,
        action,
        status,
        filesCount,
        message,
        createdAt: now,
        updatedAt: now,
      };
      await putRecord(STORES.SYNC_HISTORY, entry);
      setSyncHistory((prev) => sortByUpdatedDesc([entry, ...prev]).slice(0, 30));
      refreshDiagnostics();
      return entry;
    },
    [refreshDiagnostics]
  );

  const updateGitHubPrefs = useCallback(async (patch) => {
    const fresh = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || {};
    const owner = String(patch?.username || fresh.username || fresh.repoOwner || '').trim();
    const lockedFields = owner
      ? {
          repoOwner: owner,
          repoName: DEFAULT_JS_QUEST_REPO_NAME,
          selectedRepo: `${owner}/${DEFAULT_JS_QUEST_REPO_NAME}`,
          repoVisibility: 'public',
        }
      : {
          repoName: DEFAULT_JS_QUEST_REPO_NAME,
          repoVisibility: 'public',
        };
    const updated = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
      ...fresh,
      ...patch,
      ...lockedFields,
    });
    setGithubPrefs(updated);
    githubPrefsRef.current = updated;
    if (updated.selectedRepo) {
      const freshCert = (await getSingleton(SINGLETON_KEYS.CERTIFICATE)) || {};
      const nextCert = await putSingleton(SINGLETON_KEYS.CERTIFICATE, {
        ...freshCert,
        repositoryUrl: `https://github.com/${updated.selectedRepo}`,
      });
      setCertificate(nextCert);
      certificateRef.current = nextCert;
    }
    return updated;
  }, []);

  const performPushSyncWithToken = useCallback(
    async (token, targetRepo, { forcePush = false, silent = false } = {}) => {
      try {
        const [
          freshProfile,
          freshSettings,
          freshProgress,
          freshGamification,
          freshCertificate,
          freshMeta,
          freshGithubPrefs,
        ] = await Promise.all([
          getSingleton(SINGLETON_KEYS.PROFILE),
          getSingleton(SINGLETON_KEYS.SETTINGS),
          getSingleton(SINGLETON_KEYS.PROGRESS),
          getSingleton(SINGLETON_KEYS.GAMIFICATION),
          getSingleton(SINGLETON_KEYS.CERTIFICATE),
          getSingleton(SINGLETON_KEYS.META),
          getSingleton(SINGLETON_KEYS.GITHUB_PREFS),
        ]);
        const currentPrefs = freshGithubPrefs || githubPrefsRef.current || {};

        if (!forcePush) {
          const remoteInspection = await inspectRemoteProgress(token, targetRepo);
          const conflict = detectSyncConflict({
            localProgress: freshProgress,
            localGamification: freshGamification,
            remoteInspection,
            lastRemoteSha: currentPrefs.lastRemoteSha,
          });
          if (conflict.hasConflict) {
            await updateGitHubPrefs({
              syncMeta: {
                ...(currentPrefs.syncMeta || {}),
                lastStatus: 'conflict',
                conflictInfo: conflict,
              },
            });
            await recordSyncEvent({
              repo: targetRepo,
              action: 'push',
              status: 'conflict',
              message: 'Remote repository has newer or differing progress.',
            });
            return { status: 'conflict', conflict };
          }
        }

        const files = buildSyncFiles({
          profile: freshProfile,
          settings: freshSettings,
          progress: freshProgress,
          gamification: freshGamification,
          certificate: freshCertificate,
          attempts: attemptsRef.current,
          notes: notesRef.current,
          snippets: snippetsRef.current,
          bookmarks: bookmarksRef.current,
          syncMeta: currentPrefs.syncMeta || null,
          deviceId: freshMeta?.deviceId || metaRef.current?.deviceId || null,
        });

        const pushRes = await pushFilesToGitHub(
          token,
          targetRepo,
          files,
          `JS Quest backup (${APP_VERSION_DISPLAY})`,
          {
            defaultBranch: currentPrefs.defaultBranch || 'main',
            syncMeta: currentPrefs.syncMeta || null,
            deviceId: freshMeta?.deviceId || metaRef.current?.deviceId || null,
          }
        );

        const nowIso = new Date().toISOString();
        await updateGitHubPrefs({
          authStatus: 'valid',
          lastSyncAt: nowIso,
          lastSyncStatus: 'success',
          lastSyncError: '',
          lastRemoteSha: pushRes.remoteProgressSha || currentPrefs.lastRemoteSha || '',
          syncMeta: {
            ...(currentPrefs.syncMeta || {}),
            localVersion: pushRes.localVersion,
            remoteVersion: pushRes.remoteVersion,
            lastSyncedAt: nowIso,
            lastStatus: 'synced',
            pendingChanges: [],
            tombstones: currentPrefs.syncMeta?.tombstones || [],
            lastDiff: pushRes.diff,
            fileHashes: pushRes.fileHashes || {},
            conflictInfo: null,
          },
        });

        const freshCert = (await getSingleton(SINGLETON_KEYS.CERTIFICATE)) || {};
        const nextCert = await putSingleton(SINGLETON_KEYS.CERTIFICATE, {
          ...freshCert,
          repositoryUrl: pushRes.repoUrl,
          publishedToGithub: true,
        });
        setCertificate(nextCert);
        certificateRef.current = nextCert;

        await recordSyncEvent({
          repo: targetRepo,
          action: silent ? 'auto-backup' : 'push',
          status: 'success',
          filesCount: pushRes.updatedCount,
          message: `Synced ${pushRes.updatedCount} updated file(s), ${pushRes.skippedCount} unchanged.`,
        });

        return { status: 'synced', ...pushRes };
      } catch (error) {
        if (error?.code === 'AUTH_EXPIRED' || error?.status === 401) {
          await removeDeviceSecret(DEVICE_GITHUB_TOKEN_KEY);
          setGithubToken('');
          githubTokenRef.current = '';
          await updateGitHubPrefs({
            connected: false,
            authStatus: 'expired',
            lastSyncStatus: 'error',
            lastSyncError: error.message,
          });
          setGithubAuthNotice({ code: 'AUTH_EXPIRED', message: error.message });
        } else {
          await updateGitHubPrefs({
            lastSyncStatus: 'error',
            lastSyncError: error?.message || 'GitHub sync failed.',
          });
        }

        await recordSyncEvent({
          repo: targetRepo,
          action: silent ? 'auto-backup' : 'push',
          status: 'error',
          message: error?.message || 'GitHub sync failed.',
        });
        throw error;
      }
    },
    [updateGitHubPrefs, recordSyncEvent]
  );

  const restoreRemoteBackupWithToken = useCallback(
    async (token, targetRepo, { mode = 'merge', repoMeta = null } = {}) => {
      let remoteBackup;
      try {
        remoteBackup = await fetchAndVerifyRemoteBackup(
          token,
          targetRepo,
          verifyRemoteBackupIntegrity
        );
      } catch (err) {
        await recordSyncEvent({
          repo: targetRepo,
          action: 'restore',
          status: 'error',
          message: err?.message || 'Remote backup verification failed.',
        });
        throw err;
      }

      const remoteData = remoteBackup.progress;
      const nowIso = new Date().toISOString();

      let finalProgress;
      let finalNotes;
      let finalSnippets;
      let finalBookmarks;
      let finalAttempts;

      if (mode === 'replace') {
        await Promise.all([
          clearObjectStore(STORES.NOTES),
          clearObjectStore(STORES.SNIPPETS),
          clearObjectStore(STORES.BOOKMARKS),
          clearObjectStore(STORES.ATTEMPTS),
        ]);

        finalProgress = await putSingleton(SINGLETON_KEYS.PROGRESS, {
          ...createDefaultProgress(),
          completedLessons: Array.isArray(remoteData.completedLessons) ? remoteData.completedLessons : [],
          solvedProblems: Array.isArray(remoteData.solvedProblems) ? remoteData.solvedProblems : [],
          topicProgress: remoteData.topicProgress || {},
          missionProgress: remoteData.missionProgress || {},
          lessonDrafts: remoteData.lessonDrafts || {},
          assessmentHistory: Array.isArray(remoteData.assessmentHistory) ? remoteData.assessmentHistory : [],
          lastActiveTopicId: remoteData.lastActiveTopicId || null,
        });
        progressRef.current = finalProgress;
        setProgress(finalProgress);

        const writeArrayStore = async (storeName, items, setter, refObj) => {
          const cleanList = Array.isArray(items) ? items.filter((i) => i && typeof i.id === 'string') : [];
          for (const item of cleanList) {
            await putRecord(storeName, item);
          }
          const sorted = sortByUpdatedDesc(cleanList);
          setter(sorted);
          refObj.current = sorted;
          return sorted;
        };

        finalNotes = await writeArrayStore(STORES.NOTES, remoteBackup.notes, setNotes, notesRef);
        finalSnippets = await writeArrayStore(STORES.SNIPPETS, remoteBackup.snippets, setSnippets, snippetsRef);
        finalBookmarks = await writeArrayStore(STORES.BOOKMARKS, remoteBackup.bookmarks, setBookmarks, bookmarksRef);
        finalAttempts = await writeArrayStore(STORES.ATTEMPTS, remoteBackup.attempts, setAttempts, attemptsRef);
      } else {
        finalProgress = await updateProgress((current) =>
          mergeLearningProgress(current, remoteData)
        );

        const applyMergedStore = async (storeName, existingItems, incomingItems, fallbackFn, setter, refObj) => {
          const mergedList = mergeCollectionByPermanentId(existingItems, incomingItems, fallbackFn);
          for (const item of mergedList) {
            await putRecord(storeName, item);
          }
          setter(mergedList);
          refObj.current = mergedList;
          return mergedList;
        };

        finalNotes = await applyMergedStore(
          STORES.NOTES,
          notesRef.current,
          remoteBackup.notes,
          null,
          setNotes,
          notesRef
        );
        finalSnippets = await applyMergedStore(
          STORES.SNIPPETS,
          snippetsRef.current,
          remoteBackup.snippets,
          null,
          setSnippets,
          snippetsRef
        );
        finalBookmarks = await applyMergedStore(
          STORES.BOOKMARKS,
          bookmarksRef.current,
          remoteBackup.bookmarks,
          (b) => `${b.type}:${b.targetId}`,
          setBookmarks,
          bookmarksRef
        );
        finalAttempts = await applyMergedStore(
          STORES.ATTEMPTS,
          attemptsRef.current,
          remoteBackup.attempts,
          null,
          setAttempts,
          attemptsRef
        );
      }

      // Restore non-sensitive settings preferences (when replacing, or if local has defaults)
      if (remoteBackup.preferences) {
        const currentSettings = (await getSingleton(SINGLETON_KEYS.SETTINGS)) || createDefaultSettings();
        const nextSettings =
          mode === 'replace'
            ? { ...currentSettings, ...remoteBackup.preferences }
            : currentSettings;
        const savedSettings = await putSingleton(SINGLETON_KEYS.SETTINGS, nextSettings);
        settingsRef.current = savedSettings;
        setSettings(savedSettings);
        syncUIFromSettings(savedSettings);
      }

      // Restore display name into profile if empty or replacing
      if (remoteBackup.learnerDisplayName && remoteBackup.learnerDisplayName !== 'JS Quest Learner') {
        const currentProf = (await getSingleton(SINGLETON_KEYS.PROFILE)) || createDefaultProfile();
        if (!currentProf.fullName?.trim() || mode === 'replace') {
          const savedProf = await putSingleton(SINGLETON_KEYS.PROFILE, {
            ...currentProf,
            fullName: currentProf.fullName?.trim() || remoteBackup.learnerDisplayName,
          });
          profileRef.current = savedProf;
          setProfile(savedProf);
        }
      }

      // Reconcile gamification accurately from restored/merged topics, problems, notes, practices
      // Never silently overwrite XP history when merging across devices; never re-award XP on restored completions
      const localGam = (await getSingleton(SINGLETON_KEYS.GAMIFICATION)) || createDefaultGamification();
      const baseGam =
        mode === 'replace'
          ? { ...createDefaultGamification(), ...(remoteBackup.gamification || {}) }
          : mergeGamificationState(localGam, remoteBackup.gamification || {});
      const reconciled = reconcileGamificationState({
        gamification: baseGam,
        progress: finalProgress,
        attempts: finalAttempts,
        notesCount: finalNotes.length,
        snippetsCount: finalSnippets.length,
      });
      const savedGam = await putSingleton(SINGLETON_KEYS.GAMIFICATION, reconciled.gamification);
      setGamification(savedGam);

      // Restore certificate status if issued remotely
      if (remoteBackup.certificate) {
        const certDefaults = createDefaultCertificate();
        const currentCert = (await getSingleton(SINGLETON_KEYS.CERTIFICATE)) || certDefaults;
        const nextCert = await putSingleton(SINGLETON_KEYS.CERTIFICATE, {
          ...certDefaults,
          ...currentCert,
          eligible: Boolean(currentCert.eligible || remoteBackup.certificate.eligible),
          issued: Boolean(currentCert.issued || remoteBackup.certificate.issued),
          issueDate: currentCert.issueDate || remoteBackup.certificate.issueDate || null,
          repositoryUrl: currentCert.repositoryUrl || `https://github.com/${targetRepo}`,
          finalAssessment: remoteBackup.certificate.finalAssessment?.passed
            ? remoteBackup.certificate.finalAssessment
            : currentCert.finalAssessment,
        });
        certificateRef.current = nextCert;
        setCertificate(nextCert);
      }

      // Mark restoration complete & preserve THIS device's unique deviceId
      const currentMeta = (await getSingleton(SINGLETON_KEYS.META)) || createDefaultMeta();
      const savedMeta = await putSingleton(SINGLETON_KEYS.META, {
        ...currentMeta,
        onboardingStatus: 'completed',
        lastRestoredAt: nowIso,
      });
      metaRef.current = savedMeta;
      setMeta(savedMeta);

      const currentPrefs = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || createDefaultGithubPrefs();
      await updateGitHubPrefs({
        connected: true,
        authStatus: 'valid',
        ...(repoMeta
          ? {
              repoId: repoMeta.id,
              selectedRepo: repoMeta.fullName,
              repoOwner: repoMeta.owner,
              repoName: repoMeta.name,
              defaultBranch: repoMeta.defaultBranch,
              repoVisibility: repoMeta.isPrivate ? 'private' : 'public',
            }
          : { selectedRepo: targetRepo }),
        lastSyncAt: nowIso,
        lastSyncStatus: 'success',
        lastSyncError: '',
        lastRemoteSha: remoteBackup.sha || '',
        syncMeta: {
          ...(currentPrefs.syncMeta || {}),
          remoteVersion: Number(remoteBackup.syncManifest?.remoteVersion) || 1,
          localVersion: Math.max(
            Number(currentPrefs.syncMeta?.localVersion) || 1,
            Number(remoteBackup.syncManifest?.remoteVersion) || 1
          ),
          lastSyncedAt: nowIso,
          lastStatus: 'synced',
          pendingChanges: [],
          conflictInfo: null,
        },
      });
      setRemoteUpdateNotice(null);

      await recordSyncEvent({
        repo: targetRepo,
        action: 'restore',
        status: 'success',
        filesCount: finalAttempts.length + finalNotes.length + finalSnippets.length + 1,
        message: `Restored ${finalProgress.completedLessons.length} topic(s), ${finalProgress.solvedProblems.length} problem(s), ${finalSnippets.length} practice(s), ${finalNotes.length} note(s).`,
      });

      refreshDiagnostics();
      return {
        progress: finalProgress,
        verification: remoteBackup.verification,
        mode,
        counts: {
          completedTopics: finalProgress.completedLessons.length,
          solvedProblems: finalProgress.solvedProblems.length,
          practices: finalSnippets.length,
          notes: finalNotes.length,
          bookmarks: finalBookmarks.length,
          attempts: finalAttempts.length,
        },
      };
    },
    [updateProgress, updateGitHubPrefs, recordSyncEvent, syncUIFromSettings, refreshDiagnostics]
  );

  const completeOnboardingStartFresh = useCallback(async () => {
    const currentMeta = (await getSingleton(SINGLETON_KEYS.META)) || createDefaultMeta();
    const updated = await putSingleton(SINGLETON_KEYS.META, {
      ...currentMeta,
      onboardingStatus: 'completed',
    });
    metaRef.current = updated;
    setMeta(updated);
    return updated;
  }, []);

  const inspectGitHubAccountForSetup = useCallback(async (rawToken) => {
    const clean = String(rawToken || '').trim();
    const user = await verifyGitHubToken(clean);
    await setDeviceSecret(DEVICE_GITHUB_TOKEN_KEY, clean);
    setGithubToken(clean);
    githubTokenRef.current = clean;
    setGithubAuthNotice(null);

    const inspection = await inspectRepositoryForRestore(
      clean,
      user.login,
      DEFAULT_JS_QUEST_REPO_NAME
    );

    const fresh = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || createDefaultGithubPrefs();
    const lockedFullName = `${user.login}/${DEFAULT_JS_QUEST_REPO_NAME}`;
    const updatedPrefs = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
      ...fresh,
      connected: true,
      authStatus: 'valid',
      username: user.login,
      profileUrl: user.profileUrl,
      repoId: inspection.repo?.id || fresh.repoId || null,
      selectedRepo: lockedFullName,
      repoOwner: user.login,
      repoName: DEFAULT_JS_QUEST_REPO_NAME,
      defaultBranch: inspection.repo?.defaultBranch || fresh.defaultBranch || 'main',
      repoVisibility: 'public',
      lastSyncError: '',
    });
    setGithubPrefs(updatedPrefs);
    githubPrefsRef.current = updatedPrefs;

    const currentProg = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progressRef.current || {};
    const localSummary = computeLocalDataSummary({
      profile: profileRef.current,
      progress: currentProg,
      notes: notesRef.current,
      snippets: snippetsRef.current,
      bookmarks: bookmarksRef.current,
      attempts: attemptsRef.current,
    });

    return { user, inspection, githubPrefs: updatedPrefs, localSummary };
  }, []);

  const inspectSelectedRepoForRestore = useCallback(async () => {
    const token = githubTokenRef.current;
    const username = githubPrefsRef.current?.username || githubPrefsRef.current?.repoOwner;
    if (!token || !username) {
      throw new Error('Connect your GitHub account first.');
    }
    return inspectRepositoryForRestore(token, username, DEFAULT_JS_QUEST_REPO_NAME);
  }, []);

  const confirmGitHubRestore = useCallback(
    async ({ mode = 'merge', repoMeta = null } = {}) => {
      const token = githubTokenRef.current;
      const username = githubPrefsRef.current?.username || githubPrefsRef.current?.repoOwner;
      if (!token || !username) {
        throw new Error('Connect your GitHub account first.');
      }
      const targetRepo = `${username}/${DEFAULT_JS_QUEST_REPO_NAME}`;

      const currentProg = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progressRef.current || {};
      const localSummary = computeLocalDataSummary({
        profile: profileRef.current,
        progress: currentProg,
        notes: notesRef.current,
        snippets: snippetsRef.current,
        bookmarks: bookmarksRef.current,
        attempts: attemptsRef.current,
      });

      if (localSummary.hasLocalData && mode !== 'merge' && mode !== 'replace') {
        throw new Error('CONFIRMATION_REQUIRED');
      }

      return restoreRemoteBackupWithToken(token, targetRepo, {
        mode: localSummary.hasLocalData ? mode : 'replace',
        repoMeta,
      });
    },
    [restoreRemoteBackupWithToken]
  );

  const initializeNewRepoFromSetup = useCallback(async () => {
    const token = githubTokenRef.current;
    const username = githubPrefsRef.current?.username;
    if (!token || !username) {
      throw new Error('Connect your GitHub account first.');
    }

    // Verify JS-Quest does NOT already contain JS Quest data before initializing
    const inspection = await inspectRepositoryForRestore(
      token,
      username,
      DEFAULT_JS_QUEST_REPO_NAME
    );
    if (inspection.repoExists && inspection.hasValidData) {
      throw new Error('Existing JS Quest data found in this repository. Use Restore instead.');
    }

    const repo = inspection.repoExists
      ? inspection.repo
      : await ensureDefaultJsQuestRepo(token, username);

    const updatedPrefs = await updateGitHubPrefs({
      connected: true,
      authStatus: 'valid',
      repoId: repo.id,
      selectedRepo: `${username}/${DEFAULT_JS_QUEST_REPO_NAME}`,
      repoOwner: username,
      repoName: DEFAULT_JS_QUEST_REPO_NAME,
      defaultBranch: repo.defaultBranch,
      repoVisibility: 'public',
    });

    const currentProg = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progressRef.current || {};
    const localSummary = computeLocalDataSummary({
      profile: profileRef.current,
      progress: currentProg,
      notes: notesRef.current,
      snippets: snippetsRef.current,
      bookmarks: bookmarksRef.current,
      attempts: attemptsRef.current,
    });

    // Only push local data if the device actually has data; never upload an empty DB over existing backups
    if (localSummary.hasLocalData) {
      await performPushSyncWithToken(token, `${username}/${DEFAULT_JS_QUEST_REPO_NAME}`, {
        forcePush: false,
        silent: false,
      });
    }

    await completeOnboardingStartFresh();
    return { repo, githubPrefs: updatedPrefs };
  }, [updateGitHubPrefs, performPushSyncWithToken, completeOnboardingStartFresh]);

  const connectGitHubWithToken = useCallback(
    async (rawToken) => {
      const clean = String(rawToken || '').trim();
      const user = await verifyGitHubToken(clean);
      await setDeviceSecret(DEVICE_GITHUB_TOKEN_KEY, clean);
      setGithubToken(clean);
      githubTokenRef.current = clean;
      setGithubAuthNotice(null);

      // First inspect JS-Quest without creating or overwriting any repository
      const preInspection = await inspectRepositoryForRestore(
        clean,
        user.login,
        DEFAULT_JS_QUEST_REPO_NAME
      );
      const defaultRepo = preInspection.repoExists
        ? { ...preInspection.repo, createdNow: false }
        : await ensureDefaultJsQuestRepo(clean, user.login);

      const lockedFullName = `${user.login}/${DEFAULT_JS_QUEST_REPO_NAME}`;
      const fresh = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || createDefaultGithubPrefs();
      const updated = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
        ...fresh,
        connected: true,
        authStatus: 'valid',
        username: user.login,
        profileUrl: user.profileUrl,
        repoId: defaultRepo.id,
        selectedRepo: lockedFullName,
        repoOwner: user.login,
        repoName: DEFAULT_JS_QUEST_REPO_NAME,
        defaultBranch: defaultRepo.defaultBranch,
        repoVisibility: 'public',
        autoSync: fresh.autoSync !== undefined ? fresh.autoSync : true,
        lastSyncError: '',
      });
      setGithubPrefs(updated);
      githubPrefsRef.current = updated;

      const freshCert = (await getSingleton(SINGLETON_KEYS.CERTIFICATE)) || createDefaultCertificate();
      const nextCert = await putSingleton(SINGLETON_KEYS.CERTIFICATE, {
        ...freshCert,
        repositoryUrl: defaultRepo.htmlUrl || `https://github.com/${lockedFullName}`,
      });
      setCertificate(nextCert);
      certificateRef.current = nextCert;

      if (user.profileUrl) {
        const freshProf = (await getSingleton(SINGLETON_KEYS.PROFILE)) || createDefaultProfile();
        if (!freshProf.githubProfileLink) {
          const nextProf = await putSingleton(SINGLETON_KEYS.PROFILE, {
            ...freshProf,
            githubProfileLink: user.profileUrl,
          });
          setProfile(nextProf);
          profileRef.current = nextProf;
        }
      }

      let syncOutcome = null;
      try {
        const currentProg = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progressRef.current || {};
        const localSummary = computeLocalDataSummary({
          profile: profileRef.current,
          progress: currentProg,
          notes: notesRef.current,
          snippets: snippetsRef.current,
          bookmarks: bookmarksRef.current,
          attempts: attemptsRef.current,
        });

        // Never overwrite remote data with empty local DB, and never silently replace local data without confirmation
        if (preInspection.repoExists && preInspection.hasValidData) {
          syncOutcome = {
            status: localSummary.hasLocalData ? 'merge_required' : 'restore_available',
            inspection: preInspection,
            localSummary,
          };
        } else if (localSummary.hasLocalData) {
          syncOutcome = await performPushSyncWithToken(clean, lockedFullName, {
            forcePush: false,
            silent: false,
          });
        } else {
          syncOutcome = {
            status: 'connected_empty',
            inspection: preInspection,
            localSummary,
          };
        }
      } catch (syncErr) {
        syncOutcome = { status: 'error', error: syncErr?.message || 'Initial sync deferred.' };
      }

      return { user, repo: defaultRepo, githubPrefs: updated, syncOutcome };
    },
    [performPushSyncWithToken]
  );

  const disconnectGitHub = useCallback(async () => {
    if (autoSyncTimerRef.current) {
      clearTimeout(autoSyncTimerRef.current);
    }
    await removeDeviceSecret(DEVICE_GITHUB_TOKEN_KEY);
    setGithubToken('');
    githubTokenRef.current = '';
    setGithubAuthNotice(null);
    setRemoteUpdateNotice(null);
    const fresh = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || {};
    const updated = await putSingleton(SINGLETON_KEYS.GITHUB_PREFS, {
      ...fresh,
      connected: false,
      authStatus: 'disconnected',
      lastSyncError: '',
    });
    setGithubPrefs(updated);
    githubPrefsRef.current = updated;
    return updated;
  }, []);

  const syncNowWithGitHub = useCallback(
    async ({ forcePush = false } = {}) => {
      const token = githubTokenRef.current;
      const currentPrefs = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || githubPrefsRef.current || {};
      if (!token) {
        throw new Error('Connect your GitHub account first.');
      }
      const owner = currentPrefs.username || currentPrefs.repoOwner;
      if (!owner) {
        throw new Error('Connect your GitHub account first.');
      }
      const lockedRepo = `${owner}/${DEFAULT_JS_QUEST_REPO_NAME}`;
      if (currentPrefs.selectedRepo !== lockedRepo || !currentPrefs.repoId) {
        const ensured = await ensureDefaultJsQuestRepo(token, owner);
        await updateGitHubPrefs({
          repoId: ensured.id,
          selectedRepo: lockedRepo,
          repoOwner: owner,
          repoName: DEFAULT_JS_QUEST_REPO_NAME,
          defaultBranch: ensured.defaultBranch,
          repoVisibility: 'public',
        });
      }
      return performPushSyncWithToken(token, lockedRepo, { forcePush, silent: false });
    },
    [performPushSyncWithToken, updateGitHubPrefs]
  );

  const pullFromGitHub = useCallback(
    async ({ mode = 'merge' } = {}) => {
      const token = githubTokenRef.current;
      const currentPrefs = (await getSingleton(SINGLETON_KEYS.GITHUB_PREFS)) || githubPrefsRef.current || {};
      const owner = currentPrefs.username || currentPrefs.repoOwner;
      if (!token || !owner) {
        throw new Error('Connect your GitHub account first.');
      }
      const targetRepo = `${owner}/${DEFAULT_JS_QUEST_REPO_NAME}`;
      return restoreRemoteBackupWithToken(token, targetRepo, { mode });
    },
    [restoreRemoteBackupWithToken]
  );

  const scheduleAutoBackup = useCallback(() => {
    const token = githubTokenRef.current;
    const prefs = githubPrefsRef.current;
    if (!token || !prefs?.connected || !prefs?.selectedRepo || prefs?.autoSync === false) {
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return;
    }
    if (autoSyncTimerRef.current) {
      clearTimeout(autoSyncTimerRef.current);
    }
    autoSyncTimerRef.current = setTimeout(() => {
      const activeToken = githubTokenRef.current;
      const activePrefs = githubPrefsRef.current;
      if (!activeToken || !activePrefs?.connected || !activePrefs?.selectedRepo || activePrefs?.autoSync === false) {
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        return;
      }
      performPushSyncWithToken(activeToken, activePrefs.selectedRepo, {
        forcePush: false,
        silent: true,
      }).catch(() => {
        // Non-blocking background sync; status recorded in syncHistory
      });
    }, 4500);
  }, [performPushSyncWithToken]);

  const saveFinalAssessmentResult = useCallback(
    async ({ quizScore, quizTotal, codingPassedIds, passed }) => {
      const defaults = createDefaultCertificate();
      const freshCert = (await getSingleton(SINGLETON_KEYS.CERTIFICATE)) || defaults;
      const freshProg = (await getSingleton(SINGLETON_KEYS.PROGRESS)) || progressRef.current || {};
      const completedSet = new Set(Array.isArray(freshProg.completedLessons) ? freshProg.completedLessons : []);
      const allLessonsDone = LEAF_TOPICS.every((topic) => completedSet.has(topic.id));

      const nextAssessment = {
        ...defaults.finalAssessment,
        ...(freshCert.finalAssessment || {}),
        quizScore: Number(quizScore) || 0,
        quizTotal: Number(quizTotal) || 5,
        codingPassedIds: Array.isArray(codingPassedIds) ? codingPassedIds : [],
        passed: Boolean(passed),
        completedAt: passed
          ? freshCert.finalAssessment?.completedAt || new Date().toISOString()
          : freshCert.finalAssessment?.completedAt || null,
      };

      const updated = await putSingleton(SINGLETON_KEYS.CERTIFICATE, {
        ...defaults,
        ...freshCert,
        finalAssessment: nextAssessment,
        eligible: allLessonsDone,
      });
      setCertificate(updated);
      if (passed) {
        playFeedbackSound('success', settingsRef.current?.soundEnabled !== false);
      }
      return updated;
    },
    []
  );

  const updateCertificateRepoUrl = useCallback(async (repositoryUrl) => {
    const defaults = createDefaultCertificate();
    const freshCert = (await getSingleton(SINGLETON_KEYS.CERTIFICATE)) || defaults;
    const updated = await putSingleton(SINGLETON_KEYS.CERTIFICATE, {
      ...defaults,
      ...freshCert,
      repositoryUrl: String(repositoryUrl || '').trim(),
    });
    setCertificate(updated);
    return updated;
  }, []);

  const issueCertificate = useCallback(
    async ({ repositoryUrl = '' } = {}) => {
      const defaults = createDefaultCertificate();
      const [freshCert, freshProg, freshProf] = await Promise.all([
        getSingleton(SINGLETON_KEYS.CERTIFICATE),
        getSingleton(SINGLETON_KEYS.PROGRESS),
        getSingleton(SINGLETON_KEYS.PROFILE),
      ]);

      const completedSet = new Set(
        Array.isArray(freshProg?.completedLessons) ? freshProg.completedLessons : []
      );
      const allLessonsDone = LEAF_TOPICS.every((topic) => completedSet.has(topic.id));
      const learnerName = String(freshProf?.fullName || '').trim();

      if (!allLessonsDone) {
        throw new Error('Complete all official curriculum topics before generating your certificate.');
      }
      if (!learnerName) {
        throw new Error('Enter your full name in your Learner Profile first.');
      }

      const cleanRepo = String(repositoryUrl || freshCert?.repositoryUrl || '').trim();
      const updated = await putSingleton(SINGLETON_KEYS.CERTIFICATE, {
        ...defaults,
        ...(freshCert || {}),
        eligible: true,
        issued: true,
        issueDate: freshCert?.issueDate || new Date().toISOString(),
        repositoryUrl: cleanRepo,
      });
      setCertificate(updated);
      playFeedbackSound('success', settings?.soundEnabled !== false);
      return updated;
    },
    [settings?.soundEnabled]
  );

  useEffect(() => {
    if (isLoading) return;
    const handleOnline = () => {
      scheduleAutoBackup();
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [isLoading, scheduleAutoBackup]);

  useEffect(() => {
    if (isLoading) return;
    if (!progress && notes.length === 0 && snippets.length === 0 && attempts.length === 0) return;
    scheduleAutoBackup();
  }, [
    isLoading,
    progress?.completedLessons?.length,
    progress?.solvedProblems?.length,
    progress?.topicProgress,
    notes,
    snippets,
    bookmarks,
    attempts.length,
    certificate?.issued,
    scheduleAutoBackup,
  ]);

  const localDataSummary = computeLocalDataSummary({
    profile,
    progress,
    notes,
    snippets,
    bookmarks,
    attempts,
  });

  return (
    <DatabaseContext.Provider
      value={{
        isLoading,
        storageError,
        meta,
        localDataSummary,
        profile,
        settings,
        progress,
        gamification,
        certificate,
        githubPrefs,
        githubAuthNotice,
        remoteUpdateNotice,
        dismissRemoteUpdateNotice: () => setRemoteUpdateNotice(null),
        hasGithubSessionToken: Boolean(githubToken),
        syncHistory,
        notes,
        snippets,
        bookmarks,
        attempts,
        diagnostics,
        updateProfile,
        updateSettings,
        updateProgress,
        markTopicCompleted,
        recordTopicQuizAttempt,
        recordTopicExamAttempt,
        setLastActiveTopic,
        saveCodeDraft,
        recordProblemAttempt,
        saveNote,
        removeNote,
        saveSnippet,
        renameSnippet,
        removeSnippet,
        addBookmark,
        removeBookmark,
        completeOnboardingStartFresh,
        inspectGitHubAccountForSetup,
        inspectSelectedRepoForRestore,
        confirmGitHubRestore,
        initializeNewRepoFromSetup,
        connectGitHubWithToken,
        disconnectGitHub,
        updateGitHubPrefs,
        syncNowWithGitHub,
        pullFromGitHub,
        saveFinalAssessmentResult,
        updateCertificateRepoUrl,
        issueCertificate,
        exportBackup,
        validateBackupFile,
        restoreBackup,
        resetApplication,
        refreshDiagnostics,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const ctx = useContext(DatabaseContext);
  if (!ctx) {
    throw new Error('useDatabase must be used inside DatabaseProvider');
  }
  return ctx;
}
