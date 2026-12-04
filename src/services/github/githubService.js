import { APP_VERSION_DATE, APP_VERSION_DISPLAY } from '../../config/version.js';
import { LEAF_TOPICS } from '../../data/curriculum/curriculumTree.js';
import { getProblemFolderName, PROBLEMS } from '../../data/problems/problemsData.js';

const GITHUB_API = 'https://api.github.com';
export const DEFAULT_JS_QUEST_REPO_NAME = 'JS-Quest';

export const ALLOWED_TOP_LEVEL_DIRS = ['Learning-Path', 'Problem-Solving', 'Practice'];
export const ALLOWED_TOP_LEVEL_FILES = ['README.md', 'manifest.json', 'sync-manifest.json'];

export class GitHubServiceError extends Error {
  constructor(message, { code = 'UNKNOWN', status = 0, resetAt = null } = {}) {
    super(message);
    this.name = 'GitHubServiceError';
    this.code = code;
    this.status = status;
    this.resetAt = resetAt;
  }
}

function utf8ToBase64(text) {
  const bytes = new TextEncoder().encode(String(text || ''));
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToUtf8(base64Str) {
  const clean = String(base64Str || '').replace(/\s+/g, '');
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export async function computeGitBlobSha(text) {
  const subtle = typeof globalThis !== 'undefined' ? globalThis.crypto?.subtle : undefined;
  if (!subtle) return null;
  const contentBytes = new TextEncoder().encode(String(text || ''));
  const headerBytes = new TextEncoder().encode(`blob ${contentBytes.length}\0`);
  const combined = new Uint8Array(headerBytes.length + contentBytes.length);
  combined.set(headerBytes, 0);
  combined.set(contentBytes, headerBytes.length);
  const hashBuffer = await subtle.digest('SHA-1', combined);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function githubRequest(token, path, options = {}) {
  if (!token || !String(token).trim()) {
    throw new GitHubServiceError('GitHub token is missing.', {
      code: 'AUTH_EXPIRED',
      status: 401,
    });
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new GitHubServiceError(
      'You are offline. Your account and learning progress remain saved on this device.',
      { code: 'OFFLINE' }
    );
  }

  let response;
  try {
    response = await fetch(`${GITHUB_API}${path}`, {
      ...options,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token.trim()}`,
        'X-GitHub-Api-Version': '2022-11-28',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new GitHubServiceError(
      'Network error while contacting GitHub. Your local data remains saved on this device.',
      { code: 'OFFLINE' }
    );
  }

  if (response.status === 401) {
    throw new GitHubServiceError(
      'Your GitHub token has expired or been revoked. Please reconnect with a valid token.',
      { code: 'AUTH_EXPIRED', status: 401 }
    );
  }

  if (response.status === 404) {
    throw new GitHubServiceError('GitHub resource not found.', {
      code: 'NOT_FOUND',
      status: 404,
    });
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const remaining = response.headers.get('x-ratelimit-remaining');
    const resetHeader = response.headers.get('x-ratelimit-reset');
    const resetAt = resetHeader ? new Date(Number(resetHeader) * 1000).toISOString() : null;
    const rawMsg = String(data?.message || '');

    if (
      response.status === 429 ||
      (response.status === 403 && (remaining === '0' || /rate limit/i.test(rawMsg)))
    ) {
      throw new GitHubServiceError(
        resetAt
          ? `GitHub API rate limit reached. Try again after ${new Date(resetAt).toLocaleTimeString()}.`
          : 'GitHub API rate limit reached. Please try again later.',
        { code: 'RATE_LIMITED', status: response.status, resetAt }
      );
    }

    if (response.status === 403) {
      throw new GitHubServiceError(
        rawMsg || 'Insufficient GitHub repository permissions (repo scope required).',
        { code: 'PERMISSION_DENIED', status: 403 }
      );
    }

    if (response.status === 422) {
      throw new GitHubServiceError(rawMsg || 'GitHub rejected the repository request.', {
        code: 'REPO_CREATION_FAILED',
        status: 422,
      });
    }

    throw new GitHubServiceError(rawMsg || `GitHub API error (${response.status})`, {
      code: 'GITHUB_API_ERROR',
      status: response.status,
    });
  }

  return data;
}

function normalizeRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    owner: repo.owner?.login || String(repo.full_name || '').split('/')[0] || '',
    isPrivate: Boolean(repo.private),
    htmlUrl: repo.html_url,
    defaultBranch: repo.default_branch || 'main',
    updatedAt: repo.updated_at,
  };
}

export async function verifyGitHubToken(token) {
  const user = await githubRequest(token, '/user');
  return {
    login: user.login,
    name: user.name || user.login,
    profileUrl: user.html_url,
    avatarUrl: user.avatar_url || '',
  };
}

export async function getGitHubRepo(token, owner, repoName = DEFAULT_JS_QUEST_REPO_NAME) {
  const repo = await githubRequest(
    token,
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`
  );
  return normalizeRepo(repo);
}

export async function listUserRepos(token) {
  const repos = await githubRequest(
    token,
    '/user/repos?per_page=100&sort=updated&affiliation=owner'
  );
  return (Array.isArray(repos) ? repos : []).map(normalizeRepo);
}

export async function createGitHubRepo(token, { name, isPrivate = false, description }) {
  const cleanName = String(name || '')
    .trim()
    .replace(/[^a-zA-Z0-9._-]/g, '-');
  if (!cleanName) {
    throw new GitHubServiceError('Repository name is required.', {
      code: 'REPO_CREATION_FAILED',
    });
  }
  const enforcePublic =
    cleanName.toLowerCase() === DEFAULT_JS_QUEST_REPO_NAME.toLowerCase() ? false : Boolean(isPrivate);
  const repo = await githubRequest(token, '/user/repos', {
    method: 'POST',
    body: JSON.stringify({
      name: cleanName,
      private: enforcePublic,
      auto_init: true,
      description:
        description || 'JS Quest — JavaScript: Programming with Problem Solving backup & portfolio',
    }),
  });
  return normalizeRepo(repo);
}

export async function ensureDefaultJsQuestRepo(token, ownerLogin) {
  const cleanOwner = String(ownerLogin || '').trim();
  if (!cleanOwner) {
    throw new GitHubServiceError('Authenticated GitHub username is required.', {
      code: 'REPO_CREATION_FAILED',
    });
  }

  try {
    const existing = await getGitHubRepo(token, cleanOwner, DEFAULT_JS_QUEST_REPO_NAME);
    return { ...existing, createdNow: false };
  } catch (err) {
    if (err.code !== 'NOT_FOUND') {
      throw err;
    }
  }

  try {
    const created = await createGitHubRepo(token, {
      name: DEFAULT_JS_QUEST_REPO_NAME,
      isPrivate: false,
      description: 'JS Quest learning progress, solved problem challenges, practices, and notes backup',
    });
    return { ...created, createdNow: true };
  } catch (err) {
    if (err.code === 'REPO_CREATION_FAILED') {
      try {
        const fallback = await getGitHubRepo(token, cleanOwner, DEFAULT_JS_QUEST_REPO_NAME);
        return { ...fallback, createdNow: false };
      } catch {
        throw err;
      }
    }
    throw err;
  }
}

/**
 * Formats a Practice folder name strictly in `Practice-Title` style without serial numbers.
 */
export function formatPracticeFolderName(title, usedFolderNames = null, fallbackTag = '') {
  const stripped = String(title || '')
    .replace(/^\s*(?:#?\d+\s*[-.):]?\s*)+/, '')
    .replace(/[^a-zA-Z0-9\s-]/g, ' ')
    .trim();

  const words = stripped
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1));

  let base = words.join('-').slice(0, 56).replace(/-+$/, '') || 'Custom-Practice';
  if (/^\d+$/.test(base)) {
    base = 'Custom-Practice';
  }

  if (!usedFolderNames) return base;
  if (!usedFolderNames.has(base)) {
    usedFolderNames.add(base);
    return base;
  }

  const suffixClean = String(fallbackTag || 'Alt')
    .replace(/[^a-zA-Z]/g, '')
    .slice(0, 6) || 'Alt';
  let candidate = `${base}-${suffixClean}`;
  while (usedFolderNames.has(candidate)) {
    candidate = `${candidate}-Copy`;
  }
  usedFolderNames.add(candidate);
  return candidate;
}

function formatLocalDateHeading(iso) {
  const dt = new Date(iso || Date.now());
  if (Number.isNaN(dt.getTime())) return 'Undated';
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildLearningPathFiles({
  progress,
  gamification,
  certificate,
  settings,
  learnerDisplay,
  syncTimeIso,
}) {
  const completedLessons = Array.isArray(progress?.completedLessons) ? progress.completedLessons : [];
  const completedSet = new Set(completedLessons);
  const solvedProblems = Array.isArray(progress?.solvedProblems) ? progress.solvedProblems : [];
  const topicProgress = progress?.topicProgress || {};
  const assessmentHistory = Array.isArray(progress?.assessmentHistory) ? progress.assessmentHistory : [];
  const totalTopics = LEAF_TOPICS.length || 68;
  const completionPercent = Math.round((completedLessons.length / totalTopics) * 100);

  const topicsSnapshot = LEAF_TOPICS.map((topic, idx) => {
    const tp = topicProgress[topic.id] || {};
    const isCompleted = completedSet.has(topic.id) || Boolean(tp.completed);
    return {
      order: idx + 1,
      topicId: topic.id,
      title: topic.title?.en || topic.id,
      completed: isCompleted,
      completedAt: tp.completedAt || null,
      quizAttempts: Number(tp.quizAttempts) || 0,
      quizPassCount: Number(tp.quizPassCount) || 0,
      lastQuizScore: Number(tp.lastQuizScore) || 0,
      quizTotal: Number(tp.quizTotal) || 6,
      bestQuizScore: Number(tp.bestQuizScore) || 0,
      quizPassed: Boolean(tp.quizPassed),
      examAttempts: Number(tp.examAttempts) || 0,
      examPassCount: Number(tp.examPassCount) || 0,
      passedExamIds: Array.isArray(tp.passedExamIds) ? tp.passedExamIds : [],
      examResults: tp.examResults || {},
      updatedAt: tp.updatedAt || null,
    };
  });

  const completedTopics = topicsSnapshot.filter((t) => t.completed);
  const remainingTopics = topicsSnapshot.filter((t) => !t.completed);
  const totalQuizzesTaken = topicsSnapshot.reduce((acc, t) => acc + t.quizAttempts, 0);
  const totalExamsTaken = topicsSnapshot.reduce((acc, t) => acc + t.examAttempts, 0);

  const progressJson = {
    app: 'JS Quest',
    appVersion: APP_VERSION_DISPLAY,
    schemaVersion: 3,
    exportedAt: syncTimeIso,
    summary: {
      totalTopics,
      completedCount: completedTopics.length,
      remainingCount: remainingTopics.length,
      completionPercent,
      totalQuizzesTaken,
      totalExamsTaken,
      solvedProblemsCount: solvedProblems.length,
    },
    completedLessons,
    remainingTopicIds: remainingTopics.map((t) => t.topicId),
    solvedProblems,
    topicProgress,
    topics: topicsSnapshot,
    missionProgress: progress?.missionProgress || {},
    lessonDrafts: progress?.lessonDrafts || {},
    lastActiveTopicId: progress?.lastActiveTopicId || null,
    gamification: {
      xp: gamification?.xp ?? 0,
      topicXp: gamification?.topicXp ?? 0,
      problemXp: gamification?.problemXp ?? 0,
      level: gamification?.level ?? 0,
      stars: gamification?.stars ?? 0,
      dailyStreak: gamification?.dailyStreak ?? 0,
      bestDailyStreak: gamification?.bestDailyStreak ?? 0,
      problemStreak: gamification?.problemStreak ?? 0,
      bestProblemStreak: gamification?.bestProblemStreak ?? 0,
      lastActivityDate: gamification?.lastActivityDate || null,
      achievements: gamification?.achievements || [],
      claimedRewardKeys: gamification?.claimedRewardKeys || [],
      xpTransactions: Array.isArray(gamification?.xpTransactions) ? gamification.xpTransactions : [],
    },
    certificate: {
      eligible: Boolean(certificate?.eligible),
      issued: Boolean(certificate?.issued),
      issueDate: certificate?.issueDate || null,
      finalAssessment: certificate?.finalAssessment || null,
    },
    learnerDisplayName: learnerDisplay || 'JS Quest Learner',
    preferences: settings
      ? {
          language: settings.language === 'bn' ? 'bn' : 'en',
          theme: settings.theme === 'light' ? 'light' : 'dark',
          editorFontSize: Number(settings.editorFontSize) || 14,
          autoSave: settings.autoSave !== false,
          soundEnabled: settings.soundEnabled !== false,
        }
      : null,
  };

  const mdRows = topicsSnapshot.map((tp) => {
    const statusLabel = tp.completed ? 'Completed' : tp.quizAttempts > 0 || tp.examAttempts > 0 ? 'In Progress' : 'Remaining';
    const quizCol = `${tp.bestQuizScore}/${tp.quizTotal} (${tp.quizAttempts} try, ${tp.quizPassCount} pass)`;
    const examCol = `${Math.min(tp.passedExamIds.length, 1)}/1 cleared (${tp.examAttempts} try)`;
    const dateCol = tp.completedAt ? tp.completedAt.slice(0, 10) : tp.updatedAt ? tp.updatedAt.slice(0, 10) : '-';
    return `| ${String(tp.order).padStart(2, '0')} | ${tp.title} | ${statusLabel} | ${quizCol} | ${examCol} | ${dateCol} |`;
  });

  const learningMd = [
    `# JS Quest — Learning Path Progress`,
    ``,
    `- **Completed Topics**: ${completedTopics.length} / ${totalTopics} (${completionPercent}%)`,
    `- **Remaining Topics**: ${remainingTopics.length}`,
    `- **Quizzes Attempted**: ${totalQuizzesTaken}`,
    `- **Coding Exams Attempted**: ${totalExamsTaken}`,
    `- **Last Updated**: ${syncTimeIso}`,
    ``,
    `| # | Topic | Status | Quiz Best (Attempts/Passes) | Coding Exams | Date |`,
    `|---|-------|--------|-----------------------------|--------------|------|`,
    ...mdRows,
    ``,
  ].join('\n');

  const historyJson = {
    app: 'JS Quest',
    appendOnly: true,
    totalEntries: assessmentHistory.length,
    updatedAt: syncTimeIso,
    history: assessmentHistory,
  };

  return {
    'Learning-Path/README.md': learningMd,
    'Learning-Path/progress.json': JSON.stringify(progressJson, null, 2),
    'Learning-Path/assessment-history.json': JSON.stringify(historyJson, null, 2),
  };
}

function buildProblemFiles({ problem, folderName, isSolved, problemAttempts, draftCode }) {
  const files = {};
  const basePath = `Problem-Solving/${folderName}`;
  const hintsEn = Array.isArray(problem.hints?.en) ? problem.hints.en : [];
  const constraintsEn = Array.isArray(problem.constraints?.en) ? problem.constraints.en : [];

  const sortedAttempts = [...problemAttempts].sort(
    (a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
  );
  const hasAttempts = sortedAttempts.length > 0;
  const passingAttempt = [...sortedAttempts].reverse().find((a) => a.passed);

  const readmeLines = [
    `# ${problem.permanentId}: ${problem.title?.en || problem.id}`,
    ``,
    `- **Permanent ID**: \`${problem.permanentId}\``,
    `- **Difficulty Tier**: ${problem.difficulty}`,
    `- **Category**: ${problem.category}`,
    `- **XP Reward**: ${problem.xpReward}`,
    `- **Status**: ${isSolved ? 'Solved' : hasAttempts ? 'Attempted' : 'Unsolved'}`,
    ``,
    `## Problem Description`,
    `${problem.description?.en || ''}`,
    ``,
  ];

  if (Array.isArray(problem.examples) && problem.examples.length > 0) {
    readmeLines.push(`## Examples`, ``);
    for (const ex of problem.examples) {
      readmeLines.push(`- Input: \`${ex.inputDisplay}\` -> Expected: \`${ex.outputDisplay}\``);
    }
    readmeLines.push(``);
  }

  if (constraintsEn.length > 0) {
    readmeLines.push(`## Constraints`, ``);
    for (const c of constraintsEn) {
      readmeLines.push(`- ${c}`);
    }
    readmeLines.push(``);
  }

  if (hasAttempts) {
    const passCount = sortedAttempts.filter((a) => a.passed).length;
    readmeLines.push(
      `## Attempt Summary`,
      ``,
      `- **Total Attempts**: ${sortedAttempts.length}`,
      `- **Passing Runs**: ${passCount}`,
      `- **Latest Status**: ${sortedAttempts[sortedAttempts.length - 1].passed ? 'Passed' : 'Failed'}`,
      ``
    );
  }

  files[`${basePath}/README.md`] = readmeLines.join('\n');
  files[`${basePath}/problem.js`] = [
    `// ${problem.permanentId}: ${problem.title?.en || problem.id} (${problem.difficulty})`,
    `// Function: ${problem.functionName}`,
    ``,
    String(problem.starterCode || '').trimEnd(),
    ``,
  ].join('\n');

  files[`${basePath}/test-cases.json`] = JSON.stringify(
    {
      permanentId: problem.permanentId,
      problemKey: problem.id,
      functionName: problem.functionName,
      visibleTests: (problem.visibleTests || []).map((t) => ({
        id: t.id,
        args: t.args,
        expected: t.expected,
      })),
      hiddenTests: (problem.hiddenTests || []).map((t) => ({
        id: t.id,
        args: t.args,
        expected: t.expected,
      })),
    },
    null,
    2
  );

  if (hintsEn.length > 0) {
    files[`${basePath}/hints.md`] = [
      `# Hints — ${problem.permanentId}: ${problem.title?.en || problem.id}`,
      ``,
      ...hintsEn.map((h, idx) => `${idx + 1}. ${h}`),
      ``,
    ].join('\n');
  }

  // Only include solution.js, explanation.md, and attempts/ when attempted or solved
  if (hasAttempts || isSolved) {
    const attemptHistoryRecords = sortedAttempts.map((att, idx) => ({
      attemptNumber: idx + 1,
      id: att.id,
      problemId: problem.id,
      permanentId: problem.permanentId,
      passed: Boolean(att.passed),
      passedCount: Number(att.passedCount) || 0,
      totalCount: Number(att.totalCount) || 0,
      durationMs: Number(att.durationMs) || 0,
      errorMessage: att.errorMessage || null,
      timestamp: att.createdAt || att.updatedAt || null,
    }));

    if (attemptHistoryRecords.length > 0) {
      files[`${basePath}/attempts/history.json`] = JSON.stringify(
        {
          permanentId: problem.permanentId,
          totalAttempts: attemptHistoryRecords.length,
          attempts: attemptHistoryRecords,
        },
        null,
        2
      );

      sortedAttempts.forEach((att, idx) => {
        const num = String(idx + 1).padStart(3, '0');
        files[`${basePath}/attempts/attempt-${num}.js`] = [
          `// ${problem.permanentId} — Attempt #${idx + 1}`,
          `// Status: ${att.passed ? 'PASSED' : 'FAILED'} (${att.passedCount}/${att.totalCount}) · ${att.durationMs || 0}ms`,
          `// Timestamp: ${att.createdAt || ''}`,
          ``,
          String(att.code || '').trimEnd(),
          ``,
        ].join('\n');
      });
    }

    const userSolutionCode = passingAttempt?.code || (isSolved ? draftCode : '') || '';
    if (userSolutionCode) {
      files[`${basePath}/solution.js`] = [
        `// ${problem.permanentId}: ${problem.title?.en || problem.id}`,
        `// Difficulty: ${problem.difficulty} · Solved via JS Quest`,
        ``,
        userSolutionCode.trimEnd(),
        ``,
      ].join('\n');
    }

    if (isSolved && problem.solution) {
      files[`${basePath}/explanation.md`] = [
        `# Solution Explanation — ${problem.permanentId}: ${problem.title?.en || problem.id}`,
        ``,
        problem.solution.explanation?.en || '',
        ``,
        `- **Time Complexity**: \`${problem.solution.timeComplexity || 'O(n)'}\``,
        `- **Space Complexity**: \`${problem.solution.spaceComplexity || 'O(1)'}\``,
        ``,
      ].join('\n');
    }
  }

  return { files, hasAttempts, isSolved };
}

function buildPracticeFiles({ notes, snippets, syncTimeIso }) {
  const files = {};
  const practiceIndexEntries = [];
  const usedFolderNames = new Set();

  const sortedPractices = Array.isArray(snippets)
    ? [...snippets].sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt || 0).getTime() -
          new Date(a.updatedAt || a.createdAt || 0).getTime()
      )
    : [];

  for (const practice of sortedPractices) {
    const folderName = formatPracticeFolderName(
      practice.title,
      usedFolderNames,
      practice.id.slice(-4)
    );
    const createdIso = practice.createdAt || syncTimeIso;
    const updatedIso = practice.updatedAt || createdIso;
    const folderPath = `Practice/${folderName}`;

    files[`${folderPath}/practice.js`] = [
      `// Practice: ${practice.title}`,
      practice.description ? `// Description: ${practice.description}` : null,
      `// Permanent ID: ${practice.id}`,
      `// Updated: ${updatedIso}`,
      ``,
      String(practice.code || '').trimEnd(),
      ``,
    ]
      .filter((line) => line !== null)
      .join('\n');

    files[`${folderPath}/README.md`] = [
      `# ${practice.title}`,
      ``,
      `- **Practice ID**: \`${practice.id}\``,
      `- **Folder**: \`${folderPath}/\``,
      practice.description ? `- **Goal / Notes**: ${practice.description}` : null,
      `- **Created**: ${createdIso}`,
      `- **Last Updated**: ${updatedIso}`,
      ``,
      `## Code File`,
      `- [practice.js](./practice.js)`,
      ``,
    ]
      .filter((line) => line !== null)
      .join('\n');

    practiceIndexEntries.push({
      id: practice.id,
      title: practice.title,
      description: practice.description || '',
      folderName,
      folderPath,
      code: practice.code || '',
      createdAt: createdIso,
      updatedAt: updatedIso,
    });
  }

  // Single Practice/Notes.md file — NO Notes/ folder anywhere
  const sortedNotes = Array.isArray(notes)
    ? [...notes].sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt || 0).getTime() -
          new Date(a.updatedAt || a.createdAt || 0).getTime()
      )
    : [];

  const mdLines = [
    `# JS Quest — Practice & Study Notes`,
    ``,
    `> Supports Concepts, Syntax, Logic, Explanations, Examples, Personal Observations, and Learning Notes.`,
    `> Last Updated: ${syncTimeIso} · Total Notes: ${sortedNotes.length}`,
    ``,
  ];

  if (sortedNotes.length === 0) {
    mdLines.push(`_No study notes recorded yet._`, ``);
  } else {
    const groupedByDate = new Map();
    for (const note of sortedNotes) {
      const dateKey = formatLocalDateHeading(note.updatedAt || note.createdAt);
      if (!groupedByDate.has(dateKey)) groupedByDate.set(dateKey, []);
      groupedByDate.get(dateKey).push(note);
    }

    for (const [dateKey, dayNotes] of groupedByDate.entries()) {
      mdLines.push(`## ${dateKey}`, ``);
      for (const n of dayNotes) {
        const dt = new Date(n.updatedAt || n.createdAt || Date.now());
        const fullDateTimeStr = Number.isNaN(dt.getTime()) ? '' : dt.toISOString();
        const category = n.category || 'Learning';
        mdLines.push(`### ${n.title || 'Untitled Note'}`);
        mdLines.push(`- **ID:** \`${n.id}\``);
        mdLines.push(`- **Category:** ${category}`);
        mdLines.push(`- **Date & Time:** ${fullDateTimeStr}`);
        if (n.linkedTopicId) {
          mdLines.push(`- **Topic:** \`${n.linkedTopicId}\``);
        }
        if (n.linkedProblemId) {
          mdLines.push(`- **Problem:** \`${n.linkedProblemId}\``);
        }
        mdLines.push(``, String(n.content || '').trim(), ``, `---`, ``);
      }
    }
  }

  files['Practice/Notes.md'] = mdLines.join('\n');

  return { files, practiceIndexEntries, sortedNotes };
}

export function buildSyncFiles({
  profile,
  settings = null,
  progress,
  gamification,
  certificate,
  attempts,
  notes,
  snippets,
  bookmarks,
  syncMeta = null,
  deviceId = null,
}) {
  const syncTimeIso = new Date().toISOString();
  const completedLessons = Array.isArray(progress?.completedLessons) ? progress.completedLessons : [];
  const solvedProblems = Array.isArray(progress?.solvedProblems) ? progress.solvedProblems : [];
  const totalTopics = LEAF_TOPICS.length || 68;
  const curriculumPercent = Math.round((completedLessons.length / totalTopics) * 100);
  const learnerDisplay = profile?.fullName?.trim() || 'JS Quest Learner';

  const files = {};

  // 1. Learning-Path/
  Object.assign(
    files,
    buildLearningPathFiles({
      progress,
      gamification,
      certificate,
      settings,
      learnerDisplay,
      syncTimeIso,
    })
  );

  // 2. Problem-Solving/ (only solved problems are added to GitHub)
  const attemptsByProblem = new Map();
  for (const att of attempts || []) {
    if (!att?.problemId) continue;
    if (!attemptsByProblem.has(att.problemId)) {
      attemptsByProblem.set(att.problemId, []);
    }
    attemptsByProblem.get(att.problemId).push(att);
  }
  const solvedSet = new Set(solvedProblems);
  for (const att of attempts || []) {
    if (att?.passed && att.problemId) solvedSet.add(att.problemId);
  }

  const levelCounts = { Easy: 0, Medium: 0, Hard: 0 };
  const levelSolved = { Easy: 0, Medium: 0, Hard: 0 };
  for (const p of PROBLEMS) {
    const tier = p.difficulty || 'Easy';
    levelCounts[tier] = (levelCounts[tier] || 0) + 1;
    if (solvedSet.has(p.id)) levelSolved[tier] = (levelSolved[tier] || 0) + 1;
  }

  const problemManifestIndex = {};
  const solvedListForIndex = [];
  for (const problem of PROBLEMS) {
    const isSolved = solvedSet.has(problem.id);
    if (!isSolved) {
      continue;
    }
    const folderName = getProblemFolderName(problem);
    const pAttempts = attemptsByProblem.get(problem.id) || [];
    const draftCode = progress?.lessonDrafts?.[`problem:${problem.id}`] || '';
    const { files: pFiles } = buildProblemFiles({
      problem,
      folderName,
      isSolved: true,
      problemAttempts: pAttempts,
      draftCode,
    });
    Object.assign(files, pFiles);
    solvedListForIndex.push({ problem, folderName, attemptsCount: pAttempts.length });
    problemManifestIndex[problem.permanentId] = {
      permanentId: problem.permanentId,
      problemKey: problem.id,
      title: problem.title?.en || problem.id,
      level: problem.difficulty,
      difficulty: problem.difficulty,
      category: problem.category,
      folderPath: `Problem-Solving/${folderName}`,
      solved: true,
      attemptsCount: pAttempts.length,
    };
  }

  const problemSolvingReadme = [
    `# Problem Solving`,
    ``,
    `Only problems that you have solved in JS Quest are added to this folder automatically.`,
    ``,
    `- **Solved**: ${solvedSet.size} / ${PROBLEMS.length}`,
    `- **Easy**: ${levelSolved.Easy} / ${levelCounts.Easy}`,
    `- **Medium**: ${levelSolved.Medium} / ${levelCounts.Medium}`,
    `- **Hard**: ${levelSolved.Hard} / ${levelCounts.Hard}`,
    ``,
    `## Solved Challenges`,
    ``,
    ...(solvedListForIndex.length > 0
      ? solvedListForIndex.map(
          ({ problem, folderName }) =>
            `- [${problem.permanentId} — ${problem.title?.en || problem.id}](./${folderName}/README.md) (${problem.difficulty})`
        )
      : [`_No problems solved yet. Pass all tests on any challenge in JS Quest to record it here._`]),
    ``,
  ];
  files['Problem-Solving/README.md'] = problemSolvingReadme.join('\n');

  // 3. Practice/
  const { files: practiceFiles, practiceIndexEntries, sortedNotes } = buildPracticeFiles({
    notes,
    snippets,
    syncTimeIso,
  });
  Object.assign(files, practiceFiles);

  // 4. Root README.md
  files['README.md'] = [
    `# JS Quest — JavaScript Learning & Problem Solving`,
    ``,
    `> **JavaScript: Programming with Problem Solving** · Release \`${APP_VERSION_DISPLAY}\` (${APP_VERSION_DATE})`,
    ``,
    `- **Learner**: ${learnerDisplay}`,
    `- **Level & XP**: Level ${gamification?.level ?? 0} (${gamification?.xp ?? 0} XP · Topics ${gamification?.topicXp ?? 0} XP · Problems ${gamification?.problemXp ?? 0} XP)`,
    `- **Curriculum Progress**: ${completedLessons.length} / ${totalTopics} topics (${curriculumPercent}%)`,
    `- **Problems Solved**: ${solvedSet.size} / ${PROBLEMS.length} (Easy ${levelSolved.Easy}/${levelCounts.Easy} · Medium ${levelSolved.Medium}/${levelCounts.Medium} · Hard ${levelSolved.Hard}/${levelCounts.Hard})`,
    `- **Practice Modules**: ${practiceIndexEntries.length} · **Study Notes**: ${sortedNotes.length}`,
    `- **Last Synced**: ${syncTimeIso}`,
    ``,
    `## Repository Structure`,
    `- \`Learning-Path/\` — Complete curriculum journey, quiz & coding exam scores, and append-only assessment history`,
    `- \`Problem-Solving/\` — Solved JavaScript challenges (\`P001\`–\`P999\`, added only after passing tests)`,
    `- \`Practice/\` — Named practice folders (\`practice.js\` + \`README.md\`) and \`Practice/Notes.md\``,
    `- \`manifest.json\` — Central permanent-ID index for topics, solved problems, practices, notes, and bookmarks`,
    `- \`sync-manifest.json\` — Sync state, version history, file SHA-1 hashes, diff summary, and tombstones`,
    ``,
  ].join('\n');

  // 5. Root manifest.json (strictly sanitized — zero PII, zero tokens/secrets)
  const manifestPayload = {
    app: 'JS Quest',
    appVersion: APP_VERSION_DISPLAY,
    schemaVersion: 3,
    generatedAt: syncTimeIso,
    learner: {
      displayName: learnerDisplay,
    },
    counts: {
      topics: totalTopics,
      problemsTotal: PROBLEMS.length,
      problemsSolved: solvedSet.size,
      problemsByLevel: levelCounts,
      practices: practiceIndexEntries.length,
      notes: sortedNotes.length,
      bookmarks: Array.isArray(bookmarks) ? bookmarks.length : 0,
    },
    topics: LEAF_TOPICS.reduce((acc, t, idx) => {
      acc[t.id] = {
        id: t.id,
        order: idx + 1,
        title: t.title?.en || t.id,
        completed: completedLessons.includes(t.id),
      };
      return acc;
    }, {}),
    problems: problemManifestIndex,
    practices: practiceIndexEntries.reduce((acc, p) => {
      acc[p.id] = p;
      return acc;
    }, {}),
    notes: {
      markdownPath: 'Practice/Notes.md',
      count: sortedNotes.length,
      items: sortedNotes.map((n) => ({
        id: n.id,
        title: n.title,
        category: n.category || 'Learning',
        content: n.content,
        linkedTopicId: n.linkedTopicId || null,
        linkedProblemId: n.linkedProblemId || null,
        createdAt: n.createdAt,
        updatedAt: n.updatedAt,
      })),
    },
    bookmarks: Array.isArray(bookmarks)
      ? bookmarks.map((b) => ({
          id: b.id,
          type: b.type,
          targetId: b.targetId,
          title: b.title,
          createdAt: b.createdAt,
          updatedAt: b.updatedAt,
        }))
      : [],
  };
  files['manifest.json'] = JSON.stringify(manifestPayload, null, 2);

  // 6. Placeholder sync-manifest.json (rebuilt with exact SHA-1 hashes in finalizeSyncManifest)
  files['sync-manifest.json'] = JSON.stringify(
    {
      app: 'JS Quest',
      appVersion: APP_VERSION_DISPLAY,
      schemaVersion: 3,
      deviceId: deviceId || syncMeta?.deviceId || null,
      lastSuccessfulSync: syncMeta?.lastSyncedAt || syncTimeIso,
      localVersion: Number(syncMeta?.localVersion) || 1,
      remoteVersion: Number(syncMeta?.remoteVersion) || 0,
      syncStatus: 'pending',
      pendingChanges: Array.isArray(syncMeta?.pendingChanges) ? syncMeta.pendingChanges : [],
      tombstones: Array.isArray(syncMeta?.tombstones) ? syncMeta.tombstones : [],
      diff: syncMeta?.lastDiff || { created: [], updated: [], deleted: [] },
      conflict: syncMeta?.conflictInfo || null,
      fileHashes: {},
    },
    null,
    2
  );

  return files;
}

async function fetchOptionalTextFile(token, fullRepoName, path) {
  try {
    const file = await githubRequest(token, `/repos/${fullRepoName}/contents/${path}`);
    const decoded = base64ToUtf8(file.content || '');
    return { exists: true, sha: file.sha, text: decoded };
  } catch (error) {
    if (error.code === 'NOT_FOUND' || error.status === 404) {
      return { exists: false, sha: '', text: '' };
    }
    throw error;
  }
}

async function fetchOptionalJsonFile(token, fullRepoName, path) {
  const res = await fetchOptionalTextFile(token, fullRepoName, path);
  if (!res.exists) {
    return { exists: false, sha: '', data: null, rawText: '' };
  }
  return { exists: true, sha: res.sha, data: JSON.parse(res.text), rawText: res.text };
}

function stripGeneratedHeaderComments(codeText, markerRegex) {
  const raw = String(codeText || '');
  const lines = raw.split(/\r?\n/);
  let idx = 0;
  while (idx < lines.length && idx < 6 && markerRegex.test(lines[idx])) {
    idx += 1;
  }
  if (idx > 0 && idx < lines.length && lines[idx].trim() === '') {
    idx += 1;
  }
  return idx > 0 ? lines.slice(idx).join('\n').trimEnd() : raw.trimEnd();
}

export async function inspectRemoteProgress(token, fullRepoName) {
  const canonical = await fetchOptionalJsonFile(token, fullRepoName, 'Learning-Path/progress.json');
  if (canonical.exists) return canonical;
  return fetchOptionalJsonFile(token, fullRepoName, 'progress/learning-progress.json');
}

export async function inspectRepositoryForRestore(
  token,
  ownerLogin,
  repoName = DEFAULT_JS_QUEST_REPO_NAME
) {
  const cleanOwner = String(ownerLogin || '').trim();
  const cleanRepo = String(repoName || DEFAULT_JS_QUEST_REPO_NAME).trim();
  if (!cleanOwner) {
    throw new GitHubServiceError('Authenticated GitHub username is required.', {
      code: 'REPO_NOT_FOUND',
    });
  }

  let repoMeta = null;
  try {
    repoMeta = await getGitHubRepo(token, cleanOwner, cleanRepo);
  } catch (err) {
    if (err.code === 'NOT_FOUND') {
      return {
        repoExists: false,
        hasValidData: false,
        owner: cleanOwner,
        repoName: cleanRepo,
        repo: null,
        preview: null,
      };
    }
    throw err;
  }

  const fullRepoName = repoMeta.fullName;
  const [progressRes, historyRes, manifestRes, syncManifestRes] = await Promise.all([
    inspectRemoteProgress(token, fullRepoName).catch(() => ({ exists: false, sha: '', data: null })),
    fetchOptionalJsonFile(token, fullRepoName, 'Learning-Path/assessment-history.json').catch(() => ({
      exists: false,
      data: null,
    })),
    fetchOptionalJsonFile(token, fullRepoName, 'manifest.json').catch(() => ({
      exists: false,
      data: null,
    })),
    fetchOptionalJsonFile(token, fullRepoName, 'sync-manifest.json').catch(() => ({
      exists: false,
      data: null,
    })),
  ]);

  const progData = progressRes.data || null;
  const mData = manifestRes.data || null;
  const syncData = syncManifestRes.data || null;
  const hasProgress = Boolean(
    progressRes.exists &&
      progData &&
      (Array.isArray(progData.completedLessons) || Array.isArray(progData.solvedProblems))
  );
  const hasManifest = Boolean(manifestRes.exists && mData && mData.app === 'JS Quest');
  const hasValidData = hasProgress || hasManifest;

  const completedTopicsCount = Array.isArray(progData?.completedLessons)
    ? progData.completedLessons.length
    : mData?.topics
      ? Object.values(mData.topics).filter((t) => Boolean(t?.completed)).length
      : 0;

  const solvedProblemsCount = Array.isArray(progData?.solvedProblems)
    ? progData.solvedProblems.length
    : mData?.problems
      ? Object.values(mData.problems).filter((p) => Boolean(p?.solved)).length
      : 0;

  const topicVals = Object.values(progData?.topicProgress || {});
  const quizAttemptsCount = topicVals.reduce((acc, tp) => acc + (Number(tp?.quizAttempts) || 0), 0);
  const examAttemptsCount = topicVals.reduce((acc, tp) => acc + (Number(tp?.examAttempts) || 0), 0);
  const assessmentHistoryCount = Array.isArray(historyRes.data?.history)
    ? historyRes.data.history.length
    : Array.isArray(progData?.assessmentHistory)
      ? progData.assessmentHistory.length
      : 0;

  const practicesCount = mData?.practices
    ? Object.keys(mData.practices).length
    : Number(mData?.counts?.practices) || 0;
  const notesCount = Array.isArray(mData?.notes?.items)
    ? mData.notes.items.length
    : Number(mData?.counts?.notes) || 0;
  const bookmarksCount = Array.isArray(mData?.bookmarks) ? mData.bookmarks.length : 0;
  const problemAttemptsCount = mData?.problems
    ? Object.values(mData.problems).reduce((acc, p) => acc + (Number(p?.attemptsCount) || 0), 0)
    : 0;

  return {
    repoExists: true,
    hasValidData,
    owner: repoMeta.owner,
    repoName: repoMeta.name,
    repo: repoMeta,
    remoteSha: progressRes.sha || '',
    preview: {
      fullName: repoMeta.fullName,
      htmlUrl: repoMeta.htmlUrl,
      isPrivate: repoMeta.isPrivate,
      defaultBranch: repoMeta.defaultBranch,
      appVersion: progData?.appVersion || mData?.appVersion || syncData?.appVersion || null,
      learnerDisplayName: progData?.learnerDisplayName || mData?.learner?.displayName || null,
      lastSyncedAt:
        syncData?.lastSuccessfulSync || progData?.exportedAt || mData?.generatedAt || repoMeta.updatedAt || null,
      remoteVersion: Number(syncData?.remoteVersion) || 0,
      completedTopicsCount,
      totalTopicsCount: Number(progData?.summary?.totalTopics) || LEAF_TOPICS.length || 68,
      solvedProblemsCount,
      totalProblemsCount: Number(mData?.counts?.problemsTotal) || PROBLEMS.length,
      quizAttemptsCount,
      examAttemptsCount,
      assessmentHistoryCount,
      practicesCount,
      notesCount,
      bookmarksCount,
      problemAttemptsCount,
      remoteXp: Number(progData?.gamification?.xp) || 0,
      remoteLevel: Number(progData?.gamification?.level) || 0,
      xpTransactionsCount: Array.isArray(progData?.gamification?.xpTransactions)
        ? progData.gamification.xpTransactions.length
        : 0,
      hasPreferences: Boolean(progData?.preferences),
    },
  };
}

export async function fetchFullRemoteBackup(token, fullRepoName) {
  const canonicalProg = await fetchOptionalJsonFile(
    token,
    fullRepoName,
    'Learning-Path/progress.json'
  );
  const progressRes = canonicalProg.exists
    ? canonicalProg
    : await fetchOptionalJsonFile(token, fullRepoName, 'progress/learning-progress.json');

  if (!progressRes.exists || !progressRes.data) {
    return { exists: false, progress: null };
  }

  const [historyRes, manifestRes, syncManifestRes, notesMdRes] = await Promise.all([
    fetchOptionalJsonFile(token, fullRepoName, 'Learning-Path/assessment-history.json').catch(() => ({
      exists: false,
      data: null,
      rawText: '',
    })),
    fetchOptionalJsonFile(token, fullRepoName, 'manifest.json').catch(() => ({
      exists: false,
      data: null,
      rawText: '',
    })),
    fetchOptionalJsonFile(token, fullRepoName, 'sync-manifest.json').catch(() => ({
      exists: false,
      data: null,
      rawText: '',
    })),
    fetchOptionalTextFile(token, fullRepoName, 'Practice/Notes.md').catch(() => ({
      exists: false,
      text: '',
    })),
  ]);

  const rawFiles = {};
  if (canonicalProg.exists && canonicalProg.rawText) {
    rawFiles['Learning-Path/progress.json'] = canonicalProg.rawText;
  }
  if (historyRes.exists && historyRes.rawText) {
    rawFiles['Learning-Path/assessment-history.json'] = historyRes.rawText;
  }
  if (manifestRes.exists && manifestRes.rawText) {
    rawFiles['manifest.json'] = manifestRes.rawText;
  }
  if (notesMdRes.exists && notesMdRes.text) {
    rawFiles['Practice/Notes.md'] = notesMdRes.text;
  }

  let notes = [];
  let snippets = [];
  let bookmarks = [];
  let attempts = [];

  if (manifestRes.exists && manifestRes.data) {
    const mData = manifestRes.data;
    if (Array.isArray(mData.notes?.items)) {
      notes = mData.notes.items;
    }
    if (Array.isArray(mData.bookmarks)) {
      bookmarks = mData.bookmarks;
    }
    if (mData.practices && typeof mData.practices === 'object') {
      const practiceEntries = Object.values(mData.practices);
      for (const p of practiceEntries) {
        let codeText = typeof p.code === 'string' ? p.code : '';
        if (!codeText && p.folderPath) {
          const codeRes = await fetchOptionalTextFile(
            token,
            fullRepoName,
            `${p.folderPath}/practice.js`
          ).catch(() => ({ exists: false, text: '' }));
          if (codeRes.exists) {
            codeText = stripGeneratedHeaderComments(
              codeRes.text,
              /^\/\/\s*(?:Practice:|Description:|Permanent ID:|Updated:)/
            );
          }
        }
        snippets.push({
          id: p.id,
          title: p.title,
          description: p.description || '',
          code: codeText,
          createdAt: p.createdAt,
          updatedAt: p.updatedAt,
        });
      }
    }

    // Restore attempt history + actual attempt/solution code for attempted or solved problems
    const attemptedProblems = Object.values(mData.problems || {}).filter(
      (entry) => (Number(entry?.attemptsCount) > 0 || entry?.solved) && entry?.folderPath
    );
    const batchSize = 6;
    for (let i = 0; i < attemptedProblems.length; i += batchSize) {
      const slice = attemptedProblems.slice(i, i + batchSize);
      const resList = await Promise.all(
        slice.map(async (entry) => {
          const hist = await fetchOptionalJsonFile(
            token,
            fullRepoName,
            `${entry.folderPath}/attempts/history.json`
          ).catch(() => ({ exists: false, data: null }));
          let solText = '';
          if (entry.solved) {
            const solRes = await fetchOptionalTextFile(
              token,
              fullRepoName,
              `${entry.folderPath}/solution.js`
            ).catch(() => ({ exists: false, text: '' }));
            if (solRes.exists) {
              solText = stripGeneratedHeaderComments(solRes.text, /^\/\/\s*(?:P\d+:|Level:)/);
            }
          }
          return { entry, hist, solText };
        })
      );

      for (const { entry, hist, solText } of resList) {
        if (hist.exists && Array.isArray(hist.data?.attempts)) {
          const attemptItems = hist.data.attempts;
          // Fetch attempt-###.js files in parallel (capped per problem)
          const codeResults = await Promise.all(
            attemptItems.map((a, idx) => {
              if (typeof a.code === 'string' && a.code.trim()) {
                return Promise.resolve(a.code);
              }
              const attNum = String(Number(a.attemptNumber) || idx + 1).padStart(3, '0');
              return fetchOptionalTextFile(
                token,
                fullRepoName,
                `${entry.folderPath}/attempts/attempt-${attNum}.js`
              )
                .then((res) =>
                  res.exists
                    ? stripGeneratedHeaderComments(
                        res.text,
                        /^\/\/\s*(?:P\d+\s+—|Status:|Timestamp:)/
                      )
                    : a.passed && solText
                      ? solText
                      : ''
                )
                .catch(() => (a.passed && solText ? solText : ''));
            })
          );

          attemptItems.forEach((a, idx) => {
            attempts.push({
              id: a.id,
              problemId: a.problemId,
              code: codeResults[idx] || '',
              passed: Boolean(a.passed),
              passedCount: Number(a.passedCount) || 0,
              totalCount: Number(a.totalCount) || 0,
              durationMs: Number(a.durationMs) || 0,
              errorMessage: a.errorMessage || null,
              createdAt: a.timestamp || a.createdAt || new Date().toISOString(),
              updatedAt: a.timestamp || a.updatedAt || new Date().toISOString(),
            });
          });
        } else if (entry.solved && solText) {
          attempts.push({
            id: `restored-${entry.problemKey || entry.permanentId}`,
            problemId: entry.problemKey,
            code: solText,
            passed: true,
            passedCount: 5,
            totalCount: 5,
            durationMs: 0,
            errorMessage: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        }
      }
    }
  } else {
    // Legacy repository fallback
    const [recordsRes, notesRes, practicesRes, legacySnippetsRes, bookmarksRes] = await Promise.all([
      fetchOptionalJsonFile(token, fullRepoName, 'progress/problem-records.json').catch(() => ({
        exists: false,
        data: null,
      })),
      fetchOptionalJsonFile(token, fullRepoName, 'notes/notes.json').catch(() => ({
        exists: false,
        data: null,
      })),
      fetchOptionalJsonFile(token, fullRepoName, 'practices/practices.json').catch(() => ({
        exists: false,
        data: null,
      })),
      fetchOptionalJsonFile(token, fullRepoName, 'snippets/snippets.json').catch(() => ({
        exists: false,
        data: null,
      })),
      fetchOptionalJsonFile(token, fullRepoName, 'bookmarks/bookmarks.json').catch(() => ({
        exists: false,
        data: null,
      })),
    ]);
    attempts = Array.isArray(recordsRes.data) ? recordsRes.data : [];
    notes = Array.isArray(notesRes.data) ? notesRes.data : [];
    snippets = Array.isArray(practicesRes.data)
      ? practicesRes.data
      : Array.isArray(legacySnippetsRes.data)
        ? legacySnippetsRes.data
        : [];
    bookmarks = Array.isArray(bookmarksRes.data) ? bookmarksRes.data : [];
  }

  const mergedProgressData = {
    ...progressRes.data,
    assessmentHistory: Array.isArray(historyRes.data?.history)
      ? historyRes.data.history
      : Array.isArray(progressRes.data?.assessmentHistory)
        ? progressRes.data.assessmentHistory
        : [],
  };

  return {
    exists: true,
    sha: progressRes.sha,
    progress: mergedProgressData,
    gamification: progressRes.data?.gamification || null,
    certificate: progressRes.data?.certificate || null,
    preferences: progressRes.data?.preferences || null,
    learnerDisplayName:
      progressRes.data?.learnerDisplayName || manifestRes.data?.learner?.displayName || null,
    attempts,
    notes,
    snippets,
    bookmarks,
    manifest: manifestRes.data || null,
    syncManifest: syncManifestRes.data || null,
    rawFiles,
  };
}

export async function fetchAndVerifyRemoteBackup(token, fullRepoName, verifierFn) {
  const backup = await fetchFullRemoteBackup(token, fullRepoName);
  const verification = await verifierFn(backup);
  if (!verification.valid) {
    throw new GitHubServiceError(
      verification.errors?.[0] || 'Backup verification failed. Local data remains unchanged.',
      { code: 'BACKUP_VERIFICATION_FAILED' }
    );
  }
  return { ...backup, verification };
}

export function detectSyncConflict({
  localProgress,
  localGamification = null,
  remoteInspection,
  lastRemoteSha,
}) {
  if (!remoteInspection?.exists || !remoteInspection.data) {
    return { hasConflict: false };
  }

  const remoteData = remoteInspection.data;
  const remoteLessons = Array.isArray(remoteData.completedLessons) ? remoteData.completedLessons : [];
  const remoteSolved = Array.isArray(remoteData.solvedProblems) ? remoteData.solvedProblems : [];
  const remoteXpTxs = Array.isArray(remoteData.gamification?.xpTransactions)
    ? remoteData.gamification.xpTransactions
    : [];

  const localLessons = Array.isArray(localProgress?.completedLessons)
    ? localProgress.completedLessons
    : [];
  const localSolved = Array.isArray(localProgress?.solvedProblems)
    ? localProgress.solvedProblems
    : [];
  const localXpTxs = Array.isArray(localGamification?.xpTransactions)
    ? localGamification.xpTransactions
    : [];

  const localLessonSet = new Set(localLessons);
  const localSolvedSet = new Set(localSolved);
  const localTxSet = new Set(localXpTxs.map((tx) => tx?.id || `${tx?.activityType}:${tx?.activityId}`));

  const remoteHasNewLessons = remoteLessons.some((id) => !localLessonSet.has(id));
  const remoteHasNewProblems = remoteSolved.some((id) => !localSolvedSet.has(id));
  const remoteHasNewXpTxs = remoteXpTxs.some(
    (tx) => !localTxSet.has(tx?.id || `${tx?.activityType}:${tx?.activityId}`)
  );
  const shaChangedUnexpectedly =
    Boolean(lastRemoteSha) && Boolean(remoteInspection.sha) && lastRemoteSha !== remoteInspection.sha;

  const hasConflict =
    remoteHasNewLessons ||
    remoteHasNewProblems ||
    remoteHasNewXpTxs ||
    (shaChangedUnexpectedly &&
      (remoteLessons.length !== localLessons.length ||
        remoteSolved.length !== localSolved.length ||
        remoteXpTxs.length !== localXpTxs.length));

  return {
    hasConflict,
    remoteSummary: {
      completedLessonsCount: remoteLessons.length,
      solvedProblemsCount: remoteSolved.length,
      xpTransactionsCount: remoteXpTxs.length,
      remoteXp: Number(remoteData.gamification?.xp) || 0,
      exportedAt: remoteData.exportedAt || null,
      sha: remoteInspection.sha,
    },
    localSummary: {
      completedLessonsCount: localLessons.length,
      solvedProblemsCount: localSolved.length,
      xpTransactionsCount: localXpTxs.length,
      localXp: Number(localGamification?.xp) || 0,
    },
  };
}

async function fetchBranchHeadAndTree(token, fullRepoName, preferredBranch = 'main') {
  let branchName = preferredBranch || 'main';
  let refData = null;

  try {
    refData = await githubRequest(
      token,
      `/repos/${fullRepoName}/git/ref/heads/${encodeURIComponent(branchName)}`
    );
  } catch (err) {
    if (err.code !== 'NOT_FOUND') throw err;
    const repoMeta = await githubRequest(token, `/repos/${fullRepoName}`);
    branchName = repoMeta?.default_branch || 'main';
    try {
      refData = await githubRequest(
        token,
        `/repos/${fullRepoName}/git/ref/heads/${encodeURIComponent(branchName)}`
      );
    } catch (innerErr) {
      if (innerErr.code !== 'NOT_FOUND') throw innerErr;
      // Bare repository without initial commit: bootstrap README.md so HEAD ref exists
      await githubRequest(token, `/repos/${fullRepoName}/contents/README.md`, {
        method: 'PUT',
        body: JSON.stringify({
          message: 'Initialize JS-Quest repository',
          content: utf8ToBase64('# JS Quest\n'),
        }),
      });
      refData = await githubRequest(
        token,
        `/repos/${fullRepoName}/git/ref/heads/${encodeURIComponent(branchName)}`
      );
    }
  }

  const headCommitSha = refData?.object?.sha;
  const commitObj = await githubRequest(
    token,
    `/repos/${fullRepoName}/git/commits/${headCommitSha}`
  );
  const baseTreeSha = commitObj?.tree?.sha;

  const treeRes = await githubRequest(
    token,
    `/repos/${fullRepoName}/git/trees/${baseTreeSha}?recursive=1`
  );
  const existingShas = new Map();
  for (const item of treeRes?.tree || []) {
    if (item.type === 'blob') {
      existingShas.set(item.path, item.sha);
    }
  }

  return {
    branchName,
    headCommitSha,
    baseTreeSha,
    existingShas,
  };
}

export async function pushFilesToGitHub(
  token,
  fullRepoName,
  filesMap,
  commitMessage,
  { defaultBranch = 'main', syncMeta = null, deviceId = null } = {}
) {
  const { branchName, headCommitSha, baseTreeSha, existingShas } =
    await fetchBranchHeadAndTree(token, fullRepoName, defaultBranch);

  const nextSyncTime = new Date().toISOString();
  const nextRemoteVersion = (Number(syncMeta?.remoteVersion) || 0) + 1;
  const nextLocalVersion = Math.max(Number(syncMeta?.localVersion) || 1, nextRemoteVersion);

  const createdPaths = [];
  const updatedPaths = [];
  const deletedPaths = [];
  const fileHashes = {};

  const treeEntriesToApply = [];
  let skippedCount = 0;

  // Hash all generated files (except sync-manifest.json which embeds the hashes)
  const contentEntries = Object.entries(filesMap).filter(([p]) => p !== 'sync-manifest.json');
  for (const [filePath, content] of contentEntries) {
    const sha = await computeGitBlobSha(content);
    if (sha) fileHashes[filePath] = sha;
    const remoteSha = existingShas.get(filePath);
    if (!remoteSha) {
      createdPaths.push(filePath);
      treeEntriesToApply.push({
        path: filePath,
        mode: '100644',
        type: 'blob',
        content: String(content),
      });
    } else if (sha && sha === remoteSha) {
      skippedCount += 1;
    } else {
      updatedPaths.push(filePath);
      treeEntriesToApply.push({
        path: filePath,
        mode: '100644',
        type: 'blob',
        content: String(content),
      });
    }
  }

  // Delete any remote blobs not present in canonical filesMap (cleans up legacy/renamed/deleted items)
  for (const remotePath of existingShas.keys()) {
    if (!Object.prototype.hasOwnProperty.call(filesMap, remotePath)) {
      deletedPaths.push(remotePath);
      treeEntriesToApply.push({
        path: remotePath,
        mode: '100644',
        type: 'blob',
        sha: null,
      });
    }
  }

  // Finalize sync-manifest.json (strictly no tokens, passwords, or secrets)
  const finalSyncManifestText = JSON.stringify(
    {
      app: 'JS Quest',
      appVersion: APP_VERSION_DISPLAY,
      schemaVersion: 3,
      deviceId: deviceId || syncMeta?.deviceId || null,
      lastSuccessfulSync: nextSyncTime,
      localVersion: nextLocalVersion,
      remoteVersion: nextRemoteVersion,
      syncStatus: 'synced',
      pendingChanges: [],
      tombstones: Array.isArray(syncMeta?.tombstones) ? syncMeta.tombstones.slice(0, 200) : [],
      diff: {
        createdCount: createdPaths.length,
        updatedCount: updatedPaths.length,
        deletedCount: deletedPaths.length,
        createdSample: createdPaths.slice(0, 50),
        updatedSample: updatedPaths.slice(0, 50),
        deletedSample: deletedPaths.slice(0, 50),
      },
      conflict: null,
      fileHashes,
    },
    null,
    2
  );

  const syncManifestSha = await computeGitBlobSha(finalSyncManifestText);
  const existingSyncManifestSha = existingShas.get('sync-manifest.json');
  const hasRealChanges = createdPaths.length > 0 || updatedPaths.length > 0 || deletedPaths.length > 0;

  if (hasRealChanges || !existingSyncManifestSha || syncManifestSha !== existingSyncManifestSha) {
    treeEntriesToApply.push({
      path: 'sync-manifest.json',
      mode: '100644',
      type: 'blob',
      content: finalSyncManifestText,
    });
  }

  const remoteProgressSha = fileHashes['Learning-Path/progress.json'] || existingShas.get('Learning-Path/progress.json') || '';

  if (treeEntriesToApply.length === 0) {
    return {
      updatedCount: 0,
      createdCount: 0,
      deletedCount: 0,
      skippedCount,
      totalFiles: Object.keys(filesMap).length,
      remoteProgressSha,
      localVersion: nextLocalVersion,
      remoteVersion: Number(syncMeta?.remoteVersion) || nextRemoteVersion - 1,
      fileHashes,
      diff: { created: [], updated: [], deleted: [] },
      repoUrl: `https://github.com/${fullRepoName}`,
    };
  }

  // Chunked atomic Git Trees commit to support 999+ problem folders without payload overflow
  const CHUNK_SIZE = 420;
  let currentTreeSha = baseTreeSha;
  for (let i = 0; i < treeEntriesToApply.length; i += CHUNK_SIZE) {
    const chunk = treeEntriesToApply.slice(i, i + CHUNK_SIZE);
    const createdTree = await githubRequest(token, `/repos/${fullRepoName}/git/trees`, {
      method: 'POST',
      body: JSON.stringify({
        base_tree: currentTreeSha,
        tree: chunk,
      }),
    });
    currentTreeSha = createdTree.sha;
  }

  const createdCommit = await githubRequest(token, `/repos/${fullRepoName}/git/commits`, {
    method: 'POST',
    body: JSON.stringify({
      message: commitMessage || `JS Quest sync (${APP_VERSION_DISPLAY})`,
      tree: currentTreeSha,
      parents: [headCommitSha],
    }),
  });

  await githubRequest(
    token,
    `/repos/${fullRepoName}/git/refs/heads/${encodeURIComponent(branchName)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({
        sha: createdCommit.sha,
        force: false,
      }),
    }
  );

  return {
    updatedCount: createdPaths.length + updatedPaths.length + 1,
    createdCount: createdPaths.length,
    deletedCount: deletedPaths.length,
    skippedCount,
    totalFiles: Object.keys(filesMap).length,
    remoteProgressSha,
    localVersion: nextLocalVersion,
    remoteVersion: nextRemoteVersion,
    fileHashes,
    diff: {
      created: createdPaths.slice(0, 50),
      updated: updatedPaths.slice(0, 50),
      deleted: deletedPaths.slice(0, 50),
    },
    repoUrl: `https://github.com/${fullRepoName}`,
  };
}
