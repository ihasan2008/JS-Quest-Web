import {
  AlertTriangle,
  Check,
  Database,
  Download,
  Languages,
  Moon,
  Pencil,
  RotateCcw,
  Sun,
  Upload,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { usePreferences } from '../../app/providers/PreferencesProvider.jsx';
import { useTheme } from '../../app/providers/ThemeProvider.jsx';
import { GitHubSyncSection } from '../../components/settings/GitHubSyncSection.jsx';
import { APP_VERSION_DISPLAY } from '../../config/version.js';

const FONT_SIZE_OPTIONS = [12, 13, 14, 15, 16, 18, 20];

export function SettingsPage() {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const { preferences } = usePreferences();
  const {
    meta,
    profile,
    settings,
    githubPrefs,
    hasGithubSessionToken,
    diagnostics,
    storageError,
    updateProfile,
    updateSettings,
    exportBackup,
    validateBackupFile,
    restoreBackup,
    resetApplication,
  } = useDatabase();

  const fileInputRef = useRef(null);
  const profileInitRef = useRef(false);

  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [githubProfileLink, setGithubProfileLink] = useState('');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileStatus, setProfileStatus] = useState('');

  const [backupMessage, setBackupMessage] = useState(null);
  const [pendingRestore, setPendingRestore] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || '');
      setDateOfBirth(profile.dateOfBirth || '');
      setPhoneNumber(profile.phoneNumber || '');
      setGithubProfileLink(profile.githubProfileLink || '');
      if (!profileInitRef.current) {
        profileInitRef.current = true;
        const hasAnySaved = Boolean(
          profile.fullName?.trim() ||
            profile.dateOfBirth?.trim() ||
            profile.phoneNumber?.trim() ||
            profile.githubProfileLink?.trim()
        );
        setIsEditingProfile(!hasAnySaved);
      }
    }
  }, [profile]);

  const hasSavedProfile = Boolean(
    profile?.fullName?.trim() ||
      profile?.dateOfBirth?.trim() ||
      profile?.phoneNumber?.trim() ||
      profile?.githubProfileLink?.trim()
  );

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    setProfileStatus('');
    try {
      await updateProfile({
        fullName: fullName.trim(),
        dateOfBirth: dateOfBirth.trim(),
        phoneNumber: phoneNumber.trim(),
        githubProfileLink: githubProfileLink.trim(),
      });
      setIsEditingProfile(false);
      setProfileStatus(t('settings.profileSaved'));
      setTimeout(() => setProfileStatus(''), 2500);
    } catch {
      // storageError banner in SettingsPage displays failure details
    }
  };

  const handleCancelProfileEdit = () => {
    setFullName(profile?.fullName || '');
    setDateOfBirth(profile?.dateOfBirth || '');
    setPhoneNumber(profile?.phoneNumber || '');
    setGithubProfileLink(profile?.githubProfileLink || '');
    setIsEditingProfile(false);
  };

  const handleExport = async () => {
    setBackupMessage(null);
    try {
      await exportBackup();
      setBackupMessage({ type: 'success', text: t('backup.exportSuccess') });
    } catch (error) {
      setBackupMessage({ type: 'error', text: error?.message || 'Export failed.' });
    }
  };

  const handleFileChange = async (event) => {
    setBackupMessage(null);
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const result = validateBackupFile(text);
      if (!result.valid) {
        setBackupMessage({
          type: 'error',
          text: t(result.errorKey || 'backup.errors.invalidJson'),
        });
        return;
      }
      setPendingRestore(result);
    } catch {
      setBackupMessage({ type: 'error', text: t('backup.errors.invalidJson') });
    }
  };

  const handleConfirmRestore = async () => {
    if (!pendingRestore?.data) return;
    try {
      await restoreBackup(pendingRestore.data);
      setPendingRestore(null);
      setBackupMessage({ type: 'success', text: t('backup.restoreSuccess') });
    } catch (error) {
      setPendingRestore(null);
      setBackupMessage({ type: 'error', text: error?.message || 'Restore failed.' });
    }
  };

  const handleConfirmReset = async () => {
    try {
      await resetApplication();
      profileInitRef.current = false;
      setIsEditingProfile(true);
      setConfirmResetOpen(false);
      setBackupMessage({ type: 'success', text: t('backup.resetSuccess') });
    } catch (error) {
      setConfirmResetOpen(false);
      setBackupMessage({ type: 'error', text: error?.message || 'Reset failed.' });
    }
  };

  const soundEnabled = settings?.soundEnabled ?? true;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-1.5 border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {t('settings.title')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t('settings.subtitle')}
        </p>
      </header>

      {storageError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
        >
          {storageError}
        </div>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t('settings.appearanceSection')}
        </h2>

        <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
          <div className="flex flex-col gap-4 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                <Languages className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{t('settings.languageLabel')}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t('settings.languageDesc')}
              </p>
            </div>

            <div
              role="group"
              aria-label={t('settings.languageLabel')}
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950 shrink-0"
            >
              <button
                type="button"
                onClick={() => updateSettings({ language: 'en' })}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {t('status.english')}
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ language: 'bn' })}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  language === 'bn'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {t('status.bengali')}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {t('settings.themeLabel')}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t('settings.themeDesc')}
              </p>
            </div>

            <div
              role="group"
              aria-label={t('settings.themeLabel')}
              className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950 shrink-0"
            >
              <button
                type="button"
                onClick={() => updateSettings({ theme: 'dark' })}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  theme === 'dark'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('status.dark')}</span>
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ theme: 'light' })}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  theme === 'light'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('status.light')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t('settings.editorSection')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t('settings.editorDesc')}
          </p>
        </div>

        <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
          <div className="flex flex-col gap-3 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <label
              htmlFor="editor-font-size"
              className="text-sm font-medium text-slate-900 dark:text-slate-100"
            >
              {t('settings.fontSizeLabel')}
            </label>
            <select
              id="editor-font-size"
              value={preferences.editorFontSize}
              onChange={(event) =>
                updateSettings({ editorFontSize: Number(event.target.value) })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-medium text-slate-900 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {FONT_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}px
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {t('settings.autosaveLabel')}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t('settings.autosaveDesc')}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.autoSave}
              onClick={() => updateSettings({ autoSave: !preferences.autoSave })}
              className={`inline-flex items-center rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                preferences.autoSave
                  ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {preferences.autoSave ? t('settings.enabled') : t('settings.disabled')}
            </button>
          </div>

          <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {t('settings.soundLabel')}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t('settings.soundDesc')}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              onClick={() => updateSettings({ soundEnabled: !soundEnabled })}
              className={`inline-flex items-center rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                soundEnabled
                  ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {soundEnabled ? t('settings.enabled') : t('settings.disabled')}
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 font-mono text-sm font-bold text-slate-950"
              aria-hidden="true"
            >
              {(fullName.trim() || githubPrefs?.username || 'JS')
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {fullName.trim() || t('settings.profileSection')}
                </h2>
                {hasGithubSessionToken && githubPrefs?.username && (
                  <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    @{githubPrefs.username}
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {fullName.trim() || phoneNumber.trim() || dateOfBirth.trim() || githubProfileLink.trim()
                  ? `${t('settings.accountActiveDevice')} · ${t('settings.profileDesc')}`
                  : `${t('settings.accountNotSet')} · ${t('settings.profileDesc')}`}
              </p>
            </div>
          </div>

          <User className="hidden h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 sm:block" aria-hidden="true" />
        </div>

        {isEditingProfile ? (
          <form onSubmit={handleSaveProfile} className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="profile-fullname"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t('settings.fullNameLabel')}
              </label>
              <input
                id="profile-fullname"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder={t('settings.fullNamePlaceholder')}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-dob"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t('settings.dobLabel')}
              </label>
              <input
                id="profile-dob"
                type="date"
                value={dateOfBirth}
                onChange={(event) => setDateOfBirth(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-phone"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t('settings.phoneLabel')}
              </label>
              <input
                id="profile-phone"
                type="tel"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                placeholder={t('settings.phonePlaceholder')}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-github"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {t('settings.githubProfileLabel')}
              </label>
              <input
                id="profile-github"
                type="url"
                value={githubProfileLink}
                onChange={(event) => setGithubProfileLink(event.target.value)}
                placeholder={t('settings.githubProfilePlaceholder')}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 sm:col-span-2">
              {hasSavedProfile && (
                <button
                  type="button"
                  onClick={handleCancelProfileEdit}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {t('actions.cancel')}
                </button>
              )}
              <button
                type="submit"
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap"
              >
                {t('actions.save')}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('settings.fullNameLabel')}
              </div>
              <div className="mt-1 truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                {profile?.fullName?.trim() || '—'}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('settings.dobLabel')}
              </div>
              <div className="mt-1 font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                {profile?.dateOfBirth?.trim() || '—'}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('settings.phoneLabel')}
              </div>
              <div className="mt-1 font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                {profile?.phoneNumber?.trim() || '—'}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('settings.githubProfileLabel')}
              </div>
              <div className="mt-1 truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                {profile?.githubProfileLink?.trim() || '—'}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2 sm:col-span-2">
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {profileStatus && (
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profileStatus}</span>
                  </span>
                )}
              </span>

              <button
                type="button"
                onClick={() => {
                  setProfileStatus('');
                  setIsEditingProfile(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Pencil className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{t('actions.edit')}</span>
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-start gap-3">
          <Database className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t('settings.storageSection')}
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {t('settings.storageDesc')}
            </p>
          </div>
        </div>

        {diagnostics && (
          <div className="mt-5 grid grid-cols-2 gap-4 border-y border-slate-200 py-4 text-xs dark:border-slate-800 sm:grid-cols-4">
            <div>
              <div className="text-slate-500 dark:text-slate-400">
                {t('settings.appVersionLabel')}
              </div>
              <div className="mt-1 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {APP_VERSION_DISPLAY}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-slate-400">
                {t('settings.schemaVersion')}
              </div>
              <div className="mt-1 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                v{diagnostics.schemaVersion}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-slate-400">
                {t('settings.persistenceStatus')}
              </div>
              <div className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                {diagnostics.persisted
                  ? t('settings.persistedYes')
                  : t('settings.persistedBestEffort')}
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-slate-500 dark:text-slate-400">
                {t('settings.recordsSummary')}
              </div>
              <div className="mt-1 font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {diagnostics.counts.notes} {t('backup.summary.notes')} ·{' '}
                {diagnostics.counts.snippets} {t('backup.summary.snippets')} ·{' '}
                {diagnostics.counts.bookmarks} {t('backup.summary.bookmarks')}
              </div>
            </div>
            {meta?.deviceId && (
              <div className="col-span-2 sm:col-span-4 border-t border-slate-200 pt-3 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">
                  {t('settings.deviceIdLabel')}
                </span>
                <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-800 dark:text-slate-200">
                  {meta.deviceId}
                </span>
              </div>
            )}
          </div>
        )}

        {backupMessage && (
          <div
            role="status"
            className={`mt-4 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
              backupMessage.type === 'error'
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
            }`}
          >
            {backupMessage.text}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <span>{t('settings.exportBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <span>{t('settings.importBtn')}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-500/20 dark:text-rose-300 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('settings.resetBtn')}</span>
          </button>
        </div>
      </section>

      <GitHubSyncSection />

      {pendingRestore && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="restore-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3
              id="restore-dialog-title"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              {t('backup.restoreTitle')}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {t('backup.restoreWarning')}
            </p>
            <dl className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 text-xs dark:divide-slate-800 dark:border-slate-800">
              <div className="flex justify-between px-3 py-2">
                <dt className="text-slate-500 dark:text-slate-400">{t('backup.summary.notes')}</dt>
                <dd className="font-mono font-semibold tabular-nums">{pendingRestore.summary.notesCount}</dd>
              </div>
              <div className="flex justify-between px-3 py-2">
                <dt className="text-slate-500 dark:text-slate-400">{t('backup.summary.snippets')}</dt>
                <dd className="font-mono font-semibold tabular-nums">{pendingRestore.summary.snippetsCount}</dd>
              </div>
              <div className="flex justify-between px-3 py-2">
                <dt className="text-slate-500 dark:text-slate-400">{t('backup.summary.bookmarks')}</dt>
                <dd className="font-mono font-semibold tabular-nums">{pendingRestore.summary.bookmarksCount}</dd>
              </div>
              <div className="flex justify-between px-3 py-2">
                <dt className="text-slate-500 dark:text-slate-400">{t('backup.summary.lessons')}</dt>
                <dd className="font-mono font-semibold tabular-nums">
                  {pendingRestore.summary.completedLessonsCount}
                </dd>
              </div>
            </dl>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingRestore(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {t('actions.cancel')}
              </button>
              <button
                type="button"
                onClick={handleConfirmRestore}
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400"
              >
                {t('actions.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              <div>
                <h3
                  id="reset-dialog-title"
                  className="text-base font-semibold text-slate-900 dark:text-slate-100"
                >
                  {t('backup.resetTitle')}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {t('backup.resetWarning')}
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {t('actions.cancel')}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
              >
                {t('actions.reset')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
