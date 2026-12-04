import { getProblemById, getProblemXpReward, PROBLEMS } from '../../data/problems/problemsData.js';

export const TOPIC_XP_REWARD = 25;
export const LESSON_XP_REWARD = TOPIC_XP_REWARD;
export const LESSON_STAR_REWARD = 1;
export const PROBLEM_STAR_REWARD = 2;

export const LEVEL_THRESHOLDS = [
  0,     // Level 0
  100,   // Level 1
  200,   // Level 2
  400,   // Level 3
  800,   // Level 4
  1600,  // Level 5
  3200,  // Level 6
  6400,  // Level 7
  12800, // Level 8
  25600, // Level 9
  51200, // Level 10
];

export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getPreviousDateKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

export function getLevelThreshold(level) {
  const lvl = Math.max(0, Math.floor(Number(level) || 0));
  if (lvl <= 0) return 0;
  return 100 * Math.pow(2, lvl - 1);
}

export function calculateLevelFromXp(xp) {
  const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
  let level = 0;
  while (safeXp >= getLevelThreshold(level + 1)) {
    level += 1;
  }
  return level;
}

export function getLevelProgress(xp) {
  const safeXp = Math.max(0, Math.floor(Number(xp) || 0));
  const level = calculateLevelFromXp(safeXp);
  const currentLevelMinXp = getLevelThreshold(level);
  const nextLevelMinXp = getLevelThreshold(level + 1);
  const span = Math.max(1, nextLevelMinXp - currentLevelMinXp);
  const xpIntoLevel = safeXp - currentLevelMinXp;
  const percent = Math.min(100, Math.max(0, Math.round((xpIntoLevel / span) * 100)));
  return {
    level,
    xp: safeXp,
    currentLevelMinXp,
    nextLevelMinXp,
    xpRequiredForNextLevel: nextLevelMinXp,
    xpIntoLevel,
    xpToNext: Math.max(0, nextLevelMinXp - safeXp),
    percent,
  };
}

export function normalizeXpActivityId(activityType, rawId) {
  const clean = String(rawId || '').trim();
  if (!clean) return '';
  if (activityType === 'problem') {
    const prob = getProblemById(clean);
    return prob ? prob.id : clean;
  }
  return clean;
}

export function getExpectedXpReward(activityType, activityId) {
  if (activityType === 'topic') return TOPIC_XP_REWARD;
  if (activityType === 'problem') {
    const prob = getProblemById(activityId);
    return getProblemXpReward(prob || 'Easy');
  }
  return 0;
}

function pickEarliestIso(a, b) {
  if (!a) return b || new Date().toISOString();
  if (!b) return a;
  const ta = new Date(a).getTime();
  const tb = new Date(b).getTime();
  if (Number.isNaN(ta)) return b;
  if (Number.isNaN(tb)) return a;
  return ta <= tb ? a : b;
}

export function mergeXpTransactions(existingTxs = [], incomingTxs = []) {
  const byId = new Map();
  const all = [...(Array.isArray(existingTxs) ? existingTxs : []), ...(Array.isArray(incomingTxs) ? incomingTxs : [])];

  for (const raw of all) {
    if (!raw || typeof raw !== 'object') continue;
    const activityType = raw.activityType;
    if (activityType !== 'topic' && activityType !== 'problem') continue;

    const canonicalActivityId = normalizeXpActivityId(activityType, raw.activityId);
    if (!canonicalActivityId) continue;

    const id = `xp:${activityType}:${canonicalActivityId}`;
    const rewardAmount = getExpectedXpReward(activityType, canonicalActivityId);
    if (rewardAmount <= 0) continue;

    const completionDate =
      typeof raw.completionDate === 'string' && !Number.isNaN(new Date(raw.completionDate).getTime())
        ? raw.completionDate
        : new Date().toISOString();

    const prev = byId.get(id);
    if (!prev) {
      byId.set(id, {
        id,
        activityId: canonicalActivityId,
        activityType,
        rewardAmount,
        completionDate,
      });
    } else {
      byId.set(id, {
        id,
        activityId: canonicalActivityId,
        activityType,
        rewardAmount,
        completionDate: pickEarliestIso(prev.completionDate, completionDate),
      });
    }
  }

  return Array.from(byId.values()).sort((a, b) => {
    const diff = new Date(b.completionDate).getTime() - new Date(a.completionDate).getTime();
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });
}

export function summarizeXpTransactions(xpTransactions = []) {
  const unique = mergeXpTransactions(xpTransactions, []);
  let totalXp = 0;
  let topicXp = 0;
  let problemXp = 0;
  let topicCount = 0;
  let problemCount = 0;

  for (const tx of unique) {
    totalXp += tx.rewardAmount;
    if (tx.activityType === 'topic') {
      topicXp += tx.rewardAmount;
      topicCount += 1;
    } else if (tx.activityType === 'problem') {
      problemXp += tx.rewardAmount;
      problemCount += 1;
    }
  }

  return {
    totalXp,
    topicXp,
    problemXp,
    topicCount,
    problemCount,
  };
}

export const ACHIEVEMENTS_CATALOG = [
  {
    id: 'first-lesson',
    category: 'curriculum',
    title: { en: 'First Step in JavaScript', bn: 'JavaScript-এ প্রথম পদক্ষেপ' },
    description: {
      en: 'Complete your first curriculum lesson.',
      bn: 'কারিকুলামের প্রথম পাঠ সম্পন্ন করুন।',
    },
    check: ({ completedLessonsCount }) => completedLessonsCount >= 1,
  },
  {
    id: 'five-lessons',
    category: 'curriculum',
    title: { en: 'Steady Foundation', bn: 'দৃঢ় ভিত্তি' },
    description: {
      en: 'Complete 5 curriculum lessons.',
      bn: 'মোট ৫টি পাঠ সম্পন্ন করুন।',
    },
    check: ({ completedLessonsCount }) => completedLessonsCount >= 5,
  },
  {
    id: 'twenty-lessons',
    category: 'curriculum',
    title: { en: 'Dedicated Scholar', bn: 'নিবেদিত শিক্ষার্থী' },
    description: {
      en: 'Complete 20 curriculum lessons.',
      bn: 'মোট ২০টি পাঠ সম্পন্ন করুন।',
    },
    check: ({ completedLessonsCount }) => completedLessonsCount >= 20,
  },
  {
    id: 'curriculum-master',
    category: 'curriculum',
    title: { en: 'Curriculum Finisher', bn: 'সম্পূর্ণ কারিকুলাম বিজয়ী' },
    description: {
      en: 'Complete all 68 topics in the official curriculum.',
      bn: 'অফিশিয়াল কারিকুলামের ৬৮টি টপিকই সম্পন্ন করুন।',
    },
    check: ({ completedLessonsCount }) => completedLessonsCount >= 68,
  },
  {
    id: 'first-solve',
    category: 'problems',
    title: { en: 'Problem Solver', bn: 'সমস্যা সমাধানকারী' },
    description: {
      en: 'Pass all tests for your first JavaScript problem.',
      bn: 'প্রথমবারের মতো কোনো JavaScript সমস্যার সব টেস্ট পাস করুন।',
    },
    check: ({ solvedProblemsCount }) => solvedProblemsCount >= 1,
  },
  {
    id: 'five-solves',
    category: 'problems',
    title: { en: 'Algorithmic Thinker', bn: 'অ্যালগরিদমিক চিন্তাবিদ' },
    description: {
      en: 'Solve 5 JavaScript problems.',
      bn: 'মোট ৫টি JavaScript সমস্যা সমাধান করুন।',
    },
    check: ({ solvedProblemsCount }) => solvedProblemsCount >= 5,
  },
  {
    id: 'ten-solves',
    category: 'problems',
    title: { en: 'Logic Craftsman', bn: 'যুক্তি কারিগর' },
    description: {
      en: 'Solve 10 JavaScript problems.',
      bn: 'মোট ১০টি JavaScript সমস্যা সমাধান করুন।',
    },
    check: ({ solvedProblemsCount }) => solvedProblemsCount >= 10,
  },
  {
    id: 'all-tiers-explorer',
    category: 'problems',
    title: { en: 'Three-Tier Explorer', bn: 'তিন স্তরের অভিযাত্রী' },
    description: {
      en: 'Solve at least one problem in every tier: Easy, Medium, and Hard.',
      bn: 'Easy, Medium ও Hard—প্রতিটি কঠিনতার স্তর থেকে অন্তত একটি সমস্যা সমাধান করুন।',
    },
    check: ({ solvedTiersCount }) => solvedTiersCount >= 3,
  },
  {
    id: 'streak-3',
    category: 'consistency',
    title: { en: 'Three-Day Momentum', bn: '৩ দিনের ধারাবাহিকতা' },
    description: {
      en: 'Practice JavaScript for 3 consecutive days.',
      bn: 'টানা ৩ দিন JavaScript অনুশীলন করুন।',
    },
    check: ({ bestDailyStreak }) => bestDailyStreak >= 3,
  },
  {
    id: 'streak-7',
    category: 'consistency',
    title: { en: 'Weekly Consistency', bn: 'সাপ্তাহিক ধারাবাহিকতা' },
    description: {
      en: 'Maintain a 7-day learning streak.',
      bn: 'টানা ৭ দিনের দৈনিক অনুশীলন স্ট্রিক বজায় রাখুন।',
    },
    check: ({ bestDailyStreak }) => bestDailyStreak >= 7,
  },
  {
    id: 'clean-coder',
    category: 'consistency',
    title: { en: 'Precision Streak', bn: 'নিখুঁত সমাধান ধারা' },
    description: {
      en: 'Achieve 3 consecutive passing problem submissions.',
      bn: 'টানা ৩ বার কোনো সমস্যায় সব টেস্ট পাস করুন।',
    },
    check: ({ bestProblemStreak }) => bestProblemStreak >= 3,
  },
  {
    id: 'note-taker',
    category: 'workspace',
    title: { en: 'Knowledge Curator', bn: 'জ্ঞান সংরক্ষক' },
    description: {
      en: 'Save 3 study notes or reusable JavaScript snippets.',
      bn: 'মোট ৩টি স্টাডি নোট বা JavaScript স্নিপেট সংরক্ষণ করুন।',
    },
    check: ({ notesAndSnippetsCount }) => notesAndSnippetsCount >= 3,
  },
];

export const MISSIONS_CATALOG = [
  {
    id: 'mission-fundamentals',
    title: { en: 'Core Syntax Explorer', bn: 'সিনট্যাক্স অন্বেষক' },
    description: {
      en: 'Complete the three foundational Programming Language topics.',
      bn: 'Programming Language অংশের তিনটি মৌলিক পাঠ সম্পন্ন করুন।',
    },
    requirements: [
      { type: 'lesson', id: 'choosing-a-language' },
      { type: 'lesson', id: 'syntax-basics' },
      { type: 'lesson', id: 'keywords-identifiers' },
    ],
  },
  {
    id: 'mission-types-io',
    title: { en: 'Data & Console Craft', bn: 'ডাটা ও কনসোল দক্ষতা' },
    description: {
      en: 'Master primitive types and console output.',
      bn: 'প্রিমিটিভ ডাটা টাইপ ও কনসোল আউটপুট পাঠগুলো সম্পন্ন করুন।',
    },
    requirements: [
      { type: 'lesson', id: 'data-type-string' },
      { type: 'lesson', id: 'data-type-number' },
      { type: 'lesson', id: 'data-type-boolean' },
      { type: 'lesson', id: 'output-console' },
    ],
  },
  {
    id: 'mission-control-logic',
    title: { en: 'Branching & Loop Architect', bn: 'লজিক ও লুপ স্থপতি' },
    description: {
      en: 'Complete conditionals & loop lessons and solve two control-flow problems.',
      bn: 'কন্ডিশনাল ও লুপের পাঠ শেষ করে দুটি কন্ট্রোল ফ্লো সমস্যা সমাধান করুন।',
    },
    requirements: [
      { type: 'lesson', id: 'cf-if-else' },
      { type: 'lesson', id: 'cf-for' },
      { type: 'lesson', id: 'cf-while' },
      { type: 'problem', id: 'even-or-odd' },
      { type: 'problem', id: 'fizzbuzz-sequence' },
    ],
  },
  {
    id: 'mission-function-craft',
    title: { en: 'Modular Function Builder', bn: 'ফাংশন ও রিকার্সন নির্মাতা' },
    description: {
      en: 'Understand parameters, return values, arrow functions, and solve a recursive challenge.',
      bn: 'প্যারামিটার, রিটার্ন ভ্যালু ও অ্যারো ফাংশন শিখে একটি রিকার্সিভ সমস্যা সমাধান করুন।',
    },
    requirements: [
      { type: 'lesson', id: 'fn-parameters' },
      { type: 'lesson', id: 'fn-return-value' },
      { type: 'lesson', id: 'fn-arrow' },
      { type: 'problem', id: 'recursive-deep-sum' },
    ],
  },
  {
    id: 'mission-data-structures',
    title: { en: 'Arrays & Objects Specialist', bn: 'অ্যারে ও অবজেক্ট বিশেষজ্ঞ' },
    description: {
      en: 'Complete key array/object lessons and solve two structured data problems.',
      bn: 'অ্যারে ও অবজেক্টের মূল পাঠ সম্পন্ন করে দুটি ডাটা-ভিত্তিক সমস্যা সমাধান করুন।',
    },
    requirements: [
      { type: 'lesson', id: 'arr-methods' },
      { type: 'lesson', id: 'obj-key-value' },
      { type: 'lesson', id: 'obj-iteration' },
      { type: 'problem', id: 'count-word-frequency' },
      { type: 'problem', id: 'group-objects-by-key' },
    ],
  },
  {
    id: 'mission-debugging-pro',
    title: { en: 'Error & Algorithm Mastery', bn: 'ডিবাগিং ও অ্যালগরিদম দক্ষতা' },
    description: {
      en: 'Complete error-handling lessons and solve at least one Hard-tier challenge.',
      bn: 'এরর হ্যান্ডলিং পাঠ শেষ করে অন্তত একটি Hard স্তরের চ্যালেঞ্জ সমাধান করুন।',
    },
    requirements: [
      { type: 'lesson', id: 'err-try-catch' },
      { type: 'lesson', id: 'err-detect-testing' },
      { type: 'lesson', id: 'err-problem-solving' },
      { type: 'tier', tier: 'Hard' },
    ],
  },
];

export function evaluateMissionProgress(mission, completedLessonSet, solvedProblemSet) {
  let doneCount = 0;
  const steps = mission.requirements.map((req) => {
    let completed = false;
    if (req.type === 'lesson') {
      completed = completedLessonSet.has(req.id);
    } else if (req.type === 'problem') {
      completed = solvedProblemSet.has(req.id);
    } else if (req.type === 'tier') {
      completed = PROBLEMS.some((p) => p.difficulty === req.tier && solvedProblemSet.has(p.id));
    }
    if (completed) doneCount += 1;
    return { ...req, completed };
  });

  return {
    steps,
    doneCount,
    totalCount: steps.length,
    completed: steps.length > 0 && doneCount === steps.length,
  };
}

export function applyDailyActivityToGamification(gamification, dateKey = getLocalDateKey()) {
  const prevLast = gamification.lastActivityDate;
  if (prevLast === dateKey) {
    return gamification;
  }
  const yesterday = getPreviousDateKey(dateKey);
  const nextDailyStreak = prevLast === yesterday ? (gamification.dailyStreak || 0) + 1 : 1;
  const nextBest = Math.max(gamification.bestDailyStreak || 0, nextDailyStreak);
  return {
    ...gamification,
    dailyStreak: nextDailyStreak,
    bestDailyStreak: nextBest,
    lastActivityDate: dateKey,
  };
}

export function reconcileGamificationState({
  gamification,
  progress,
  attempts = [],
  notesCount = 0,
  snippetsCount = 0,
  recordActivityToday = false,
  latestProblemPassed = null,
}) {
  const nowIso = new Date().toISOString();
  let next = {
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
    ...(gamification || {}),
  };

  if (recordActivityToday) {
    next = applyDailyActivityToGamification(next);
  }

  if (latestProblemPassed === true) {
    const nextStreak = (next.problemStreak || 0) + 1;
    next.problemStreak = nextStreak;
    next.bestProblemStreak = Math.max(next.bestProblemStreak || 0, nextStreak);
  } else if (latestProblemPassed === false) {
    next.problemStreak = 0;
  }

  const claimed = new Set(Array.isArray(next.claimedRewardKeys) ? next.claimedRewardKeys : []);
  const newlyUnlocked = [];

  // Normalize existing XP transactions strictly to topic & problem categories
  const existingTxs = mergeXpTransactions(next.xpTransactions, []);
  const txMap = new Map(existingTxs.map((tx) => [tx.id, tx]));

  const completedLessons = Array.isArray(progress?.completedLessons) ? progress.completedLessons : [];
  const completedLessonSet = new Set(completedLessons);

  const solvedProblems = new Set();
  for (const rawPid of Array.isArray(progress?.solvedProblems) ? progress.solvedProblems : []) {
    const canon = normalizeXpActivityId('problem', rawPid);
    if (canon) solvedProblems.add(canon);
  }

  // Track earliest passing attempt date per problem
  const earliestPassDateByProblem = new Map();
  for (const att of attempts) {
    if (att?.passed && att?.problemId) {
      const canon = normalizeXpActivityId('problem', att.problemId);
      if (!canon) continue;
      solvedProblems.add(canon);
      const dt = att.createdAt || att.updatedAt;
      if (dt && !Number.isNaN(new Date(dt).getTime())) {
        earliestPassDateByProblem.set(
          canon,
          earliestPassDateByProblem.has(canon)
            ? pickEarliestIso(earliestPassDateByProblem.get(canon), dt)
            : dt
        );
      }
    }
  }

  // 1. Learning-Path Topic XP (+25 XP once per completed topic) & Stars
  for (const topicId of completedLessonSet) {
    const txId = `xp:topic:${topicId}`;
    if (!txMap.has(txId)) {
      const completionDate =
        progress?.topicProgress?.[topicId]?.completedAt ||
        progress?.topicProgress?.[topicId]?.updatedAt ||
        nowIso;
      txMap.set(txId, {
        id: txId,
        activityId: topicId,
        activityType: 'topic',
        rewardAmount: TOPIC_XP_REWARD,
        completionDate,
      });
    }
    const starKey = `lesson:${topicId}`;
    if (!claimed.has(starKey)) {
      claimed.add(starKey);
      next.stars += LESSON_STAR_REWARD;
    }
    claimed.add(txId);
  }

  // 2. Problem-Solving XP (Easy +25, Medium +50, Hard +100 once per solved problem) & Stars
  const solvedTiers = new Set();
  for (const problemId of solvedProblems) {
    const problem = getProblemById(problemId);
    if (problem) {
      solvedTiers.add(problem.difficulty);
    }
    const txId = `xp:problem:${problemId}`;
    if (!txMap.has(txId)) {
      const completionDate = earliestPassDateByProblem.get(problemId) || nowIso;
      txMap.set(txId, {
        id: txId,
        activityId: problemId,
        activityType: 'problem',
        rewardAmount: getProblemXpReward(problem || 'Easy'),
        completionDate,
      });
    }
    const starKey = `problem:${problemId}`;
    if (!claimed.has(starKey)) {
      claimed.add(starKey);
      next.stars += PROBLEM_STAR_REWARD;
    }
    claimed.add(txId);
  }

  // 3. Achievements & Badges (milestone tracking only — NO extra XP categories)
  const existingAchievements = Array.isArray(next.achievements) ? [...next.achievements] : [];
  const existingAchMap = new Map(existingAchievements.map((a) => [a.id, a]));
  const badgeSet = new Set(Array.isArray(next.badges) ? next.badges : []);

  const context = {
    completedLessonsCount: completedLessonSet.size,
    solvedProblemsCount: solvedProblems.size,
    solvedTiersCount: solvedTiers.size,
    bestDailyStreak: Math.max(next.bestDailyStreak || 0, next.dailyStreak || 0),
    bestProblemStreak: Math.max(next.bestProblemStreak || 0, next.problemStreak || 0),
    notesAndSnippetsCount: notesCount + snippetsCount,
  };

  for (const ach of ACHIEVEMENTS_CATALOG) {
    if (ach.check(context)) {
      const rewardKey = `achievement:${ach.id}`;
      if (!claimed.has(rewardKey)) {
        claimed.add(rewardKey);
        newlyUnlocked.push({ type: 'achievement', id: ach.id, title: ach.title, xp: 0 });
      }
      if (!existingAchMap.has(ach.id)) {
        const entry = { id: ach.id, earnedAt: nowIso };
        existingAchievements.push(entry);
        existingAchMap.set(ach.id, entry);
      }
      badgeSet.add(ach.id);
    }
  }

  // 4. Missions (milestone tracking only — NO extra XP categories)
  const unlockedMissions = [];
  for (const mission of MISSIONS_CATALOG) {
    const status = evaluateMissionProgress(mission, completedLessonSet, solvedProblems);
    if (status.completed) {
      unlockedMissions.push(mission.id);
      const rewardKey = `mission:${mission.id}`;
      if (!claimed.has(rewardKey)) {
        claimed.add(rewardKey);
        newlyUnlocked.push({ type: 'mission', id: mission.id, title: mission.title, xp: 0 });
      }
    }
  }

  // Recalculate total XP, breakdown, and level strictly from unique XP transactions
  const canonicalTransactions = mergeXpTransactions(Array.from(txMap.values()), []);
  const summary = summarizeXpTransactions(canonicalTransactions);

  next.xpTransactions = canonicalTransactions;
  next.xp = summary.totalXp;
  next.topicXp = summary.topicXp;
  next.problemXp = summary.problemXp;
  next.level = calculateLevelFromXp(next.xp);
  next.achievements = existingAchievements;
  next.badges = Array.from(badgeSet);
  next.claimedRewardKeys = Array.from(claimed);
  next.updatedAt = nowIso;

  return {
    gamification: next,
    newlyUnlocked,
    unlockedMissions,
  };
}
