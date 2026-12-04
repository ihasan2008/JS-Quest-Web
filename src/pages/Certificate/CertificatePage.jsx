import {
  Award,
  Check,
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  Lock,
  Pencil,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { CertificatePreviewCard } from '../../components/certificate/CertificatePreviewCard.jsx';
import { LEAF_TOPICS } from '../../data/curriculum/curriculumTree.js';
import { downloadCertificatePdf } from '../../services/certificate/certificatePdf.js';

export function CertificatePage() {
  const { t } = useLanguage();
  const {
    profile,
    progress,
    attempts,
    certificate,
    githubPrefs,
    updateProfile,
    updateCertificateRepoUrl,
    issueCertificate,
  } = useDatabase();

  const [nameInput, setNameInput] = useState('');
  const [repoInput, setRepoInput] = useState('');
  const [isEditingIdentity, setIsEditingIdentity] = useState(false);
  const identityInitRef = useRef(false);
  const [profileFeedback, setProfileFeedback] = useState('');
  const [actionError, setActionError] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const derivedRepoUrl =
    certificate?.repositoryUrl ||
    (githubPrefs?.selectedRepo ? `https://github.com/${githubPrefs.selectedRepo}` : '') ||
    profile?.githubProfileLink ||
    '';

  useEffect(() => {
    setNameInput(profile?.fullName || '');
    if (!identityInitRef.current && profile !== undefined) {
      identityInitRef.current = true;
      setIsEditingIdentity(!String(profile?.fullName || '').trim());
    }
  }, [profile]);

  useEffect(() => {
    setRepoInput(derivedRepoUrl);
  }, [derivedRepoUrl]);

  const completedTopicSet = useMemo(
    () => new Set(Array.isArray(progress?.completedLessons) ? progress.completedLessons : []),
    [progress?.completedLessons]
  );

  const completedTopicsCount = useMemo(
    () => LEAF_TOPICS.filter((topic) => completedTopicSet.has(topic.id)).length,
    [completedTopicSet]
  );
  const totalTopicsCount = LEAF_TOPICS.length;
  const allLessonsCompleted = completedTopicsCount === totalTopicsCount;

  const solvedProblemsCount = useMemo(() => {
    const ids = new Set(Array.isArray(progress?.solvedProblems) ? progress.solvedProblems : []);
    for (const att of attempts || []) {
      if (att?.passed && att?.problemId) ids.add(att.problemId);
    }
    return ids.size;
  }, [progress?.solvedProblems, attempts]);

  const trimmedName = String(profile?.fullName || '').trim();
  const hasLearnerName = trimmedName.length >= 2;
  const canIssue = allLessonsCompleted && hasLearnerName;
  const isIssued = Boolean(certificate?.issued);

  const handleSaveIdentity = async (event) => {
    event.preventDefault();
    setActionError('');
    setProfileFeedback('');
    try {
      await updateProfile({ fullName: nameInput.trim() });
      await updateCertificateRepoUrl(repoInput.trim());
      setIsEditingIdentity(false);
      setProfileFeedback(t('certificate.identitySaved'));
      setTimeout(() => setProfileFeedback(''), 2500);
    } catch (err) {
      setActionError(err?.message || 'Unable to save details.');
    }
  };

  const handleCancelIdentityEdit = () => {
    setNameInput(profile?.fullName || '');
    setRepoInput(derivedRepoUrl);
    setIsEditingIdentity(false);
  };

  const handleIssueAndDownload = async () => {
    setActionError('');
    setIsDownloading(true);
    try {
      let currentCert = certificate;
      if (!isIssued) {
        currentCert = await issueCertificate({ repositoryUrl: repoInput.trim() });
      }
      await downloadCertificatePdf({
        learnerName: trimmedName || nameInput.trim(),
        issueDate: currentCert?.issueDate || new Date().toISOString(),
        topicsCompleted: completedTopicsCount,
        totalTopics: totalTopicsCount,
        solvedProblemsCount,
        repositoryUrl: repoInput.trim() || currentCert?.repositoryUrl || '',
      });
    } catch (err) {
      setActionError(err?.message || 'Unable to generate certificate PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
            {t('app.mainTitle')} <span aria-hidden="true">·</span> {t('app.subtitle')}
          </p>
          <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            {t('certificate.title')}
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {t('certificate.subtitle')}
          </p>
        </div>

        <div className="text-sm font-mono tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
          {completedTopicsCount} / {totalTopicsCount} {t('dashboard.metrics.topicsUnit')}
        </div>
      </header>

      {actionError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
        >
          {actionError}
        </div>
      )}

      {/* Eligibility Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t('certificate.eligibilityTitle')}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t('certificate.eligibilityDesc')}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            {canIssue ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t('certificate.eligibleReady')}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{t('certificate.eligibleLocked')}</span>
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {/* Criterion 1: Curriculum */}
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t('certificate.reqCurriculum')}
              </span>
              {allLessonsCompleted ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              ) : (
                <Circle className="h-4 w-4 text-slate-400" aria-hidden="true" />
              )}
            </div>
            <div className="mt-2 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {completedTopicsCount} / {totalTopicsCount}
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {allLessonsCompleted ? (
                t('certificate.reqMet')
              ) : (
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-1 font-medium text-amber-600 hover:underline dark:text-amber-400"
                >
                  <span>{t('certificate.completeRemainingLessons')}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </Link>
              )}
            </p>
          </div>

          {/* Criterion 2: Learner Full Name */}
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t('certificate.reqProfileName')}
              </span>
              {hasLearnerName ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              ) : (
                <Circle className="h-4 w-4 text-slate-400" aria-hidden="true" />
              )}
            </div>
            <div className="mt-2 truncate text-lg font-semibold text-slate-900 dark:text-slate-100">
              {hasLearnerName ? trimmedName : t('certificate.nameNotSet')}
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {hasLearnerName ? t('certificate.reqMet') : t('certificate.enterNameBelow')}
            </p>
          </div>
        </div>

        {/* Inline Learner Name & Optional GitHub Repo URL */}
        {isEditingIdentity ? (
          <form
            onSubmit={handleSaveIdentity}
            className="mt-6 grid gap-4 border-t border-slate-200 pt-5 dark:border-slate-800 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-5">
              <label
                htmlFor="cert-learner-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t('settings.fullNameLabel')}
              </label>
              <input
                id="cert-learner-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={t('settings.fullNamePlaceholder')}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="cert-repo-url"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                <QrCode className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{t('certificate.repoUrlLabel')}</span>
              </label>
              <input
                id="cert-repo-url"
                type="url"
                value={repoInput}
                onChange={(e) => setRepoInput(e.target.value)}
                placeholder="https://github.com/username/js-quest-progress"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex items-center gap-2 md:col-span-2">
              {trimmedName && (
                <button
                  type="button"
                  onClick={handleCancelIdentityEdit}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {t('actions.cancel')}
                </button>
              )}
              <button
                type="submit"
                className="w-full rounded-lg border border-slate-200 bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white whitespace-nowrap"
              >
                {t('actions.save')}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 dark:border-slate-800 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t('settings.fullNameLabel')}
              </div>
              <div className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {trimmedName || '—'}
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <QrCode className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{t('certificate.repoUrlLabel')}</span>
              </div>
              <div className="mt-1 truncate font-mono text-sm text-slate-900 dark:text-slate-100">
                {derivedRepoUrl || '—'}
              </div>
            </div>

            <div className="flex items-center justify-end md:col-span-2">
              <button
                type="button"
                onClick={() => {
                  setProfileFeedback('');
                  setIsEditingIdentity(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Pencil className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{t('actions.edit')}</span>
              </button>
            </div>

            {profileFeedback && (
              <div className="md:col-span-12 flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{profileFeedback}</span>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Certificate Preview & PDF Export */}
      <section className="space-y-4">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
              <Award className="h-5 w-5 text-amber-500" aria-hidden="true" />
              <span>{t('certificate.previewTitle')}</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {canIssue
                ? t('certificate.readyToExport')
                : t('certificate.lockedHint')}
            </p>
          </div>

          <button
            type="button"
            onClick={handleIssueAndDownload}
            disabled={!canIssue || isDownloading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>
              {isDownloading
                ? t('certificate.generatingPdf')
                : isIssued
                  ? t('certificate.downloadPdf')
                  : t('certificate.issueAndDownload')}
            </span>
          </button>
        </div>

        <CertificatePreviewCard
          learnerName={trimmedName || nameInput.trim()}
          issueDate={certificate?.issueDate || new Date().toISOString()}
          topicsCompleted={completedTopicsCount}
          totalTopics={totalTopicsCount}
          solvedProblemsCount={solvedProblemsCount}
          repositoryUrl={repoInput.trim()}
          isIssued={isIssued}
        />
      </section>
    </div>
  );
}
