import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CloudDownload,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { useOnlineStatus } from '../../hooks/useOnlineStatus.js';

export function FirstTimeSetupModal() {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();
  const {
    isLoading,
    meta,
    localDataSummary,
    completeOnboardingStartFresh,
    inspectGitHubAccountForSetup,
    confirmGitHubRestore,
    initializeNewRepoFromSetup,
  } = useDatabase();

  const [step, setStep] = useState('choice'); // 'choice' | 'auth' | 'no_data' | 'review' | 'complete'
  const [tokenInput, setTokenInput] = useState('');
  const [busyAction, setBusyAction] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [connectedUser, setConnectedUser] = useState(null);
  const [inspection, setInspection] = useState(null);
  const [setupSummary, setSetupSummary] = useState(localDataSummary || null);
  const [restoreMode, setRestoreMode] = useState('merge');
  const [restoreResult, setRestoreResult] = useState(null);
  const [showingCompleteSummary, setShowingCompleteSummary] = useState(false);

  if (isLoading || (meta?.onboardingStatus !== 'pending' && !showingCompleteSummary)) {
    return null;
  }

  const handleStartFresh = async () => {
    setBusyAction('fresh');
    setErrorMsg('');
    try {
      await completeOnboardingStartFresh();
    } catch (err) {
      setErrorMsg(err?.message || t('onboarding.genericError'));
    } finally {
      setBusyAction('');
    }
  };

  const handleAuthenticateAndCheck = async (event) => {
    event.preventDefault();
    if (!tokenInput.trim()) return;
    setBusyAction('auth');
    setErrorMsg('');
    try {
      const result = await inspectGitHubAccountForSetup(tokenInput.trim());
      setConnectedUser(result.user);
      setInspection(result.inspection);
      setSetupSummary(result.localSummary);
      setRestoreMode(result.localSummary?.hasLocalData ? 'merge' : 'replace');
      setTokenInput('');

      if (result.inspection?.repoExists && result.inspection?.hasValidData) {
        setStep('review');
      } else {
        setStep('no_data');
      }
    } catch (err) {
      setErrorMsg(err?.message || t('github.connectError'));
    } finally {
      setBusyAction('');
    }
  };

  const handleCreateRepoAndStart = async () => {
    setBusyAction('createRepo');
    setErrorMsg('');
    try {
      await initializeNewRepoFromSetup();
    } catch (err) {
      setErrorMsg(err?.message || t('onboarding.createRepoError'));
    } finally {
      setBusyAction('');
    }
  };

  const handleConfirmRestore = async () => {
    if (!inspection?.repo?.fullName) return;
    setBusyAction('restore');
    setErrorMsg('');
    try {
      const res = await confirmGitHubRestore({
        repoFullName: inspection.repo.fullName,
        mode: setupSummary?.hasLocalData ? restoreMode : 'replace',
        repoMeta: inspection.repo,
      });
      setRestoreResult(res);
      setShowingCompleteSummary(true);
      setStep('complete');
    } catch (err) {
      setErrorMsg(err?.message || t('onboarding.restoreFailedPreserved'));
    } finally {
      setBusyAction('');
    }
  };

  const preview = inspection?.preview;
  const verification = restoreResult?.verification;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div className="my-auto w-full max-w-2xl rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500 font-mono text-sm font-bold text-slate-950"
              aria-hidden="true"
            >
              JS
            </div>
            <div>
              <h2
                id="onboarding-dialog-title"
                className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                {t('onboarding.title')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('onboarding.subtitle')}
              </p>
            </div>
          </div>

          {meta?.deviceId && (
            <div className="text-right">
              <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {t('settings.deviceIdLabel')}
              </div>
              <div className="font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-300">
                {meta.deviceId}
              </div>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-700 dark:text-rose-300"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-medium">{errorMsg}</p>
                {step === 'review' && (
                  <p className="text-[11px] opacity-90">{t('onboarding.localSafeNotice')}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 1: CHOICE */}
          {step === 'choice' && (
            <div className="space-y-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                {t('onboarding.offlineFirstNote')}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={Boolean(busyAction)}
                  onClick={handleStartFresh}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-amber-500/60 hover:bg-amber-50/30 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-amber-500/50 dark:hover:bg-amber-500/5"
                >
                  <div className="space-y-2.5">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-amber-600 dark:border-slate-800 dark:bg-slate-900 dark:text-amber-400">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t('onboarding.startFreshTitle')}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {t('onboarding.startFreshDesc')}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 whitespace-nowrap">
                    <span>
                      {busyAction === 'fresh' ? t('actions.loading') : t('onboarding.startFreshBtn')}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </button>

                <button
                  type="button"
                  disabled={Boolean(busyAction)}
                  onClick={() => {
                    setErrorMsg('');
                    setStep('auth');
                  }}
                  className="group flex flex-col justify-between rounded-xl border border-amber-500/40 bg-amber-50/40 p-5 text-left transition-colors hover:border-amber-500 hover:bg-amber-50/70 disabled:opacity-60 dark:border-amber-500/30 dark:bg-amber-500/5 dark:hover:border-amber-400 dark:hover:bg-amber-500/10"
                >
                  <div className="space-y-2.5">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
                      <CloudDownload className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t('onboarding.restoreGithubTitle')}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {t('onboarding.restoreGithubDesc')}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap">
                    <span>{t('onboarding.restoreGithubBtn')}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: GITHUB AUTH & CHECK */}
          {step === 'auth' && (
            <form onSubmit={handleAuthenticateAndCheck} className="space-y-4">
              {!isOnline && (
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                  {t('github.offlineNotice')}
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="onboarding-github-token"
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <KeyRound className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                    <span>{t('github.tokenLabel')}</span>
                  </label>

                  <a
                    href="https://github.com/settings/tokens/new?scopes=repo&description=JS-Quest"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 hover:underline dark:text-amber-400"
                  >
                    <span>{t('github.createTokenLink')}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {t('onboarding.authHelp')}
                </p>
              </div>

              <input
                id="onboarding-github-token"
                type="password"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder={t('github.tokenPlaceholder')}
                autoComplete="off"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setStep('choice');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('actions.back')}</span>
                </button>

                <button
                  type="submit"
                  disabled={!isOnline || !tokenInput.trim() || busyAction === 'auth'}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {busyAction === 'auth' ? t('onboarding.checkingRepo') : t('onboarding.checkRepoBtn')}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 2B: NO EXISTING VALID DATA FOUND */}
          {step === 'no_data' && (
            <div className="space-y-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <FolderGit2 className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <span>
                    {inspection?.repoExists
                      ? t('onboarding.emptyRepoFoundTitle')
                      : t('onboarding.noRepoFoundTitle')}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {connectedUser?.login ? `@${connectedUser.login} · ` : ''}
                  {inspection?.repoExists
                    ? t('onboarding.emptyRepoFoundDesc')
                    : t('onboarding.noRepoFoundDesc')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleStartFresh}
                  disabled={Boolean(busyAction)}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {t('onboarding.startFreshLocalOnly')}
                </button>

                <button
                  type="button"
                  onClick={handleCreateRepoAndStart}
                  disabled={!isOnline || Boolean(busyAction)}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50 whitespace-nowrap"
                >
                  <span>
                    {busyAction === 'createRepo'
                      ? t('actions.loading')
                      : inspection?.repoExists
                        ? t('onboarding.useRepoAndStartBtn')
                        : t('onboarding.createAndStartBtn')}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: REVIEW & CONFIRM RESTORATION */}
          {step === 'review' && preview && (
            <div className="space-y-4">
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      {t('onboarding.backupFoundLabel')}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                      <span>{preview.fullName}</span>
                      <span className="inline-flex items-center gap-1 font-sans text-xs font-medium text-slate-600 dark:text-slate-400">
                        <Globe className="h-3 w-3" aria-hidden="true" />
                        {t('github.repoVisibilityPublic')}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {preview.learnerDisplayName ? `${preview.learnerDisplayName} · ` : ''}
                      {t('github.lastSyncedLabel')}:{' '}
                      <span className="font-mono tabular-nums">
                        {preview.lastSyncedAt
                          ? new Date(preview.lastSyncedAt).toLocaleString()
                          : t('github.neverSynced')}
                      </span>
                      {preview.remoteVersion > 0 && (
                        <>
                          {' · '}
                          <span className="font-mono tabular-nums">v{preview.remoteVersion}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {preview.htmlUrl && (
                    <a
                      href={preview.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <span>{t('github.openRepo')}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('onboarding.statCompletedTopics')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {preview.completedTopicsCount} / {preview.totalTopicsCount}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('onboarding.statSolvedProblems')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {preview.solvedProblemsCount} / {preview.totalProblemsCount}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('onboarding.statAssessments')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {preview.assessmentHistoryCount}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('onboarding.statPractices')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {preview.practicesCount}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('onboarding.statNotes')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {preview.notesCount}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t('onboarding.statProblemAttempts')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {preview.problemAttemptsCount}
                  </div>
                </div>
              </div>

              {setupSummary?.hasLocalData && (
                <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-200">
                    <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t('onboarding.existingLocalDetectedTitle')}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                    {t('onboarding.existingLocalDetectedDesc')}
                  </p>
                  <div className="grid gap-2 pt-1 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-700 dark:bg-slate-950">
                      <input
                        type="radio"
                        name="onboarding-restore-mode"
                        checked={restoreMode === 'merge'}
                        onChange={() => setRestoreMode('merge')}
                        className="mt-0.5 accent-amber-500"
                      />
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {t('github.confirmMergeBtn')}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {t('onboarding.mergeOptionDesc')}
                        </div>
                      </div>
                    </label>
                    <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-700 dark:bg-slate-950">
                      <input
                        type="radio"
                        name="onboarding-restore-mode"
                        checked={restoreMode === 'replace'}
                        onChange={() => setRestoreMode('replace')}
                        className="mt-0.5 accent-amber-500"
                      />
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {t('github.confirmReplaceBtn')}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {t('onboarding.replaceOptionDesc')}
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={busyAction === 'restore'}
                  onClick={() => {
                    setErrorMsg('');
                    setStep('choice');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('actions.cancel')}</span>
                </button>

                <button
                  type="button"
                  disabled={!isOnline || busyAction === 'restore'}
                  onClick={handleConfirmRestore}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
                >
                  <CloudDownload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {busyAction === 'restore'
                      ? t('onboarding.restoringAndVerifying')
                      : errorMsg
                        ? t('onboarding.retryRestoreBtn')
                        : t('onboarding.confirmRestoreBtn')}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: COMPLETE & VERIFIED */}
          {step === 'complete' && restoreResult && (
            <div className="space-y-4">
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                  <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t('onboarding.restoreCompleteTitle')}</span>
                </div>
                <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
                  {t('onboarding.restoreCompleteDesc')}
                </p>
                {verification && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-[11px] tabular-nums text-emerald-800 dark:text-emerald-200">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('github.verificationPassed')}
                    </span>
                    {verification.shaChecked > 0 && (
                      <span>
                        SHA-1: {verification.shaPassed}/{verification.shaChecked}
                      </span>
                    )}
                    <span>
                      {t('onboarding.manifestCheckLabel')}:{' '}
                      {verification.manifestConsistent ? 'OK' : 'Checked'}
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
                <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">
                    {t('onboarding.statCompletedTopics')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {restoreResult.counts?.completedTopics ?? 0}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">
                    {t('onboarding.statSolvedProblems')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {restoreResult.counts?.solvedProblems ?? 0}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">
                    {t('onboarding.statPractices')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {restoreResult.counts?.practices ?? 0}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">
                    {t('onboarding.statNotes')}
                  </div>
                  <div className="mt-1 font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">
                    {restoreResult.counts?.notes ?? 0}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowingCompleteSummary(false);
                    setRestoreResult(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-amber-400 whitespace-nowrap"
                >
                  <span>{t('onboarding.continueWorkspaceBtn')}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
