import {
  Award,
  BookOpen,
  Code2,
  LayoutDashboard,
  Settings,
  Terminal,
  Trophy,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { APP_VERSION_DISPLAY } from '../../config/version.js';

export const NAV_ITEMS = [
  { to: '/', key: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn', key: 'nav.learningPath', icon: BookOpen },
  { to: '/problems', key: 'nav.problemSolving', icon: Code2 },
  { to: '/achievements', key: 'nav.achievements', icon: Trophy },
  { to: '/practice', key: 'nav.practice', icon: Terminal },
  { to: '/certificate', key: 'nav.certificate', icon: Award },
  { to: '/settings', key: 'nav.settings', icon: Settings },
];

export function Sidebar() {
  const { t } = useLanguage();

  return (
    <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white dark:lg:border-slate-800 dark:lg:bg-[#0E1420]">
      <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
        <NavLink to="/" className="block focus-visible:outline-2 focus-visible:outline-amber-500">
          <div className="flex items-center gap-2.5">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt={t('app.name')}
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-lg border border-amber-500/30 object-cover"
            />
            <div className="min-w-0">
              <div className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {t('app.name')}
              </div>
              <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                {t('app.mainTitle')}
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-xs leading-snug text-slate-600 dark:text-slate-400">
            {t('app.subtitle')}
          </p>
        </NavLink>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500/12 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t(item.key)}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-800 space-y-1.5">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {t('app.creator')}
        </p>
        <div className="font-mono text-[11px] font-medium tabular-nums text-slate-400 dark:text-slate-500">
          {APP_VERSION_DISPLAY}
        </div>
      </div>
    </aside>
  );
}
