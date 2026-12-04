import {
  validateAttempt,
  validateBookmark,
  validateNote,
  validateSettings,
  validateSnippet,
  validateXpTransaction,
} from '../database/schema.js';
import {
  calculateLevelFromXp,
  mergeXpTransactions,
  summarizeXpTransactions,
} from '../gamification/gamificationEngine.js';
import { computeGitBlobSha } from './githubService.js';

export function computeLocalDataSummary({
  profile = null,
  progress = null,
  notes = [],
  snippets = [],
  bookmarks = [],
  attempts = [],
} = {}) {
  const completedLessons = Array.isArray(progress?.completedLessons)
    ? progress.completedLessons
    : [];
  const solvedSet = new Set(Array.isArray(progress?.solvedProblems) ? progress.solvedProblems : []);
  for (const att of attempts || []) {
    if (att?.passed && att.problemId) solvedSet.add(att.problemId);
  }
  const assessmentHistory = Array.isArray(progress?.assessmentHistory)
    ? progress.assessmentHistory
    : [];
  const topicProgressKeys = Object.keys(progress?.topicProgress || {});
  const draftKeys = Object.keys(progress?.lessonDrafts || {});

  const completedTopicsCount = completedLessons.length;
  const solvedProblemsCount = solvedSet.size;
  const assessmentHistoryCount = assessmentHistory.length;
  const notesCount = Array.isArray(notes) ? notes.length : 0;
  const practicesCount = Array.isArray(snippets) ? snippets.length : 0;
  const bookmarksCount = Array.isArray(bookmarks) ? bookmarks.length : 0;
  const attemptsCount = Array.isArray(attempts) ? attempts.length : 0;
  const hasProfileName = Boolean(profile?.fullName?.trim());

  const hasLocalData =
    completedTopicsCount > 0 ||
    solvedProblemsCount > 0 ||
    assessmentHistoryCount > 0 ||
    topicProgressKeys.length > 0 ||
    draftKeys.length > 0 ||
    notesCount > 0 ||
    practicesCount > 0 ||
    bookmarksCount > 0 ||
    attemptsCount > 0 ||
    hasProfileName;

  return {
    hasLocalData,
    completedTopicsCount,
    solvedProblemsCount,
    assessmentHistoryCount,
    notesCount,
    practicesCount,
    bookmarksCount,
    attemptsCount,
    hasProfileName,
  };
}

function pickEarlierIso(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  return new Date(a).getTime() <= new Date(b).getTime() ? a : b;
}

function pickLaterIso(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  return new Date(a).getTime() >= new Date(b).getTime() ? a : b;
}

export function mergeTopicProgressEntry(localTp = {}, remoteTp = {}) {
  const localPassedIds = Array.isArray(localTp.passedExamIds) ? localTp.passedExamIds : [];
  const remotePassedIds = Array.isArray(remoteTp.passedExamIds) ? remoteTp.passedExamIds : [];
  const passedExamIds = Array.from(new Set([...remotePassedIds, ...localPassedIds]));

  const localExamResults = localTp.examResults || {};
  const remoteExamResults = remoteTp.examResults || {};
  const examIds = new Set([...Object.keys(remoteExamResults), ...Object.keys(localExamResults)]);
  const mergedExamResults = {};
  for (const examId of examIds) {
    const l = localExamResults[examId];
    const r = remoteExamResults[examId];
    if (!l) {
      mergedExamResults[examId] = r;
    } else if (!r) {
      mergedExamResults[examId] = l;
    } else {
      const lTime = new Date(l.updatedAt || 0).getTime();
      const rTime = new Date(r.updatedAt || 0).getTime();
      const newer = lTime >= rTime ? l : r;
      mergedExamResults[examId] = {
        ...newer,
        passed: Boolean(l.passed || r.passed),
        passedCount: Math.max(Number(l.passedCount) || 0, Number(r.passedCount) || 0),
        totalCount: Math.max(Number(l.totalCount) || 0, Number(r.totalCount) || 0),
        updatedAt: pickLaterIso(l.updatedAt, r.updatedAt),
      };
    }
  }

  const localNewer =
    new Date(localTp.updatedAt || 0).getTime() >= new Date(remoteTp.updatedAt || 0).getTime();
  const completed = Boolean(localTp.completed || remoteTp.completed);

  return {
    ...(localNewer ? remoteTp : localTp),
    ...(localNewer ? localTp : remoteTp),
    completed,
    completedAt: completed ? pickEarlierIso(localTp.completedAt, remoteTp.completedAt) : null,
    quizAttempts: Math.max(Number(localTp.quizAttempts) || 0, Number(remoteTp.quizAttempts) || 0),
    quizPassCount: Math.max(Number(localTp.quizPassCount) || 0, Number(remoteTp.quizPassCount) || 0),
    lastQuizScore: localNewer
      ? Number(localTp.lastQuizScore ?? remoteTp.lastQuizScore) || 0
      : Number(remoteTp.lastQuizScore ?? localTp.lastQuizScore) || 0,
    quizTotal: Math.max(Number(localTp.quizTotal) || 6, Number(remoteTp.quizTotal) || 6),
    bestQuizScore: Math.max(Number(localTp.bestQuizScore) || 0, Number(remoteTp.bestQuizScore) || 0),
    quizPassed: Boolean(localTp.quizPassed || remoteTp.quizPassed),
    examAttempts: Math.max(Number(localTp.examAttempts) || 0, Number(remoteTp.examAttempts) || 0),
    examPassCount: Math.max(Number(localTp.examPassCount) || 0, Number(remoteTp.examPassCount) || 0),
    passedExamIds,
    examResults: mergedExamResults,
    updatedAt: pickLaterIso(localTp.updatedAt, remoteTp.updatedAt),
  };
}

export function mergeLearningProgress(localProgress = {}, remoteProgress = {}) {
  const localCompleted = Array.isArray(localProgress?.completedLessons)
    ? localProgress.completedLessons
    : [];
  const remoteCompleted = Array.isArray(remoteProgress?.completedLessons)
    ? remoteProgress.completedLessons
    : [];
  const mergedCompleted = Array.from(new Set([...remoteCompleted, ...localCompleted]));

  const localSolved = Array.isArray(localProgress?.solvedProblems)
    ? localProgress.solvedProblems
    : [];
  const remoteSolved = Array.isArray(remoteProgress?.solvedProblems)
    ? remoteProgress.solvedProblems
    : [];
  const mergedSolved = Array.from(new Set([...remoteSolved, ...localSolved]));

  const localTopics = localProgress?.topicProgress || {};
  const remoteTopics = remoteProgress?.topicProgress || {};
  const allTopicIds = new Set([...Object.keys(remoteTopics), ...Object.keys(localTopics)]);
  const mergedTopicProgress = {};
  for (const topicId of allTopicIds) {
    mergedTopicProgress[topicId] = mergeTopicProgressEntry(
      localTopics[topicId] || {},
      remoteTopics[topicId] || {}
    );
    if (mergedTopicProgress[topicId].completed && !mergedCompleted.includes(topicId)) {
      mergedCompleted.push(topicId);
    }
  }

  const localHist = Array.isArray(localProgress?.assessmentHistory)
    ? localProgress.assessmentHistory
    : [];
  const remoteHist = Array.isArray(remoteProgress?.assessmentHistory)
    ? remoteProgress.assessmentHistory
    : [];
  const histByKey = new Map();
  for (const item of [...remoteHist, ...localHist]) {
    if (!item || typeof item !== 'object') continue;
    const dedupeKey =
      typeof item.id === 'string' && item.id.trim()
        ? `id:${item.id}`
        : `sig:${item.type || ''}:${item.topicId || ''}:${item.examId || ''}:${item.attemptNumber || ''}:${item.timestamp || ''}`;
    if (!histByKey.has(dedupeKey)) {
      histByKey.set(dedupeKey, item);
    }
  }
  const mergedAssessmentHistory = Array.from(histByKey.values()).sort(
    (a, b) => new Date(a.timestamp || 0).getTime() - new Date(b.timestamp || 0).getTime()
  );

  const localDrafts = localProgress?.lessonDrafts || {};
  const remoteDrafts = remoteProgress?.lessonDrafts || {};
  const mergedDrafts = { ...remoteDrafts };
  for (const [k, v] of Object.entries(localDrafts)) {
    if (typeof v === 'string' && v.trim().length > 0) {
      mergedDrafts[k] = v;
    } else if (!(k in mergedDrafts)) {
      mergedDrafts[k] = v;
    }
  }

  const localMissions = localProgress?.missionProgress || {};
  const remoteMissions = remoteProgress?.missionProgress || {};
  const mergedMissions = { ...remoteMissions, ...localMissions };

  return {
    ...localProgress,
    completedLessons: mergedCompleted,
    solvedProblems: mergedSolved,
    topicProgress: mergedTopicProgress,
    assessmentHistory: mergedAssessmentHistory,
    lessonDrafts: mergedDrafts,
    missionProgress: mergedMissions,
    lastActiveTopicId: localProgress?.lastActiveTopicId || remoteProgress?.lastActiveTopicId || null,
    updatedAt: new Date().toISOString(),
  };
}

export function mergeCollectionByPermanentId(
  localItems = [],
  remoteItems = [],
  fallbackKeyFn = null
) {
  const byId = new Map();
  const seenFallbackKeys = new Map();

  const insert = (item, preferIfTie) => {
    if (!item || typeof item !== 'object' || typeof item.id !== 'string' || !item.id.trim()) {
      return;
    }
    const fbKey = fallbackKeyFn ? fallbackKeyFn(item) : null;
    const existingIdForFallback = fbKey ? seenFallbackKeys.get(fbKey) : null;
    const targetId = existingIdForFallback && !byId.has(item.id) ? existingIdForFallback : item.id;
    const existing = byId.get(targetId);

    if (!existing) {
      byId.set(item.id, item);
      if (fbKey) seenFallbackKeys.set(fbKey, item.id);
      return;
    }

    const existingTs = new Date(existing.updatedAt || existing.createdAt || 0).getTime();
    const incomingTs = new Date(item.updatedAt || item.createdAt || 0).getTime();
    if (incomingTs > existingTs || (incomingTs === existingTs && preferIfTie)) {
      byId.set(existing.id, { ...item, id: existing.id });
    }
  };

  for (const item of remoteItems || []) insert(item, false);
  for (const item of localItems || []) insert(item, true);

  return Array.from(byId.values()).sort(
    (a, b) =>
      new Date(b.updatedAt || b.createdAt || 0).getTime() -
      new Date(a.updatedAt || a.createdAt || 0).getTime()
  );
}

export function mergeGamificationState(localGam = {}, remoteGam = {}) {
  const localTxs = Array.isArray(localGam?.xpTransactions) ? localGam.xpTransactions : [];
  const remoteTxs = Array.isArray(remoteGam?.xpTransactions) ? remoteGam.xpTransactions : [];
  const mergedTransactions = mergeXpTransactions(localTxs, remoteTxs);
  const summary = summarizeXpTransactions(mergedTransactions);

  const achById = new Map();
  for (const a of [...(remoteGam?.achievements || []), ...(localGam?.achievements || [])]) {
    if (!a || typeof a.id !== 'string' || !a.id.trim()) continue;
    const prev = achById.get(a.id);
    if (!prev) {
      achById.set(a.id, a);
    } else {
      achById.set(a.id, {
        ...prev,
        earnedAt: pickEarlierIso(prev.earnedAt, a.earnedAt),
      });
    }
  }

  const badgeSet = new Set([
    ...(Array.isArray(remoteGam?.badges) ? remoteGam.badges : []),
    ...(Array.isArray(localGam?.badges) ? localGam.badges : []),
  ]);

  const claimedSet = new Set([
    ...(Array.isArray(remoteGam?.claimedRewardKeys) ? remoteGam.claimedRewardKeys : []),
    ...(Array.isArray(localGam?.claimedRewardKeys) ? localGam.claimedRewardKeys : []),
  ]);

  for (const tx of mergedTransactions) {
    claimedSet.add(tx.id);
  }

  const dailyStreak = Math.max(Number(localGam?.dailyStreak) || 0, Number(remoteGam?.dailyStreak) || 0);
  const bestDailyStreak = Math.max(
    Number(localGam?.bestDailyStreak) || 0,
    Number(remoteGam?.bestDailyStreak) || 0,
    dailyStreak
  );
  const problemStreak = Math.max(Number(localGam?.problemStreak) || 0, Number(remoteGam?.problemStreak) || 0);
  const bestProblemStreak = Math.max(
    Number(localGam?.bestProblemStreak) || 0,
    Number(remoteGam?.bestProblemStreak) || 0,
    problemStreak
  );

  return {
    ...(remoteGam || {}),
    ...(localGam || {}),
    xpTransactions: mergedTransactions,
    xp: summary.totalXp,
    topicXp: summary.topicXp,
    problemXp: summary.problemXp,
    level: calculateLevelFromXp(summary.totalXp),
    stars: Math.max(Number(localGam?.stars) || 0, Number(remoteGam?.stars) || 0),
    achievements: Array.from(achById.values()),
    badges: Array.from(badgeSet),
    claimedRewardKeys: Array.from(claimedSet),
    dailyStreak,
    bestDailyStreak,
    problemStreak,
    bestProblemStreak,
    lastActivityDate: pickLaterIso(localGam?.lastActivityDate, remoteGam?.lastActivityDate),
    updatedAt: new Date().toISOString(),
  };
}

export async function verifyRemoteBackupIntegrity(remoteBackup) {
  const errors = [];

  if (!remoteBackup || !remoteBackup.exists || !remoteBackup.progress) {
    return {
      valid: false,
      shaChecked: 0,
      shaPassed: 0,
      shaMismatches: [],
      manifestConsistent: false,
      completenessOk: false,
      errors: ['No valid JS Quest progress data found in this repository.'],
    };
  }

  const prog = remoteBackup.progress;
  if (!Array.isArray(prog.completedLessons) || !Array.isArray(prog.solvedProblems)) {
    errors.push('Learning-Path/progress.json is missing required topic or problem arrays.');
  }
  if (prog.topicProgress !== undefined && (typeof prog.topicProgress !== 'object' || prog.topicProgress === null)) {
    errors.push('Learning-Path/progress.json has invalid topicProgress structure.');
  }
  if (prog.assessmentHistory !== undefined && !Array.isArray(prog.assessmentHistory)) {
    errors.push('Learning-Path/assessment-history.json is not a valid array.');
  }

  const notes = Array.isArray(remoteBackup.notes) ? remoteBackup.notes : [];
  const snippets = Array.isArray(remoteBackup.snippets) ? remoteBackup.snippets : [];
  const bookmarks = Array.isArray(remoteBackup.bookmarks) ? remoteBackup.bookmarks : [];
  const attempts = Array.isArray(remoteBackup.attempts) ? remoteBackup.attempts : [];

  if (!notes.every(validateNote)) {
    errors.push('One or more remote notes failed schema validation.');
  }
  if (!snippets.every(validateSnippet)) {
    errors.push('One or more remote practice modules failed schema validation.');
  }
  if (!bookmarks.every(validateBookmark)) {
    errors.push('One or more remote bookmarks failed schema validation.');
  }
  if (!attempts.every(validateAttempt)) {
    errors.push('One or more remote problem attempts failed schema validation.');
  }

  if (prog.preferences && !validateSettings(prog.preferences)) {
    errors.push('Remote preferences payload failed validation.');
  }

  const remoteXpTransactions = remoteBackup.gamification?.xpTransactions;
  if (
    remoteXpTransactions !== undefined &&
    (!Array.isArray(remoteXpTransactions) || !remoteXpTransactions.every(validateXpTransaction))
  ) {
    errors.push('Remote XP transaction history failed schema validation.');
  }

  // SHA-1 integrity check against sync-manifest.json fileHashes when present
  let shaChecked = 0;
  let shaPassed = 0;
  const shaMismatches = [];
  const fileHashes = remoteBackup.syncManifest?.fileHashes;
  const rawFiles = remoteBackup.rawFiles || {};

  if (fileHashes && typeof fileHashes === 'object') {
    for (const [path, rawText] of Object.entries(rawFiles)) {
      const expectedSha = fileHashes[path];
      if (!expectedSha || typeof rawText !== 'string') continue;
      shaChecked += 1;
      const computedSha = await computeGitBlobSha(rawText);
      if (!computedSha || computedSha === expectedSha) {
        shaPassed += 1;
      } else {
        shaMismatches.push(path);
      }
    }
    if (shaMismatches.length > 0) {
      errors.push(`File integrity check failed for: ${shaMismatches.join(', ')}`);
    }
  }

  // Manifest consistency check
  let manifestConsistent = true;
  const manifest = remoteBackup.manifest || null;
  if (manifest) {
    if (manifest.app !== 'JS Quest') {
      manifestConsistent = false;
      errors.push('manifest.json does not belong to JS Quest.');
    }
    if (manifest.topics && typeof manifest.topics === 'object') {
      const manifestCompletedCount = Object.values(manifest.topics).filter((t) => Boolean(t?.completed)).length;
      if (manifestCompletedCount !== prog.completedLessons.length) {
        manifestConsistent = false;
        errors.push(
          `Manifest topic count (${manifestCompletedCount}) differs from progress.json (${prog.completedLessons.length}).`
        );
      }
    }
    if (typeof manifest.counts?.notes === 'number' && manifest.counts.notes !== notes.length) {
      manifestConsistent = false;
      errors.push(`Manifest notes count (${manifest.counts.notes}) differs from restored notes (${notes.length}).`);
    }
    if (
      typeof manifest.counts?.practices === 'number' &&
      manifest.counts.practices !== snippets.length
    ) {
      manifestConsistent = false;
      errors.push(
        `Manifest practice count (${manifest.counts.practices}) differs from restored practices (${snippets.length}).`
      );
    }
  }

  const completenessOk = errors.length === 0;

  return {
    valid: completenessOk,
    shaChecked,
    shaPassed,
    shaMismatches,
    manifestConsistent,
    completenessOk,
    errors,
  };
}
