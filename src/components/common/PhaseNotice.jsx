import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarClock } from 'lucide-react';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';

export function PhaseNotice({ title, subtitle, noticeTitle, noticeBody }) {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1.5 border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
      </header>

      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <CalendarClock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {noticeTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {noticeBody}
            </p>
            <div className="pt-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('nav.dashboard')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
