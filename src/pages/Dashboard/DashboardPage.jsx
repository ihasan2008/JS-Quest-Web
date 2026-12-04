import { ArrowRight, CheckCircle2, Clock, FolderTree, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { getCurrentSequentialTopic, LEAF_TOPICS } from '../../data/curriculum/curriculumTree.js';

import { PROBLEMS } from '../../data/problems/problemsData.js';
import { getLevelProgress } from '../../services/gamification/gamificationEngine.js';

const ROADMAP_PHASES = [
  { id: 'p1', active: true },
  { id: 'p2', active: true },
  { id: 'p3', active: true },
  { id: 'p4', active: true },
  { id: 'p5', active: true },
  { id: 'p6', active: true },
  { id: 'p7', active: true },
  { id: 'p8', active: true },
];

export function DashboardPage() {
  const { t } = useLanguage();
  const { profile, githubPrefs, hasGithubSessionToken, gamification, progress, attempts, storageError } = useDatabase();

  const xp = gamification?.xp ?? 0;
  const topicXp = gamification?.topicXp ?? 0;
  const problemXp = gamification?.problemXp ?? 0;
  const levelInfo = getLevelProgress(xp);
  const streak = gamification?.dailyStreak ?? 0;
  const completedLessons = progress?.completedLessons || [];
  const completedCount = completedLessons.length;
  const totalTopics = LEAF_TOPICS.length;

  const solvedIds = new Set(progress?.solvedProblems || []);
  for (const att of attempts || []) {
    if (att.passed) solvedIds.add(att.problemId);
  }
  const solvedCount = solvedIds.size;
  const totalProblems = PROBLEMS.length;

  const completedSet = new Set(completedLessons);
  const currentSequentialTopic = getCurrentSequentialTopic(completedSet);
  const continuePath = currentSequentialTopic
    ? `/learn/${currentSequentialTopic.id}`
    : '/learn';

  const metrics = [
    {
      label: t('dashboard.metrics.level'),
      value: `${t('dashboard.metrics.levelUnit')} ${levelInfo.level} · ${levelInfo.xp.toLocaleString()} XP`,
      isXpCard: true,
    },
    {
      label: t('dashboard.metrics.streak'),
      value: `${streak} ${t('dashboard.metrics.daysUnit')}`,
      sub: `${t('gamification.bestStreak')}: ${gamification?.bestDailyStreak ?? 0} ${t('dashboard.metrics.daysUnit')}`,
    },
    {
      label: t('dashboard.metrics.completed'),
      value: `${completedCount} / ${totalTopics}`,
      sub: `${Math.round((completedCount / Math.max(1, totalTopics)) * 100)}%`,
    },
    {
      label: t('dashboard.metrics.solvedProblems'),
      value: `${solvedCount} / ${totalProblems}`,
      sub: `${Math.round((solvedCount / Math.max(1, totalProblems)) * 100)}%`,
    },
  ];

  const accountDisplayName = profile?.fullName?.trim() || (hasGithubSessionToken && githubPrefs?.username ? `@${githubPrefs.username}` : '');

  return (
    <div className="space-y-8">
      {storageError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
        >
          {storageError}
        </div>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
              {t('app.name')} <span aria-hidden="true">·</span>{' '}
              {accountDisplayName
                ? `${t('dashboard.welcomeLearner')}, ${accountDisplayName}`
                : t('status.localFirst')}
            </p>
            <h1 className="text-balance text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
              {t('app.mainTitle')}
            </h1>
            <p className="text-base font-medium text-slate-700 dark:text-slate-300">
              {t('dashboard.welcomeHeading')}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t('dashboard.welcomeBody')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={continuePath}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 whitespace-nowrap"
            >
              <span>{t('actions.continueLearning')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/settings"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>{t('actions.openSettings')}</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-label="Learning overview metrics"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {metric.label}
            </div>
            <div className="mt-2 font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {metric.value}
            </div>
            {metric.isXpCard ? (
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-full overflow-hidden rounded bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full bg-amber-500 transition-all"
                    style={{ width: `${levelInfo.percent}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  <span>
                    {levelInfo.xpToNext.toLocaleString()} {t('gamification.xpToNext')} {levelInfo.level + 1} ({levelInfo.nextLevelMinXp.toLocaleString()} XP)
                  </span>
                </div>
                <div className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {t('gamification.activityTypeTopic')}: {topicXp.toLocaleString()} XP · {t('gamification.activityTypeProblem')}: {problemXp.toLocaleString()} XP
                </div>
              </div>
            ) : (
              metric.sub && (
                <div className="mt-2 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {metric.sub}
                </div>
              )
            )}
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <FolderTree
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('dashboard.curriculumPreviewTitle')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t('dashboard.curriculumPreviewDesc')}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {completedCount} {t('dashboard.metrics.topicsUnit')}
          </span>
        </div>

        <div className="mt-5 divide-y divide-slate-200 border-t border-slate-200 text-sm dark:divide-slate-800 dark:border-slate-800">
          <div className="py-3">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {t('dashboard.curriculumRoots.basic')}
            </span>
          </div>
          <div className="py-3 pl-5">
            <div className="font-medium text-slate-800 dark:text-slate-200">
              {t('dashboard.curriculumRoots.lang')}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Choosing a Language · Syntax Basics · Keywords &amp; Identifiers
            </div>
          </div>
          <div className="py-3 pl-5">
            <div className="font-medium text-slate-800 dark:text-slate-200">
              {t('dashboard.curriculumRoots.fundamentals')}
            </div>
            <div className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {t('dashboard.curriculumRoots.items')}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {t('dashboard.foundationTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t('dashboard.foundationSubtitle')}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ROADMAP_PHASES.map((phase) => (
            <div
              key={phase.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t(`dashboard.phases.${phase.id}Title`)}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                    phase.active
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {phase.active ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{t(`dashboard.phases.${phase.id}Status`)}</span>
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t(`dashboard.phases.${phase.id}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
