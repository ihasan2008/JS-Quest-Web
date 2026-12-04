import { WifiOff } from 'lucide-react';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { useOnlineStatus } from '../../hooks/useOnlineStatus.js';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { t } = useLanguage();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 z-40 flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-medium text-amber-800 backdrop-blur-sm dark:border-amber-400/30 dark:bg-slate-900/95 dark:text-amber-300 lg:bottom-4"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t('status.offlineBanner')}</span>
    </div>
  );
}
