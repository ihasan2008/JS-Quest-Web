import {
  BookOpen,
  Code2,
  LayoutDashboard,
  Settings,
  Terminal,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { NAV_ITEMS } from './Sidebar.jsx';

const MOBILE_PRIMARY_TABS = [
  { to: '/', key: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn', key: 'nav.learningPath', icon: BookOpen },
  { to: '/problems', key: 'nav.problemSolving', icon: Code2 },
  { to: '/practice', key: 'nav.practice', icon: Terminal },
  { to: '/settings', key: 'nav.settings', icon: Settings },
];

export function MobileNav({ drawerOpen, onCloseDrawer }) {
  const { t } = useLanguage();

  return (
    <>
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseDrawer}
            aria-hidden="true"
          />
          <nav
            aria-label="Mobile navigation drawer"
            className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white p-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] dark:border-slate-800 dark:bg-[#0E1420]"
          >
            <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t('app.mainTitle')}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {t('app.subtitle')}
              </div>
            </div>

            <div className="mt-4 flex-1 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onCloseDrawer}
                    className={({ isActive }) =>
                      `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-amber-500/12 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t(item.key)}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {t('app.creator')}
            </div>
          </nav>
        </div>
      )}

      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex min-h-[calc(3.5rem+env(safe-area-inset-bottom))] items-center justify-around border-t border-slate-200 bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm dark:border-slate-800 dark:bg-[#0E1420]/95 lg:hidden"
      >
        {MOBILE_PRIMARY_TABS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex min-h-11 min-w-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-md px-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="max-w-16 truncate">{t(item.key)}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
