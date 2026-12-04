import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Code2,
  Cpu,
  ExternalLink,
  FilePlus2,
  HelpCircle,
  Lightbulb,
  Lock,
  PlayCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { EmbeddedCodeEditor } from '../../components/editor/EmbeddedCodeEditor.jsx';
import {
  computeNodeCompletion,
  findTopicById,
  getBlockingTopicFor,
  getCurrentSequentialTopic,
  getLeafTopicIndex,
  getTopicTitle,
  isBranchUnlocked,
  isLeafTopic,
  isLeafTopicUnlocked,
  LEAF_TOPICS,
} from '../../data/curriculum/curriculumTree.js';
import { getLessonById } from '../../data/curriculum/index.js';
import { runProblemTests } from '../../services/execution/problemTestRunner.js';

export function LessonPage() {
  const { topicId } = useParams();
  const { language, t } = useLanguage();
  const {
    progress,
    bookmarks,
    addBookmark,
    removeBookmark,
    saveNote,
    recordTopicQuizAttempt,
    recordTopicExamAttempt,
    setLastActiveTopic,
  } = useDatabase();

  const data = useMemo(() => getLessonById(topicId), [topicId]);

  const [predictionChoice, setPredictionChoice] = useState(null);
  const [predictionChecked, setPredictionChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizFeedback, setQuizFeedback] = useState(null);

  const [activeExamIdx, setActiveExamIdx] = useState(0);
  const [showExamHint, setShowExamHint] = useState(false);
  const [examResultById, setExamResultById] = useState({});

  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  const completedSet = useMemo(
    () => new Set(progress?.completedLessons || []),
    [progress?.completedLessons]
  );

  const topicState = useMemo(
    () => progress?.topicProgress?.[topicId] || {},
    [progress?.topicProgress, topicId]
  );

  const isUnlocked = useMemo(() => {
    if (!data?.node) return false;
    if (data.isLeaf) {
      return isLeafTopicUnlocked(data.node.id, completedSet);
    }
    return isBranchUnlocked(data.node, completedSet);
  }, [data, completedSet]);

  const blockingInfo = useMemo(() => {
    if (!data?.isLeaf || isUnlocked) return null;
    return getBlockingTopicFor(data.node.id, completedSet);
  }, [data, isUnlocked, completedSet]);

  const activeSequentialTopic = useMemo(
    () => getCurrentSequentialTopic(completedSet),
    [completedSet]
  );

  const currentBookmark = useMemo(
    () => bookmarks.find((b) => b.type === 'topic' && b.targetId === topicId) || null,
    [bookmarks, topicId]
  );

  const lastTrackedTopicRef = useRef(null);
  const quizStartTimeRef = useRef(Date.now());

  useEffect(() => {
    setPredictionChoice(null);
    setPredictionChecked(false);
    setShowHint(false);
    setQuizAnswers({});
    setQuizFeedback(null);
    quizStartTimeRef.current = Date.now();
    setActiveExamIdx(0);
    setShowExamHint(false);
    setExamResultById({});
    setNoteOpen(false);
    setNoteText('');
    setNoteSavedToast(false);
  }, [topicId]);

  useEffect(() => {
    if (data?.isLeaf && isUnlocked && topicId && lastTrackedTopicRef.current !== topicId) {
      lastTrackedTopicRef.current = topicId;
      setLastActiveTopic(topicId).catch(() => {});
    }
  }, [topicId, data?.isLeaf, isUnlocked, setLastActiveTopic]);

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t('learning.lessonNotFound')}
        </p>
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('learning.backToPath')}</span>
        </Link>
      </div>
    );
  }

  const { node, isLeaf, lesson, ancestors, adjacent } = data;
  const title = getTopicTitle(node, language);
  const topicNumber = isLeaf ? getLeafTopicIndex(node.id) + 1 : null;
  const isCompleted = isLeaf
    ? completedSet.has(node.id)
    : computeNodeCompletion(node, completedSet).isCompleted;

  const localized = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[language] || field.en || '';
  };

  if (isLeaf && !isUnlocked) {
    return (
      <div className="mx-auto w-full min-w-0 max-w-2xl space-y-6">
        <Link
          to="/learn"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('learning.backToPath')}</span>
        </Link>

        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                #{topicNumber} / {LEAF_TOPICS.length} · {t('learning.lockedLabel')}
              </p>
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t('learning.lockedTopicTitle')} — {t('learning.lockedTopicDesc')}
              </p>
            </div>
          </div>

          {blockingInfo?.topic && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t('learning.completeFirstHint')}
              </div>
              <div className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                {String(blockingInfo.number).padStart(2, '0')}. {getTopicTitle(blockingInfo.topic, language)}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {activeSequentialTopic && (
              <Link
                to={`/learn/${activeSequentialTopic.id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap"
              >
                <span>{t('learning.continueActiveTopic')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <span>{t('learning.backToPath')}</span>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const handleToggleBookmark = async () => {
    if (currentBookmark) {
      await removeBookmark(currentBookmark.id);
    } else {
      await addBookmark({
        type: 'topic',
        targetId: node.id,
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
      linkedTopicId: node.id,
    });
    setNoteText('');
    setNoteOpen(false);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2500);
  };

  const quizQuestions = lesson?.knowledgeCheck || [];
  const quizAttemptsCount = Number(topicState.quizAttempts) || 0;
  const quizPassCount = Number(topicState.quizPassCount) || 0;
  const bestQuizScore = Number(topicState.bestQuizScore) || 0;
  const isQuizPassed = Boolean(topicState.quizPassed);

  const codeExams = lesson?.codeExams || [];
  const activeExam = codeExams[activeExamIdx] || codeExams[0] || null;
  const passedExamIds = Array.isArray(topicState.passedExamIds) ? topicState.passedExamIds : [];
  const isExamPassed = passedExamIds.length >= 1;
  const examAttemptsCount = Number(topicState.examAttempts) || 0;
  const examPassCount = Number(topicState.examPassCount) || 0;

  const handleSubmitKnowledgeCheck = async (event) => {
    event.preventDefault();
    try {
      const total = quizQuestions.length;
      if (total === 0) return;

      const allAnswered = quizQuestions.every((_, idx) => typeof quizAnswers[idx] === 'number');
      if (!allAnswered) {
        setQuizFeedback({
          submitted: false,
          passed: false,
          message: t('learning.checkAllRequired'),
        });
        return;
      }

      const score = quizQuestions.reduce(
        (acc, q, idx) => (quizAnswers[idx] === q.correctIndex ? acc + 1 : acc),
        0
      );
      const passed = score >= 3;
      const durationMs = Math.max(0, Date.now() - (quizStartTimeRef.current || Date.now()));
      const outcome = await recordTopicQuizAttempt(node.id, { score, total, passed, durationMs });

      const baseMsg = (passed ? t('learning.quizPassedBanner') : t('learning.quizFailedBanner'))
        .replace('{{score}}', String(score))
        .replace('{{total}}', String(total));

      setQuizFeedback({
        submitted: true,
        passed,
        score,
        total,
        newlyCompleted: Boolean(outcome?.newlyCompleted),
        message: outcome?.newlyCompleted
          ? `${baseMsg} ${t('learning.topicUnlockedNextBanner')}`
          : baseMsg,
      });
    } catch (err) {
      setQuizFeedback({
        submitted: false,
        passed: false,
        message: err?.message || 'Unable to save quiz progress.',
      });
    }
  };

  const handleRetryQuiz = () => {
    setQuizAnswers({});
    setQuizFeedback(null);
    quizStartTimeRef.current = Date.now();
  };

  const handleSubmitCodeExam = async (userCode) => {
    if (!activeExam) return;
    const runRes = await runProblemTests(activeExam, userCode, { includeHidden: true });
    const outcome = await recordTopicExamAttempt(node.id, activeExam.id, {
      passed: runRes.passed,
      passedCount: runRes.passedCount,
      totalCount: runRes.totalCount,
      durationMs: runRes.durationMs,
    });
    setExamResultById((prev) => ({
      ...prev,
      [activeExam.id]: {
        ...runRes,
        newlyCompleted: Boolean(outcome?.newlyCompleted),
      },
    }));
  };

  const activeExamRunResult = activeExam ? examResultById[activeExam.id] || null : null;
  const nextTopicUnlocked = Boolean(
    adjacent.next && isLeafTopicUnlocked(adjacent.next.id, completedSet)
  );

  return (
    <div className="mx-auto w-full min-w-0 max-w-4xl space-y-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <Link
          to="/learn"
          className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('learning.title')}</span>
        </Link>
        {ancestors.map((anc) => (
          <span key={anc.id} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <Link
              to={`/learn/${anc.id}`}
              className="hover:text-slate-900 dark:hover:text-slate-100"
            >
              {getTopicTitle(anc, language)}
            </Link>
          </span>
        ))}
      </nav>

      <header className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {topicNumber !== null && (
                <>
                  <span className="font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                    {String(topicNumber).padStart(2, '0')} / {LEAF_TOPICS.length}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                </>
              )}
              <span
                className={`inline-flex items-center gap-1.5 font-medium ${
                  isCompleted
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isCompleted ? t('learning.completed') : t('learning.notStarted')}</span>
              </span>
              {ancestors.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {getTopicTitle(ancestors[ancestors.length - 1], language)}
                  </span>
                </>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              {title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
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
              onChange={(event) => setNoteText(event.target.value)}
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

      {!isLeaf && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t('learning.childTopics')}
            </h2>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {computeNodeCompletion(node, completedSet).completed} /{' '}
              {computeNodeCompletion(node, completedSet).total}
            </span>
          </div>

          <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {node.children.map((child) => {
              const childStats = computeNodeCompletion(child, completedSet);
              const childLeaf = isLeafTopic(child);
              const childUnlocked = childLeaf
                ? isLeafTopicUnlocked(child.id, completedSet)
                : isBranchUnlocked(child, completedSet);

              if (!childUnlocked) {
                return (
                  <div
                    key={child.id}
                    aria-disabled="true"
                    className="flex cursor-not-allowed items-center justify-between gap-4 py-3.5 text-sm opacity-60"
                  >
                    <div className="flex items-center gap-2.5">
                      <Lock className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                      <span className="font-medium text-slate-500 dark:text-slate-400">
                        {getTopicTitle(child, language)}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap">
                      {t('learning.lockedLabel')}
                    </span>
                  </div>
                );
              }

              return (
                <Link
                  key={child.id}
                  to={`/learn/${child.id}`}
                  className="flex items-center justify-between gap-4 py-3.5 text-sm transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                >
                  <div className="flex items-center gap-2.5">
                    {childStats.isCompleted ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4 w-4 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                    )}
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {getTopicTitle(child, language)}
                    </span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {childStats.completed}/{childStats.total}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {isLeaf && lesson && (
        <>
          {(lesson.objectives || (node.prerequisites && node.prerequisites.length > 0)) && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-5">
              {node.prerequisites && node.prerequisites.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t('learning.prerequisites')}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                    {node.prerequisites.map((preId) => {
                      const preNode = findTopicById(preId);
                      if (!preNode) return null;
                      const preDone = completedSet.has(preId);
                      return (
                        <Link
                          key={preId}
                          to={`/learn/${preId}`}
                          className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400"
                        >
                          {preDone ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          )}
                          <span>{getTopicTitle(preNode, language)}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {lesson.objectives && (
                <div className="space-y-2">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {t('learning.objectives')}
                  </h2>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                    {(lesson.objectives[language] || lesson.objectives.en).map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-5">
            <div className="space-y-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('learning.concept')}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {localized(lesson.concept)}
              </p>
            </div>

            <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('learning.explanation')}
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {localized(lesson.explanation)
                  .split(/\n\n+/)
                  .filter(Boolean)
                  .map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
              </div>
            </div>

            {lesson.keyPoints && (
              <div className="space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t('learning.keyPoints')}
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {(lesson.keyPoints[language] || lesson.keyPoints.en || []).map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            )}

            {lesson.commonMistakes && (
              <div className="space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t('learning.commonMistakes')}
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {(lesson.commonMistakes[language] || lesson.commonMistakes.en || []).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {lesson.realWorldUse && (
              <div className="space-y-2 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t('learning.realWorldUse')}
                </h2>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {localized(lesson.realWorldUse)}
                </p>
              </div>
            )}

            {lesson.runtimeNote && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span>{t('learning.runtimeComparison')}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {localized(lesson.runtimeNote)}
                </p>
              </div>
            )}
          </section>

          {lesson.syntax && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('learning.syntax')}
              </h2>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                <code>{lesson.syntax}</code>
              </pre>
            </section>
          )}

          {Array.isArray(lesson.examples) && lesson.examples.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-5">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('learning.examples')}
              </h2>
              {lesson.examples.map((ex, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {localized(ex.title)}
                  </h3>
                  <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                    <code>{ex.code}</code>
                  </pre>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {localized(ex.explanation)}
                  </p>
                </div>
              ))}
            </section>
          )}

          {Array.isArray(lesson.resources) && lesson.resources.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-4">
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t('learning.resourcesTitle')}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {t('learning.resourcesSubtitle')}
                </p>
              </div>

              <div className="divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {lesson.resources.map((res, rIdx) => {
                  const isVideo = res.type === 'video';
                  return (
                    <a
                      key={rIdx}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {isVideo ? (
                          <PlayCircle className="h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" aria-hidden="true" />
                        ) : (
                          <BookOpen className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                        )}
                        <div className="min-w-0">
                          <div className="truncate font-medium text-slate-900 dark:text-slate-100">
                            {localized(res.title)}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {res.source} <span aria-hidden="true">·</span>{' '}
                            {isVideo ? t('learning.videoResource') : t('learning.articleResource')}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 whitespace-nowrap shrink-0">
                        <span>{t('learning.openResource')}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {lesson.outputPrediction && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t('learning.outputPrediction')}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {localized(lesson.outputPrediction.prompt)}
              </p>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                <code>{lesson.outputPrediction.code}</code>
              </pre>

              <div className="grid gap-2 sm:grid-cols-2">
                {lesson.outputPrediction.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPredictionChoice(idx);
                      setPredictionChecked(false);
                    }}
                    className={`rounded-lg border px-3.5 py-2.5 text-left font-mono text-xs transition-colors ${
                      predictionChoice === idx
                        ? 'border-amber-500 bg-amber-500/12 text-slate-900 dark:text-slate-100'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={predictionChoice === null}
                  onClick={() => setPredictionChecked(true)}
                  className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {t('learning.checkPrediction')}
                </button>
              </div>

              {predictionChecked && (
                <div
                  className={`rounded-lg border p-3.5 text-xs ${
                    predictionChoice === lesson.outputPrediction.correctIndex
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-300'
                  }`}
                >
                  <div className="font-semibold">
                    {predictionChoice === lesson.outputPrediction.correctIndex
                      ? t('learning.correctAnswer')
                      : t('learning.incorrectAnswer')}
                  </div>
                  <p className="mt-1 leading-relaxed">
                    {localized(lesson.outputPrediction.explanation)}
                  </p>
                </div>
              )}
            </section>
          )}

          {lesson.guidedPractice && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t('learning.guidedPractice')}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  <span>{showHint ? t('learning.hideHint') : t('learning.showHint')}</span>
                </button>
              </div>

              <h3 className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {localized(lesson.guidedPractice.title)}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {localized(lesson.guidedPractice.instructions)}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('learning.editorPhaseNote')}
              </p>

              <EmbeddedCodeEditor
                draftKey={`lesson:${node.id}:guided`}
                starterCode={lesson.guidedPractice.starterCode}
                height={220}
              />

              {showHint && lesson.guidedPractice.solutionHint && (
                <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300">
                  {localized(lesson.guidedPractice.solutionHint)}
                </p>
              )}
            </section>
          )}

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-5">
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {t('learning.knowledgeCheck')}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('learning.quizPassRequirement')}
                </p>
              </div>

              <div className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                {t('learning.quizAttempts')}: {quizAttemptsCount}{' '}
                <span aria-hidden="true" className="text-slate-400">·</span>{' '}
                {t('learning.quizPassCount')}: {quizPassCount}{' '}
                <span aria-hidden="true" className="text-slate-400">·</span>{' '}
                {t('learning.quizBestScore')}: {bestQuizScore}/{quizQuestions.length}
              </div>
            </div>

            <form onSubmit={handleSubmitKnowledgeCheck} className="space-y-6">
              {quizQuestions.map((q, qIdx) => {
                const opts = q.options[language] || q.options.en;
                const selected = quizAnswers[qIdx];
                const isRevealed = Boolean(quizFeedback?.submitted);
                const isQuestionCorrect = selected === q.correctIndex;

                return (
                  <fieldset key={qIdx} className="space-y-3">
                    <legend className="flex items-start gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="font-mono text-xs tabular-nums text-amber-600 dark:text-amber-400 mt-0.5 shrink-0">
                        {qIdx + 1}.
                      </span>
                      <span>{localized(q.question)}</span>
                    </legend>
                    <div className="space-y-2">
                      {opts.map((opt, optIdx) => {
                        let optionTone =
                          selected === optIdx
                            ? 'border-amber-500 bg-amber-500/10 text-slate-900 dark:text-slate-100'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800';

                        if (isRevealed) {
                          if (optIdx === q.correctIndex) {
                            optionTone =
                              'border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200';
                          } else if (selected === optIdx && optIdx !== q.correctIndex) {
                            optionTone =
                              'border-rose-500/50 bg-rose-500/10 text-rose-900 dark:text-rose-200';
                          }
                        }

                        return (
                          <label
                            key={optIdx}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${optionTone}`}
                          >
                            <input
                              type="radio"
                              name={`quiz-${qIdx}`}
                              checked={selected === optIdx}
                              disabled={isRevealed}
                              onChange={() => {
                                setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
                                setQuizFeedback(null);
                              }}
                              className="accent-amber-500"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                    {isRevealed && (
                      <p
                        className={`text-xs leading-relaxed ${
                          isQuestionCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {localized(q.explanation)}
                      </p>
                    )}
                  </fieldset>
                );
              })}

              {quizFeedback && (
                <div
                  role="status"
                  className={`rounded-lg border p-3.5 text-xs font-medium ${
                    quizFeedback.passed
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-300'
                  }`}
                >
                  {quizFeedback.message}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t('learning.submitQuizBtn')}</span>
                </button>

                {quizFeedback?.submitted && (
                  <button
                    type="button"
                    onClick={handleRetryQuiz}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('learning.retryQuizBtn')}</span>
                  </button>
                )}
              </div>
            </form>
          </section>

          {codeExams.length > 0 && activeExam && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-5">
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {t('learning.codeExamsTitle')}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t('learning.codeExamsSubtitle')}
                  </p>
                </div>

                <div className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                  {t('learning.examsClearedLabel')}: {isExamPassed ? 1 : 0}/{codeExams.length}{' '}
                  <span aria-hidden="true" className="text-slate-400">·</span>{' '}
                  {t('learning.examAttemptsLabel')}: {examAttemptsCount}{' '}
                  <span aria-hidden="true" className="text-slate-400">·</span>{' '}
                  {t('learning.examPassesLabel')}: {examPassCount}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {codeExams.length > 1 ? (
                    codeExams.map((exam, idx) => {
                      const examCleared = passedExamIds.includes(exam.id);
                      const isActive = idx === activeExamIdx;
                      return (
                        <button
                          key={exam.id}
                          type="button"
                          onClick={() => {
                            setActiveExamIdx(idx);
                            setShowExamHint(false);
                          }}
                          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isActive
                              ? 'border-amber-500 bg-amber-500/15 text-slate-900 dark:text-slate-100'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {examCleared ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          )}
                          <span>
                            {t('learning.examTab')} {idx + 1}
                            {examCleared ? ` · ${t('learning.examPassedBadge')}` : ''}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div
                      className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${
                        isExamPassed
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'border-amber-500/40 bg-amber-500/10 text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {isExamPassed ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                      )}
                      <span>
                        {t('learning.examTab')}
                        {isExamPassed ? ` · ${t('learning.examPassedBadge')}` : ''}
                      </span>
                    </div>
                  )}
                </div>

                {activeExam.hint && (
                  <button
                    type="button"
                    onClick={() => setShowExamHint((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                    <span>{showExamHint ? t('learning.hideHint') : t('learning.showHint')}</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {localized(activeExam.title)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {localized(activeExam.prompt)}
                </p>
                {activeExam.mode === 'script' &&
                  activeExam.visibleTests?.[0]?.vars &&
                  Object.keys(activeExam.visibleTests[0].vars).length > 0 && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                      <span className="font-sans font-semibold text-slate-500 dark:text-slate-400">
                        {t('learning.availableInputsLabel')}:{' '}
                      </span>
                      {Object.entries(activeExam.visibleTests[0].vars)
                        .map(([k, v]) => `${k} = ${v === undefined ? 'undefined' : JSON.stringify(v)}`)
                        .join(' · ')}
                    </div>
                  )}
              </div>

              {showExamHint && activeExam.hint && (
                <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300">
                  {localized(activeExam.hint)}
                </p>
              )}

              <EmbeddedCodeEditor
                draftKey={
                  activeExam.mode === 'script'
                    ? `lesson:${node.id}:exam:${activeExam.id}:script`
                    : `lesson:${node.id}:exam:${activeExam.id}`
                }
                starterCode={activeExam.starterCode}
                sampleVars={
                  activeExam.mode === 'script'
                    ? activeExam.sampleVars || activeExam.visibleTests?.[0]?.vars || {}
                    : null
                }
                outputVar={activeExam.outputVar || 'result'}
                height={240}
                onSubmit={handleSubmitCodeExam}
                submitLabel={t('learning.submitExam')}
              />

              {activeExamRunResult && (
                <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <div
                    role="status"
                    className={`flex items-center justify-between gap-2 text-xs font-semibold ${
                      activeExamRunResult.passed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    <span>
                      {activeExamRunResult.passed
                        ? activeExamRunResult.newlyCompleted
                          ? `${t('learning.examPassedBanner')} ${t('learning.topicUnlockedNextBanner')}`
                          : t('learning.examPassedBanner')
                        : t('learning.examFailedBanner')}
                    </span>
                    <span className="font-mono tabular-nums whitespace-nowrap">
                      {activeExamRunResult.passedCount} / {activeExamRunResult.totalCount}
                    </span>
                  </div>

                  {activeExamRunResult.error && (
                    <div className="rounded-md border border-rose-500/40 bg-rose-500/10 p-2.5 font-mono text-xs text-rose-700 dark:text-rose-300">
                      {activeExamRunResult.error.name}: {activeExamRunResult.error.message}
                    </div>
                  )}

                  {Array.isArray(activeExamRunResult.testResults) && activeExamRunResult.testResults.length > 0 && (
                    <div className="space-y-2">
                      {activeExamRunResult.testResults.map((tr) => (
                        <div
                          key={tr.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                            {tr.passed ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            ) : (
                              <XCircle className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
                            )}
                            <span>
                              {tr.hidden ? t('problems.hiddenTest') : t('problems.visibleTest')} #{tr.index}
                            </span>
                            {!tr.hidden && tr.inputDisplay && (
                              <span className="font-mono text-slate-500 dark:text-slate-400">
                                ({tr.inputDisplay})
                              </span>
                            )}
                          </div>
                          {!tr.hidden && !tr.passed && (
                            <div className="font-mono text-[11px] text-rose-600 dark:text-rose-400">
                              {t('problems.expectedLabel')}: {tr.expectedDisplay} · {t('problems.actualLabel')}: {tr.actualDisplay}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t('learning.masteryChecklistTitle')}
              </h2>
              <span
                className={`font-mono text-xs font-semibold tabular-nums ${
                  isCompleted
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {(isQuizPassed ? 1 : 0) + (isExamPassed ? 1 : 0)} / 2
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                  {isQuizPassed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                  <span>{t('learning.quizRequirementLabel')}</span>
                </div>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                  {bestQuizScore}/6
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                  {isExamPassed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                  <span>{t('learning.examRequirementLabel')}</span>
                </div>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                  {isExamPassed ? 1 : 0}/{codeExams.length || 1}
                </span>
              </div>
            </div>
          </section>
        </>
      )}

      {isLeaf && (
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
          {adjacent.prev ? (
            <Link
              to={`/learn/${adjacent.prev.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t('learning.previousLesson')}: {getTopicTitle(adjacent.prev, language)}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {adjacent.next &&
            (nextTopicUnlocked ? (
              <Link
                to={`/learn/${adjacent.next.id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <span>
                  {t('learning.nextLesson')}: {getTopicTitle(adjacent.next, language)}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <div
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
              >
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t('learning.nextLessonLockedHint')}</span>
              </div>
            ))}
        </footer>
      )}
    </div>
  );
}
