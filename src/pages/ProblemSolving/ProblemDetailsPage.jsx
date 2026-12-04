import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  FilePlus2,
  FlaskConical,
  History,
  Lightbulb,
  Lock,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { EmbeddedCodeEditor } from '../../components/editor/EmbeddedCodeEditor.jsx';
import { findTopicById, getTopicTitle } from '../../data/curriculum/curriculumTree.js';
import { getProblemById, getProblemFolderName } from '../../data/problems/problemsData.js';
import { runProblemTests } from '../../services/execution/problemTestRunner.js';

const TIER_TEXT_STYLES = {
  Easy: 'text-emerald-600 dark:text-emerald-400',
  Medium: 'text-amber-600 dark:text-amber-400',
  Hard: 'text-rose-600 dark:text-rose-400',
};

export function ProblemDetailsPage() {
  const { problemId } = useParams();
  const { language, t } = useLanguage();
  const {
    progress,
    attempts,
    bookmarks,
    addBookmark,
    removeBookmark,
    saveNote,
    recordProblemAttempt,
  } = useDatabase();

  const problem = useMemo(() => getProblemById(problemId), [problemId]);

  const currentCodeRef = useRef('');
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testRunResult, setTestRunResult] = useState(null);

  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  useEffect(() => {
    setRevealedHints(0);
    setShowSolution(false);
    setTestRunResult(null);
    setNoteOpen(false);
    setNoteText('');
    setNoteSavedToast(false);
    if (problem) {
      const saved = progress?.lessonDrafts?.[`problem:${problem.id}`];
      currentCodeRef.current = typeof saved === 'string' ? saved : problem.starterCode;
    }
  }, [problemId]);

  const resolvedProblemId = problem?.id || problemId;

  const problemAttempts = useMemo(
    () => (attempts || []).filter((att) => att.problemId === resolvedProblemId),
    [attempts, resolvedProblemId]
  );

  const isSolved = useMemo(() => {
    if ((progress?.solvedProblems || []).includes(resolvedProblemId)) return true;
    return problemAttempts.some((att) => att.passed);
  }, [progress?.solvedProblems, problemAttempts, resolvedProblemId]);

  const currentBookmark = useMemo(
    () => bookmarks.find((b) => b.type === 'problem' && b.targetId === resolvedProblemId) || null,
    [bookmarks, resolvedProblemId]
  );

  if (!problem) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t('problems.notFound')}
        </p>
        <Link
          to="/problems"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('problems.backToList')}</span>
        </Link>
      </div>
    );
  }

  const localized = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[language] || field.en || '';
  };

  const title = localized(problem.title);
  const relatedTopic = problem.linkedTopicId ? findTopicById(problem.linkedTopicId) : null;
  const hintsList = problem.hints?.[language] || problem.hints?.en || [];
  const constraintsList = problem.constraints?.[language] || problem.constraints?.en || [];

  const handleToggleBookmark = async () => {
    if (currentBookmark) {
      await removeBookmark(currentBookmark.id);
    } else {
      await addBookmark({
        type: 'problem',
        targetId: problem.id,
        title,
      });
    }
  };

  const handleSaveNote = async (event) => {
    event.preventDefault();
    if (!noteText.trim()) return;
    await saveNote({
      title,
      content: noteText.trim(),
      linkedProblemId: problem.id,
    });
    setNoteText('');
    setNoteOpen(false);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2500);
  };

  const handleRunVisibleTests = async () => {
    if (isTesting) return;
    setIsTesting(true);
    try {
      const result = await runProblemTests(problem, currentCodeRef.current, {
        includeHidden: false,
      });
      setTestRunResult({ ...result, isSubmission: false });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSubmitTests = async (submittedCode) => {
    const codeToTest = typeof submittedCode === 'string' ? submittedCode : currentCodeRef.current;
    setIsTesting(true);
    try {
      const result = await runProblemTests(problem, codeToTest, {
        includeHidden: true,
      });
      setTestRunResult({ ...result, isSubmission: true });
      await recordProblemAttempt({
        problemId: problem.id,
        code: codeToTest,
        passed: result.passed,
        passedCount: result.passedCount,
        totalCount: result.totalCount,
        durationMs: result.durationMs,
        errorMessage: result.error ? `${result.error.name}: ${result.error.message}` : null,
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="min-w-0 w-full space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/problems"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('problems.backToList')}</span>
        </Link>

        {relatedTopic && (
          <Link
            to={`/learn/${relatedTopic.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {t('problems.relatedLesson')}: {getTopicTitle(relatedTopic, language)}
            </span>
          </Link>
        )}
      </div>

      <div className="grid min-w-0 gap-6 xl:grid-cols-12">
        <div className="min-w-0 space-y-6 xl:col-span-5">
          <header className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                    {problem.permanentId}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      isSolved
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {isSolved ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{isSolved ? t('problems.statusSolved') : t('problems.statusUnsolved')}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className={`font-semibold ${TIER_TEXT_STYLES[problem.difficulty]}`}>
                    {t(`problems.tiers.${problem.difficulty}`)}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {t(`problems.categories.${problem.category}`)}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {problem.xpReward} XP
                  </span>
                </div>

                <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                  {title}
                </h1>
                <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 break-all">
                  Problem-Solving/{getProblemFolderName(problem)}/
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    currentBookmark
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    fill={currentBookmark ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{currentBookmark ? t('learning.bookmarked') : t('learning.bookmarkTopic')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setNoteOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <FilePlus2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>{t('learning.saveStudyNote')}</span>
                </button>
              </div>
            </div>

            {noteSavedToast && (
              <p className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {t('learning.noteSaved')}
              </p>
            )}

            {noteOpen && (
              <form onSubmit={handleSaveNote} className="mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <textarea
                  rows={3}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder={t('notes.noteContentPlaceholder')}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNoteOpen(false)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
                  >
                    {t('actions.cancel')}
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                  >
                    {t('actions.save')}
                  </button>
                </div>
              </form>
            )}
          </header>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-5">
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t('problems.description')}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {localized(problem.description)}
              </p>
            </div>

            {problem.examples?.length > 0 && (
              <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t('problems.examples')}
                </h2>
                <div className="space-y-3">
                  {problem.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="font-mono text-slate-800 dark:text-slate-200">
                        <span className="text-slate-500">{t('problems.inputLabel')}: </span>
                        {ex.inputDisplay}
                      </div>
                      <div className="mt-1 font-mono text-emerald-700 dark:text-emerald-400">
                        <span className="text-slate-500">{t('problems.expectedLabel')}: </span>
                        {ex.outputDisplay}
                      </div>
                      {ex.explanation && (
                        <p className="mt-1.5 text-slate-600 dark:text-slate-400">
                          {localized(ex.explanation)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {constraintsList.length > 0 && (
              <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t('problems.constraints')}
                </h2>
                <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {constraintsList.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {hintsList.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t('problems.hints')}
                  </h2>
                </div>

                {revealedHints < hintsList.length && (
                  <button
                    type="button"
                    onClick={() => setRevealedHints((prev) => Math.min(hintsList.length, prev + 1))}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {t('problems.revealNextHint')} ({revealedHints}/{hintsList.length})
                  </button>
                )}
              </div>

              {revealedHints === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('problems.noHintsRevealed')}
                </p>
              ) : (
                <div className="space-y-2">
                  {hintsList.slice(0, revealedHints).map((hint, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200"
                    >
                      <span className="font-semibold">
                        {t('problems.hintLabel')} {idx + 1}:{' '}
                      </span>
                      <span>{hint}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {isSolved || showSolution ? (
                  <Eye className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t('problems.solutionTitle')}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowSolution((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {showSolution || isSolved ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {showSolution ? t('problems.hideSolution') : t('problems.revealSolution')}
                </span>
              </button>
            </div>

            {!showSolution ? (
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t('problems.solutionLocked')}
              </p>
            ) : (
              <div className="space-y-4">
                <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                  <code>{problem.solution.code}</code>
                </pre>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {localized(problem.solution.explanation)}
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                    <div className="text-slate-500 dark:text-slate-400">
                      {t('problems.timeComplexity')}
                    </div>
                    <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {problem.solution.timeComplexity}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                    <div className="text-slate-500 dark:text-slate-400">
                      {t('problems.spaceComplexity')}
                    </div>
                    <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {problem.solution.spaceComplexity}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-3">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t('problems.attemptsHistory')}
              </h2>
            </div>

            {problemAttempts.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('problems.noAttempts')}
              </p>
            ) : (
              <div className="divide-y divide-slate-200 border-t border-slate-200 text-xs dark:divide-slate-800 dark:border-slate-800">
                {problemAttempts.slice(0, 6).map((att) => (
                  <div key={att.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <div className="flex items-center gap-2">
                      {att.passed ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-500" aria-hidden="true" />
                      )}
                      <span
                        className={
                          att.passed
                            ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                            : 'font-semibold text-rose-600 dark:text-rose-400'
                        }
                      >
                        {att.passed ? t('problems.passed') : t('problems.failed')}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        ({att.passedCount}/{att.totalCount})
                      </span>
                    </div>
                    <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {att.durationMs} ms · {new Date(att.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="min-w-0 space-y-6 xl:col-span-7">
          <EmbeddedCodeEditor
            draftKey={`problem:${problem.id}`}
            starterCode={problem.starterCode}
            height={340}
            onCodeChange={(next) => {
              currentCodeRef.current = next;
            }}
            onSubmit={handleSubmitTests}
            submitLabel={t('problems.submitTests')}
          />

          <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900/70 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t('problems.testResults')}
                </h2>
              </div>

              <button
                type="button"
                disabled={isTesting}
                onClick={handleRunVisibleTests}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>{isTesting ? t('problems.runningTests') : t('problems.runSampleTests')}</span>
              </button>
            </div>

            {!testRunResult ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('editor.readyPrompt')}
              </p>
            ) : (
              <div className="space-y-3">
                <div
                  role="status"
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-xs font-semibold ${
                    testRunResult.passed
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  <span>
                    {testRunResult.passed
                      ? t('problems.allTestsPassed')
                      : t('problems.someTestsFailed')}
                  </span>
                  <span className="font-mono tabular-nums">
                    {testRunResult.passedCount} / {testRunResult.totalCount} · {testRunResult.durationMs} ms
                  </span>
                </div>

                {testRunResult.error && (
                  <div className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 font-mono text-xs text-rose-700 dark:text-rose-300">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-semibold">{testRunResult.error.name}: </span>
                      <span>{testRunResult.error.message}</span>
                    </div>
                  </div>
                )}

                {testRunResult.testResults.length > 0 && (
                  <div className="space-y-2">
                    {testRunResult.testResults.map((tc) => (
                      <div
                        key={tc.id}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                            {tc.passed ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            ) : (
                              <XCircle className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
                            )}
                            <span>
                              {tc.hidden
                                ? `${t('problems.hiddenTest')} #${tc.index}`
                                : `${t('problems.visibleTest')} #${tc.index}${
                                    tc.label ? ` — ${localized(tc.label)}` : ''
                                  }`}
                            </span>
                          </div>
                          <span
                            className={`font-semibold ${
                              tc.passed
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {tc.passed ? t('problems.passed') : t('problems.failed')}
                          </span>
                        </div>

                        {!tc.hidden && (
                          <div className="mt-2 space-y-1 font-mono text-[11px] break-all text-slate-600 dark:text-slate-400">
                            <div>
                              <span>{t('problems.inputLabel')}: </span>
                              <span className="text-slate-800 dark:text-slate-200">{tc.inputDisplay}</span>
                            </div>
                            <div>
                              <span>{t('problems.expectedLabel')}: </span>
                              <span className="text-emerald-700 dark:text-emerald-400">{tc.expectedDisplay}</span>
                            </div>
                            {!tc.passed && (
                              <div>
                                <span>{t('problems.actualLabel')}: </span>
                                <span className="text-rose-600 dark:text-rose-400">
                                  {tc.errorMessage || tc.actualDisplay}
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
