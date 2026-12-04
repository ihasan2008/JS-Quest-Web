import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import {
  DIFFICULTY_TIERS,
  getProblemsStats,
  PROBLEM_CATEGORIES,
  PROBLEMS,
} from '../../data/problems/problemsData.js';

const PAGE_SIZE = 50;

const TIER_TEXT_STYLES = {
  Easy: 'text-emerald-600 dark:text-emerald-400',
  Medium: 'text-amber-600 dark:text-amber-400',
  Hard: 'text-rose-600 dark:text-rose-400',
};

export function ProblemSolvingPage() {
  const { language, t } = useLanguage();
  const { progress, attempts } = useDatabase();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const solvedSet = useMemo(() => {
    const ids = new Set(progress?.solvedProblems || []);
    for (const att of attempts || []) {
      if (att.passed) ids.add(att.problemId);
    }
    return ids;
  }, [progress?.solvedProblems, attempts]);

  const attemptCounts = useMemo(() => {
    const counts = {};
    for (const att of attempts || []) {
      counts[att.problemId] = (counts[att.problemId] || 0) + 1;
    }
    return counts;
  }, [attempts]);

  const stats = useMemo(() => getProblemsStats(solvedSet), [solvedSet]);

  const filteredProblems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROBLEMS.filter((problem) => {
      if (selectedTier !== 'all' && problem.difficulty !== selectedTier) return false;
      if (selectedCategory !== 'all' && problem.category !== selectedCategory) return false;
      const isSolved = solvedSet.has(problem.id);
      if (selectedStatus === 'solved' && !isSolved) return false;
      if (selectedStatus === 'unsolved' && isSolved) return false;
      if (query) {
        const permId = (problem.permanentId || '').toLowerCase();
        const enTitle = problem.title.en.toLowerCase();
        const bnTitle = problem.title.bn.toLowerCase();
        const catLabel = t(`problems.categories.${problem.category}`).toLowerCase();
        if (
          !permId.includes(query) &&
          !enTitle.includes(query) &&
          !bnTitle.includes(query) &&
          !catLabel.includes(query)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedTier, selectedCategory, selectedStatus, solvedSet, t]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedTier, selectedCategory, selectedStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paginatedProblems = filteredProblems.slice(startIdx, startIdx + PAGE_SIZE);
  const percentage = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t('problems.title')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t('problems.subtitle')}
          </p>
        </div>

        <div className="shrink-0 text-left sm:text-right">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('problems.solvedSummary')}
          </div>
          <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {stats.solved} / {stats.total} ({percentage}%)
          </div>
        </div>
      </header>

      <section
        aria-label="Difficulty tier progress"
        className="grid gap-3 sm:grid-cols-3"
      >
        {DIFFICULTY_TIERS.map((tier) => {
          const tierInfo = stats.tierStats[tier];
          const isSelected = selectedTier === tier;
          return (
            <button
              key={tier}
              type="button"
              onClick={() => setSelectedTier(isSelected ? 'all' : tier)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors ${
                isSelected
                  ? 'border-amber-500 bg-amber-500/10'
                  : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:bg-slate-900'
              }`}
            >
              <div>
                <div className={`text-sm font-semibold ${TIER_TEXT_STYLES[tier]}`}>
                  {t(`problems.tiers.${tier}`)}
                </div>
                <div className="mt-0.5 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  +{tier === 'Easy' ? 25 : tier === 'Medium' ? 50 : 100} XP
                </div>
              </div>
              <div className="font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {tierInfo.solved}/{tierInfo.total}
              </div>
            </button>
          );
        })}
      </section>

      <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('problems.searchPlaceholder')}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label={t('problems.allDifficulties')}
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">{t('problems.allDifficulties')}</option>
            {DIFFICULTY_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {t(`problems.tiers.${tier}`)}
              </option>
            ))}
          </select>

          <select
            aria-label={t('problems.allCategories')}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">{t('problems.allCategories')}</option>
            {PROBLEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t(`problems.categories.${cat}`)}
              </option>
            ))}
          </select>

          <select
            aria-label={t('problems.statusAll')}
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">{t('problems.statusAll')}</option>
            <option value="solved">{t('problems.statusSolved')}</option>
            <option value="unsolved">{t('problems.statusUnsolved')}</option>
          </select>
        </div>
      </section>

      {filteredProblems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
          {t('problems.noMatches')}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/70">
            {paginatedProblems.map((problem) => {
              const isSolved = solvedSet.has(problem.id);
              const count = attemptCounts[problem.id] || 0;
              const title = problem.title[language] || problem.title.en;

              return (
                <Link
                  key={problem.id}
                  to={`/problems/${problem.id}`}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    {isSolved ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-600"
                        aria-hidden="true"
                      />
                    )}

                    <div className="min-w-0 space-y-1">
                      <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <span className="mr-2 font-mono text-xs tabular-nums text-amber-600 dark:text-amber-400">
                          {problem.permanentId}
                        </span>
                        {title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className={`font-semibold ${TIER_TEXT_STYLES[problem.difficulty]}`}>
                          {t(`problems.tiers.${problem.difficulty}`)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t(`problems.categories.${problem.category}`)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{problem.xpReward} XP</span>
                        {count > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {count} {t('problems.attemptsCount')}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-amber-600 dark:text-amber-400 sm:self-center shrink-0 whitespace-nowrap">
                    <span>{isSolved ? t('problems.reviewProblem') : t('problems.solveProblem')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Problems pagination"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filteredProblems.length)} / {filteredProblems.length}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('problems.prevPage')}</span>
                </button>

                <span className="px-2 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                  {safePage} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <span>{t('problems.nextPage')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
