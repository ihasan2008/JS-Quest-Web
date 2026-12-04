import { DatabaseProvider } from './DatabaseProvider.jsx';
import { LanguageProvider } from './LanguageProvider.jsx';
import { PreferencesProvider } from './PreferencesProvider.jsx';
import { ThemeProvider } from './ThemeProvider.jsx';

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PreferencesProvider>
          <DatabaseProvider>{children}</DatabaseProvider>
        </PreferencesProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
