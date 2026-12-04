import { CloudDownload, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { OfflineIndicator } from '../common/OfflineIndicator.jsx';
import { FirstTimeSetupModal } from '../onboarding/FirstTimeSetupModal.jsx';
import { MobileNav } from './MobileNav.jsx';
import { Sidebar } from './Sidebar.jsx';
import { TopBar } from './TopBar.jsx';

export function AppShell({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { remoteUpdateNotice, dismissRemoteUpdateNotice } = useDatabase();
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden bg-[#F8FAFC] text-slate-900 dark:bg-[#0B0F17] dark:text-slate-100">
      <Sidebar />

      <div className="flex min-w-0 w-full flex-1 flex-col">
        <TopBar
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        />

        <main className="min-w-0 w-full flex-1 overflow-x-hidden px-3.5 py-5 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-8 lg:py-8 lg:pb-10">
          <div className="mx-auto w-full min-w-0 max-w-5xl">
            {remoteUpdateNotice && (
              <div
                role="status"
                className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-900 dark:text-amber-200"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <CloudDownload className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span className="break-words">
                    {t('github.remoteUpdateBanner')}{' '}
                    <span className="font-mono font-semibold">{remoteUpdateNotice.repo}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to="/settings"
                    className="rounded-lg bg-amber-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-amber-400 whitespace-nowrap"
                  >
                    {t('github.reviewInSettingsBtn')}
                  </Link>
                  <button
                    type="button"
                    onClick={dismissRemoteUpdateNotice}
                    aria-label={t('actions.close')}
                    className="rounded-lg p-1 text-amber-800 hover:bg-amber-500/20 dark:text-amber-300"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>

      <MobileNav
        drawerOpen={mobileMenuOpen}
        onCloseDrawer={() => setMobileMenuOpen(false)}
      />

      <OfflineIndicator />
      <FirstTimeSetupModal />
    </div>
  );
}
