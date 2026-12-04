import {
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Code2,
  Flame,
  History,
  Lock,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { findTopicById, getTopicTitle, LEAF_TOPICS } from '../../data/curriculum/curriculumTree.js';
import { getProblemById, PROBLEMS } from '../../data/problems/problemsData.js';
import {
  ACHIEVEMENTS_CATALOG,
  evaluateMissionProgress,
  getLevelProgress,
  MISSIONS_CATALOG,
  summarizeXpTransactions,
} from '../../services/gamification/gamificationEngine.js';

export function AchievementsPage() {
  const { language, t } = useLanguage();
  const { gamification, progress, attempts } = useDatabase();

  const xpTransactions = useMemo(
    () => (Array.isArray(gamification?.xpTransactions) ? gamification.xpTransactions : []),
    [gamification?.xpTransactions]
  );

  const txSummary = useMemo(() => summarizeXpTransactions(xpTransactions), [xpTransactions]);
  const xp = gamification?.xp ?? txSummary.totalXp ?? 0;
  const topicXp = gamification?.topicXp ?? txSummary.topicXp ?? 0;
  const problemXp = gamification?.problemXp ?? txSummary.problemXp ?? 0;

  const levelInfo = useMemo(() => getLevelProgress(xp), [xp]);
  const stars = gamification?.stars ?? 0;
  const dailyStreak = gamification?.dailyStreak ?? 0;
  const bestDailyStreak = gamification?.bestDailyStreak ?? 0;
  const problemStreak = gamification?.problemStreak ?? 0;
  const bestProblemStreak = gamification?.bestProblemStreak ?? 0;

  const earnedMap = useMemo(() => {
    const map = new Map();
    for (const entry of gamification?.achievements || []) {
      map.set(entry.id, entry.earnedAt || null);
    }
    return map;
  }, [gamification?.achievements]);

  const completedLessonSet = useMemo(
    () => new Set(progress?.completedLessons || []),
    [progress?.completedLessons]
  );

  const solvedProblemSet = useMemo(() => {
    const set = new Set(progress?.solvedProblems || []);
    for (const att of attempts || []) {
      if (att.passed) set.add(att.problemId);
    }
    return set;
  }, [progress?.solvedProblems, attempts]);

  const localized = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[language] || field.en || '';
  };

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {t('gamification.title')}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          {t('gamification.subtitle')}
        </p>
      </header>

      {/* Level & XP Overview — Strictly Separate from Curriculum Progress */}
      <section className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t('gamification.levelProgress')}
                  </div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {t('dashboard.metrics.levelUnit')} {levelInfo.level}
                    </span>
                    <span className="font-mono text-base font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                      {levelInfo.xp.toLocaleString()} XP
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {t('gamification.xpProgressBarLabel')} {levelInfo.level + 1}
                  </span>
                  <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                    {levelInfo.xp.toLocaleString()} / {levelInfo.nextLevelMinXp.toLocaleString()} XP ({levelInfo.percent}%)
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={levelInfo.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${t('gamification.xpProgressBarLabel')} ${levelInfo.level + 1}`}
                  className="h-2.5 w-full overflow-hidden rounded bg-slate-100 dark:bg-slate-800"
                >
                  <div
                    className="h-full bg-amber-500 transition-all"
                    style={{ width: `${levelInfo.percent}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  <span>
                    {levelInfo.xpToNext.toLocaleString()} {t('gamification.xpToNext')} {levelInfo.level + 1}
                  </span>
                  <span>
                    {t('gamification.nextLevelThreshold')}: {levelInfo.nextLevelMinXp.toLocaleString()} XP
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t('gamification.xpSeparateNote')}
              </p>
            </div>

            {/* XP Breakdown Cards: Topics vs Problems */}
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <span>{t('gamification.topicsXpLabel')}</span>
                  <BookOpen className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                </div>
                <div className="mt-2 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {topicXp.toLocaleString()} XP
                </div>
                <div className="mt-1.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {txSummary.topicCount} {t('gamification.topicsXpSub')}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <span>{t('gamification.problemsXpLabel')}</span>
                  <Code2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
                </div>
                <div className="mt-2 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {problemXp.toLocaleString()} XP
                </div>
                <div className="mt-1.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {txSummary.problemCount} · {t('gamification.problemsXpSub')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Separate Learning Progress vs Streak & Star Summary Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{t('dashboard.metrics.completed')}</span>
              <BookOpen className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            </div>
            <div className="mt-2 font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {completedLessonSet.size} / {LEAF_TOPICS.length}
            </div>
            <div className="mt-2 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {solvedProblemSet.size} / {PROBLEMS.length} {t('dashboard.metrics.solvedProblems')}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{t('gamification.stars')}</span>
              <Star className="h-4 w-4 text-amber-500" aria-hidden="true" />
            </div>
            <div className="mt-2 font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {stars}
            </div>
            <div className="mt-2 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              +1 / topic · +2 / problem
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{t('gamification.dailyStreak')}</span>
              <Flame className="h-4 w-4 text-orange-500" aria-hidden="true" />
            </div>
            <div className="mt-2 font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {dailyStreak} {t('dashboard.metrics.daysUnit')}
            </div>
            <div className="mt-2 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {t('gamification.bestStreak')}: {bestDailyStreak} {t('dashboard.metrics.daysUnit')}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{t('gamification.problemStreak')}</span>
              <Target className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            </div>
            <div className="mt-2 font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {problemStreak}
            </div>
            <div className="mt-2 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {t('gamification.bestStreak')}: {bestProblemStreak}
            </div>
          </div>
        </div>
      </section>

      {/* XP Transaction Ledger */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
              <History className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>{t('gamification.xpLedgerTitle')}</span>
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              {t('gamification.xpLedgerSubtitle')}
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {xpTransactions.length} {t('gamification.rewardAmountCol')}
          </span>
        </div>

        {xpTransactions.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
            {t('gamification.xpLedgerEmpty')}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-950/60 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-semibold">{t('gamification.activityCol')}</th>
                  <th className="px-4 py-3 font-semibold">{t('gamification.activityTypeCol')}</th>
                  <th className="px-4 py-3 font-semibold">{t('gamification.rewardAmountCol')}</th>
                  <th className="px-4 py-3 font-semibold">{t('gamification.completionDateCol')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {xpTransactions.slice(0, 30).map((tx) => {
                  const isTopic = tx.activityType === 'topic';
                  const topic = isTopic ? findTopicById(tx.activityId) : null;
                  const problem = !isTopic ? getProblemById(tx.activityId) : null;
                  const title = isTopic
                    ? topic
                      ? getTopicTitle(topic, language)
                      : tx.activityId
                    : problem
                      ? localized(problem.title)
                      : tx.activityId;
                  const linkTo = isTopic ? `/learn/${tx.activityId}` : `/problems/${tx.activityId}`;
                  const completedText = tx.completionDate
                    ? new Date(tx.completionDate).toLocaleDateString()
                    : '-';

                  return (
                    <tr key={tx.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="px-4 py-3">
                        <Link
                          to={linkTo}
                          className="font-medium text-slate-800 hover:text-amber-600 dark:text-slate-200 dark:hover:text-amber-400"
                        >
                          {title}
                        </Link>
                        <div className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                          {tx.activityId}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-600 dark:text-slate-300">
                        {isTopic
                          ? t('gamification.activityTypeTopic')
                          : t('gamification.activityTypeProblem')}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                        +{tx.rewardAmount} XP
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {completedText}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {t('gamification.missionsTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t('gamification.missionsSubtitle')}
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {MISSIONS_CATALOG.map((mission) => {
            const evaluation = evaluateMissionProgress(
              mission,
              completedLessonSet,
              solvedProblemSet
            );
            const pct = Math.round((evaluation.doneCount / evaluation.totalCount) * 100);

            return (
              <div
                key={mission.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                        {localized(mission.title)}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {localized(mission.description)}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span
                        className={`text-xs font-semibold ${
                          evaluation.completed
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {evaluation.completed
                          ? t('gamification.missionCompleted')
                          : t('gamification.missionInProgress')}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full transition-all ${
                          evaluation.completed ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      {evaluation.doneCount}/{evaluation.totalCount}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {evaluation.steps.map((step, idx) => {
                      let label = '';
                      let linkTo = null;
                      if (step.type === 'lesson') {
                        const topic = findTopicById(step.id);
                        label = topic ? getTopicTitle(topic, language) : step.id;
                        linkTo = `/learn/${step.id}`;
                      } else if (step.type === 'problem') {
                        const prob = getProblemById(step.id);
                        label = prob ? localized(prob.title) : step.id;
                        linkTo = `/problems/${step.id}`;
                      } else if (step.type === 'tier') {
                        label = t('gamification.solveAnyExpert');
                        linkTo = '/problems';
                      }

                      return (
                        <li key={idx} className="flex items-center gap-2 text-xs">
                          {step.completed ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-600"
                              aria-hidden="true"
                            />
                          )}
                          <Link
                            to={linkTo}
                            className={`truncate transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${
                              step.completed
                                ? 'text-slate-500 line-through dark:text-slate-400'
                                : 'font-medium text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {t('gamification.achievementsTitle')}
          </h2>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {earnedMap.size} / {ACHIEVEMENTS_CATALOG.length} {t('gamification.achievementsUnlocked')}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS_CATALOG.map((ach) => {
            const isUnlocked = earnedMap.has(ach.id);
            const earnedAt = earnedMap.get(ach.id);
            return (
              <article
                key={ach.id}
                className={`rounded-xl border p-5 transition-colors ${
                  isUnlocked
                    ? 'border-amber-500/40 bg-white dark:bg-slate-900/80'
                    : 'border-slate-200 bg-slate-50/70 opacity-80 dark:border-slate-800 dark:bg-slate-950/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {isUnlocked ? (
                      <Award className="h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                    ) : (
                      <Lock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {localized(ach.title)}
                    </h3>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {localized(ach.description)}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>{t(`gamification.categories.${ach.category}`)}</span>
                  <span className="font-mono tabular-nums">
                    {isUnlocked && earnedAt
                      ? `${t('gamification.unlockedOn')} · ${new Date(earnedAt).toLocaleDateString()}`
                      : t('gamification.locked')}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
