import {
  AlertTriangle,
  CheckCircle2,
  CloudDownload,
  CloudUpload,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  History,
  KeyRound,
  Lock,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { useOnlineStatus } from '../../hooks/useOnlineStatus.js';

export function GitHubSyncSection() {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();
  const {
    githubPrefs,
    githubAuthNotice,
    remoteUpdateNotice,
    dismissRemoteUpdateNotice,
    localDataSummary,
    hasGithubSessionToken,
    syncHistory,
    connectGitHubWithToken,
    disconnectGitHub,
    updateGitHubPrefs,
    syncNowWithGitHub,
    pullFromGitHub,
    inspectSelectedRepoForRestore,
    confirmGitHubRestore,
  } = useDatabase();

  const [tokenInput, setTokenInput] = useState('');
  const [busyAction, setBusyAction] = useState('');
  const [statusMessage, setStatusMessage] = useState(null);
  const [conflictDetails, setConflictDetails] = useState(null);
  const [pendingRestoreReview, setPendingRestoreReview] = useState(null);

  const handleConnect = async (event) => {
    event.preventDefault();
    if (!tokenInput.trim()) return;
    setBusyAction('connect');
    setStatusMessage(null);
    setConflictDetails(null);
    setPendingRestoreReview(null);
    try {
      const result = await connectGitHubWithToken(tokenInput.trim());
      setTokenInput('');
      const repoLabel = result.repo?.fullName
        ? result.repo.createdNow
          ? ` · ${t('github.repoCreated')}: ${result.repo.fullName}`
          : ` · ${t('github.repoFound')}: ${result.repo.fullName}`
        : '';

      if (
        result.syncOutcome?.status === 'restore_available' ||
        result.syncOutcome?.status === 'merge_required'
      ) {
        setPendingRestoreReview({
          status: result.syncOutcome.status,
          inspection: result.syncOutcome.inspection,
          localSummary: result.syncOutcome.localSummary,
        });
        setStatusMessage({
          type: 'success',
          text: `${t('github.connectedAs')} @${result.user.login}${repoLabel} — ${t('github.reviewBeforeRestoreHint')}`,
        });
      } else if (result.syncOutcome?.status === 'error') {
        setStatusMessage({
          type: 'error',
          text: result.syncOutcome.error || t('github.connectError'),
        });
      } else {
        setStatusMessage({
          type: 'success',
          text: `${t('github.connectedAs')} @${result.user.login}${repoLabel}`,
        });
      }
    } catch (error) {
      setStatusMessage({
        type: 'error',
        text: error?.message || t('github.connectError'),
      });
    } finally {
      setBusyAction('');
    }
  };

  const handlePushSync = async (forcePush = false) => {
    setBusyAction('push');
    setStatusMessage(null);
    setConflictDetails(null);
    try {
      const res = await syncNowWithGitHub({ forcePush });
      if (res.status === 'conflict') {
        setConflictDetails(res.conflict);
      } else {
        setStatusMessage({
          type: 'success',
          text: `${t('github.syncSuccess')} (${res.updatedCount} ${t('github.filesUpdated')})`,
        });
      }
    } catch (error) {
      setStatusMessage({ type: 'error', text: error?.message || 'Sync failed.' });
    } finally {
      setBusyAction('');
    }
  };

  const handlePull = async () => {
    setBusyAction('pull');
    setStatusMessage(null);
    setConflictDetails(null);
    try {
      const merged = await pullFromGitHub({ mode: 'merge' });
      dismissRemoteUpdateNotice();
      const completedCount =
        merged?.counts?.completedTopics ?? merged?.progress?.completedLessons?.length ?? 0;
      const solvedCount =
        merged?.counts?.solvedProblems ?? merged?.progress?.solvedProblems?.length ?? 0;
      setStatusMessage({
        type: 'success',
        text: `${t('github.pullSuccess')} (${completedCount} · ${solvedCount}) · ${t('github.verificationPassed')}`,
      });
    } catch (error) {
      setStatusMessage({ type: 'error', text: error?.message || 'Pull failed.' });
    } finally {
      setBusyAction('');
    }
  };

  const handleInspectForRestore = async () => {
    if (!selectedRepo) return;
    setBusyAction('inspect');
    setStatusMessage(null);
    setConflictDetails(null);
    try {
      const inspection = await inspectSelectedRepoForRestore(selectedRepo);
      if (!inspection.repoExists || !inspection.hasValidData) {
        setStatusMessage({
          type: 'error',
          text: t('github.noExistingRepoData'),
        });
        return;
      }
      setPendingRestoreReview({
        status: localDataSummary?.hasLocalData ? 'merge_required' : 'restore_available',
        inspection,
        localSummary: localDataSummary,
      });
    } catch (error) {
      setStatusMessage({ type: 'error', text: error?.message || 'Failed to inspect repository.' });
    } finally {
      setBusyAction('');
    }
  };

  const handleConfirmPendingRestore = async (mode) => {
    const repoFullName = pendingRestoreReview?.inspection?.repo?.fullName || selectedRepo;
    if (!repoFullName) return;
    setBusyAction('restoreConfirm');
    setStatusMessage(null);
    try {
      const res = await confirmGitHubRestore({
        repoFullName,
        mode,
        repoMeta: pendingRestoreReview?.inspection?.repo || null,
      });
      setPendingRestoreReview(null);
      setConflictDetails(null);
      dismissRemoteUpdateNotice();
      setStatusMessage({
        type: 'success',
        text: `${t('github.pullSuccess')} (${res.counts.completedTopics} · ${res.counts.solvedProblems}) · ${t('github.verificationPassed')}`,
      });
    } catch (error) {
      setStatusMessage({
        type: 'error',
        text: error?.message || t('onboarding.restoreFailedPreserved'),
      });
    } finally {
      setBusyAction('');
    }
  };

  const handleToggleAutoBackup = async () => {
    const nextValue = githubPrefs?.autoSync === false;
    await updateGitHubPrefs({ autoSync: nextValue });
  };

  const handleDisconnect = async () => {
    setBusyAction('disconnect');
    setStatusMessage(null);
    setConflictDetails(null);
    setPendingRestoreReview(null);
    try {
      await disconnectGitHub();
    } finally {
      setBusyAction('');
    }
  };

  const isExpired =
    githubAuthNotice?.code === 'AUTH_EXPIRED' || githubPrefs?.authStatus === 'expired';
  const isConnected =
    Boolean(hasGithubSessionToken && githubPrefs?.connected) && !isExpired;
  const selectedRepo = githubPrefs?.username
    ? `${githubPrefs.username}/JS-Quest`
    : githubPrefs?.selectedRepo || '';
  const autoSyncEnabled = githubPrefs?.autoSync !== false;

  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900/70 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <GitBranch
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <div className="min-w-0 space-y-1">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t('settings.githubSection')}
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 break-words">
              {t('settings.githubDesc')}
            </p>
          </div>
        </div>

        {githubPrefs?.username && (isConnected || isExpired) && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={
                isConnected
                  ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                  : 'font-semibold text-rose-600 dark:text-rose-400'
              }
            >
              {isConnected ? t('github.sessionActive') : t('github.sessionExpired')}
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <a
              href={githubPrefs.profileUrl || `https://github.com/${githubPrefs.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono font-semibold text-slate-800 hover:text-amber-600 dark:text-slate-200 dark:hover:text-amber-400"
            >
              <span>@{githubPrefs.username}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {!isOnline && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
          {t('github.offlineNotice')}
        </div>
      )}

      {isExpired && (
        <div
          role="alert"
          className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-800 dark:text-rose-200"
        >
          <div className="flex items-start gap-2 font-medium">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{githubAuthNotice?.message || t('github.expiredNotice')}</span>
          </div>
        </div>
      )}

      {statusMessage && (
        <div
          role="status"
          className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium break-words ${
            statusMessage.type === 'error'
              ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {!isConnected ? (
        <form
          onSubmit={handleConnect}
          className="space-y-3.5 border-t border-slate-200 pt-4 dark:border-slate-800"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="github-pat-input"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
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
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {t('github.tokenHelp')}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="github-pat-input"
              type="password"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder={t('github.tokenPlaceholder')}
              autoComplete="off"
              className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <button
              type="submit"
              disabled={!isOnline || !tokenInput.trim() || busyAction === 'connect'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
            >
              <span>
                {busyAction === 'connect' ? t('github.connecting') : t('github.connectBtn')}
              </span>
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <FolderGit2 className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  <span>{t('github.connectedRepoLabel')}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 break-all">
                  <span>{selectedRepo || `${githubPrefs?.username}/JS-Quest`}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-sans font-medium text-slate-600 dark:text-slate-400">
                    <Globe className="h-3 w-3" aria-hidden="true" />
                    {t('github.repoVisibilityPublic')}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t('github.lastSyncedLabel')}:{' '}
                  <span className="font-mono tabular-nums">
                    {githubPrefs?.lastSyncAt
                      ? new Date(githubPrefs.lastSyncAt).toLocaleString()
                      : t('github.neverSynced')}
                  </span>
                  {githubPrefs?.syncMeta && (
                    <>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{t('github.syncVersionLabel')}: </span>
                      <span className="font-mono tabular-nums">
                        v{githubPrefs.syncMeta.localVersion ?? 1}/v{githubPrefs.syncMeta.remoteVersion ?? 0}
                      </span>
                      {Array.isArray(githubPrefs.syncMeta.pendingChanges) &&
                        githubPrefs.syncMeta.pendingChanges.length > 0 && (
                          <>
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                              {githubPrefs.syncMeta.pendingChanges.length}{' '}
                              {t('github.pendingChangesCount')}
                            </span>
                          </>
                        )}
                    </>
                  )}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Learning-Path/ · Problem-Solving/ · Practice/
                </div>
              </div>

              {selectedRepo && (
                <a
                  href={`https://github.com/${selectedRepo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <span>{t('github.openRepo')}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {githubPrefs?.lastSyncStatus === 'error' && githubPrefs?.lastSyncError && (
              <div className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-300 break-words">
                {githubPrefs.lastSyncError}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="min-w-0 space-y-0.5">
                <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  {t('github.autoBackupLabel')}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t('github.autoBackupDesc')}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoSyncEnabled}
                onClick={handleToggleAutoBackup}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  autoSyncEnabled
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {autoSyncEnabled ? t('settings.enabled') : t('settings.disabled')}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={!isOnline || !selectedRepo || Boolean(busyAction)}
                onClick={() => handlePushSync(false)}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
              >
                <CloudUpload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{busyAction === 'push' ? t('github.syncing') : t('github.syncNow')}</span>
              </button>

              <button
                type="button"
                disabled={!isOnline || !selectedRepo || Boolean(busyAction)}
                onClick={handlePull}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <CloudDownload className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                <span>{busyAction === 'pull' ? t('github.pulling') : t('github.pullBtn')}</span>
              </button>

              <button
                type="button"
                disabled={!isOnline || !selectedRepo || Boolean(busyAction)}
                onClick={handleInspectForRestore}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>
                  {busyAction === 'inspect' ? t('onboarding.checkingRepo') : t('github.inspectRestoreBtn')}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleDisconnect}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('github.disconnect')}</span>
            </button>
          </div>

          {remoteUpdateNotice && !pendingRestoreReview && (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200"
            >
              <span>{t('github.remoteUpdateBanner')}</span>
              <button
                type="button"
                onClick={handleInspectForRestore}
                disabled={!isOnline || Boolean(busyAction)}
                className="rounded-md bg-amber-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-amber-400 whitespace-nowrap"
              >
                {t('github.inspectRestoreBtn')}
              </button>
            </div>
          )}

          {pendingRestoreReview?.inspection?.preview && (
            <div
              role="region"
              aria-label={t('github.restoreReviewTitle')}
              className="rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-4 space-y-3 text-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 font-semibold text-emerald-900 dark:text-emerald-200">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{t('github.restoreReviewTitle')}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    {pendingRestoreReview.localSummary?.hasLocalData
                      ? t('onboarding.existingLocalDetectedDesc')
                      : t('github.reviewBeforeRestoreHint')}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  {pendingRestoreReview.inspection.preview.fullName}
                </span>
              </div>

              <div className="grid gap-2 font-mono text-[11px] tabular-nums sm:grid-cols-2">
                {pendingRestoreReview.localSummary?.hasLocalData && (
                  <div className="rounded-md border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                    <div className="font-sans text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                      {t('github.localState')}
                    </div>
                    <div className="mt-1 text-slate-800 dark:text-slate-200">
                      {pendingRestoreReview.localSummary.completedTopicsCount} topics ·{' '}
                      {pendingRestoreReview.localSummary.solvedProblemsCount} problems ·{' '}
                      {pendingRestoreReview.localSummary.practicesCount} practices ·{' '}
                      {pendingRestoreReview.localSummary.notesCount} notes
                    </div>
                  </div>
                )}
                <div
                  className={`rounded-md border border-emerald-500/30 bg-white p-3 dark:bg-slate-950 ${
                    pendingRestoreReview.localSummary?.hasLocalData ? '' : 'sm:col-span-2'
                  }`}
                >
                  <div className="font-sans text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {t('github.remoteState')}
                  </div>
                  <div className="mt-1 text-slate-800 dark:text-slate-200">
                    {pendingRestoreReview.inspection.preview.completedTopicsCount} topics ·{' '}
                    {pendingRestoreReview.inspection.preview.solvedProblemsCount} problems ·{' '}
                    {pendingRestoreReview.inspection.preview.practicesCount} practices ·{' '}
                    {pendingRestoreReview.inspection.preview.notesCount} notes
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {pendingRestoreReview.localSummary?.hasLocalData ? (
                  <>
                    <button
                      type="button"
                      disabled={busyAction === 'restoreConfirm'}
                      onClick={() => handleConfirmPendingRestore('merge')}
                      className="rounded-md bg-amber-500 px-3.5 py-2 font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50 whitespace-nowrap"
                    >
                      {busyAction === 'restoreConfirm'
                        ? t('onboarding.restoringAndVerifying')
                        : t('github.confirmMergeBtn')}
                    </button>
                    <button
                      type="button"
                      disabled={busyAction === 'restoreConfirm'}
                      onClick={() => handleConfirmPendingRestore('replace')}
                      className="rounded-md border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 font-semibold text-rose-700 hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-300 whitespace-nowrap"
                    >
                      {t('github.confirmReplaceBtn')}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={busyAction === 'restoreConfirm'}
                    onClick={() => handleConfirmPendingRestore('replace')}
                    className="rounded-md bg-amber-500 px-3.5 py-2 font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50 whitespace-nowrap"
                  >
                    {busyAction === 'restoreConfirm'
                      ? t('onboarding.restoringAndVerifying')
                      : t('onboarding.confirmRestoreBtn')}
                  </button>
                )}
                <button
                  type="button"
                  disabled={busyAction === 'restoreConfirm'}
                  onClick={() => setPendingRestoreReview(null)}
                  className="rounded-md border border-slate-200 px-3 py-2 font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {t('actions.cancel')}
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
            <Lock className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
            <span>{t('github.repoLockedNote')}</span>
          </div>
        </div>
      )}

      {conflictDetails && (
        <div
          role="alert"
          className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 space-y-3 text-xs"
        >
          <div className="flex items-start gap-2 font-semibold text-amber-900 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('github.conflictTitle')}</span>
          </div>
          <p className="text-amber-800 dark:text-amber-300">{t('github.conflictDesc')}</p>
          <div className="grid gap-2 font-mono text-[11px] sm:grid-cols-2">
            <div className="rounded border border-amber-500/30 bg-white/60 p-2.5 dark:bg-slate-950/60">
              <div className="font-semibold">{t('github.localState')}</div>
              <div className="mt-1">
                {conflictDetails.localSummary.completedLessonsCount} topics ·{' '}
                {conflictDetails.localSummary.solvedProblemsCount} problems
              </div>
            </div>
            <div className="rounded border border-amber-500/30 bg-white/60 p-2.5 dark:bg-slate-950/60">
              <div className="font-semibold">{t('github.remoteState')}</div>
              <div className="mt-1">
                {conflictDetails.remoteSummary.completedLessonsCount} topics ·{' '}
                {conflictDetails.remoteSummary.solvedProblemsCount} problems
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handlePushSync(true)}
              className="rounded-md bg-amber-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-amber-400"
            >
              {t('github.overwriteRemote')}
            </button>
            <button
              type="button"
              onClick={handlePull}
              className="rounded-md border border-amber-500/40 bg-white px-3 py-1.5 font-semibold text-slate-800 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-100"
            >
              {t('github.mergeRemote')}
            </button>
            <button
              type="button"
              onClick={() => setConflictDetails(null)}
              className="rounded-md px-3 py-1.5 font-medium text-slate-600 dark:text-slate-300"
            >
              {t('actions.cancel')}
            </button>
          </div>
        </div>
      )}

      {Array.isArray(syncHistory) && syncHistory.length > 0 && (
        <div className="border-t border-slate-200 pt-4 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
            <History className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>{t('github.historyTitle')}</span>
          </div>
          <div className="divide-y divide-slate-200 text-xs dark:divide-slate-800">
            {syncHistory.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {entry.status === 'success' ? (
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      className="h-3.5 w-3.5 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate font-mono text-slate-800 dark:text-slate-200">
                    {entry.repo}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 break-words">
                    ({entry.action}) — {entry.message}
                  </span>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {new Date(entry.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
