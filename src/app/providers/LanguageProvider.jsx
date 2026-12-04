import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import bnTranslations from '../../data/translations/bn.json';
import enTranslations from '../../data/translations/en.json';

const LANGUAGE_STORAGE_KEY = 'js_quest_language';

const TRANSLATIONS = {
  en: enTranslations,
  bn: bnTranslations,
};

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

function getInitialLanguage() {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'bn') {
      return stored;
    }
  } catch {
    // Fallback to English if storage is unavailable
  }
  return 'en';
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return acc[part];
    }
    return undefined;
  }, obj);
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const setLanguage = useCallback((nextLanguage) => {
    if (nextLanguage === 'en' || nextLanguage === 'bn') {
      setLanguageState(nextLanguage);
    }
  }, []);

  const t = useCallback(
    (key, fallback) => {
      const currentDict = TRANSLATIONS[language] || TRANSLATIONS.en;
      const value = getNestedValue(currentDict, key);
      if (typeof value === 'string') {
        return value;
      }
      const enValue = getNestedValue(TRANSLATIONS.en, key);
      if (typeof enValue === 'string') {
        return enValue;
      }
      return fallback !== undefined ? fallback : key;
    },
    [language]
  );

  const contextValue = useMemo(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
