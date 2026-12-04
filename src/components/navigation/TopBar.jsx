import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { PWAInstallButton } from '../common/PWAInstallButton.jsx';

const ROUTE_TITLE_KEYS = {
  '/': 'nav.dashboard',
  '/learn': 'nav.learningPath',
  '/problems': 'nav.problemSolving',
  '/achievements': 'nav.achievements',
  '/practice': 'nav.practice',
  '/notes': 'nav.practice',
  '/certificate': 'nav.certificate',
  '/settings': 'nav.settings',
};

export function TopBar({ mobileMenuOpen, onToggleMobileMenu }) {
  const { t } = useLanguage();
  const location = useLocation();

  const baseRoute = `/${location.pathname.split('/')[1] || ''}`;
  const titleKey = ROUTE_TITLE_KEYS[baseRoute] || 'nav.dashboard';

  return (
    <header className="sticky top-0 z-30 flex min-h-[calc(3.5rem+env(safe-area-inset-top))] items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 pt-[env(safe-area-inset-top)] backdrop-blur-sm dark:border-slate-800 dark:bg-[#0B0F17]/95 lg:min-h-[calc(4rem+env(safe-area-inset-top))] lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 lg:hidden whitespace-nowrap shrink-0"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt={t('app.name')}
            referrerPolicy="no-referrer"
            className="h-7 w-7 shrink-0 rounded-md border border-amber-500/30 object-cover"
          />
          <span>{t('app.name')}</span>
        </Link>

        <span className="hidden text-sm font-semibold text-slate-900 dark:text-slate-100 lg:inline whitespace-nowrap truncate">
          {t(titleKey)}
        </span>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <PWAInstallButton />

        <Link
          to="/learn"
          className="hidden sm:inline-flex items-center rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 whitespace-nowrap shrink-0"
        >
          {t('actions.continueLearning')}
        </Link>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.menu')}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
