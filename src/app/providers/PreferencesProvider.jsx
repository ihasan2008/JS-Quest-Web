import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const PREFS_STORAGE_KEY = 'js_quest_preferences';

const DEFAULT_PREFERENCES = {
  editorFontSize: 14,
  autoSave: true,
};

const PreferencesContext = createContext({
  preferences: DEFAULT_PREFERENCES,
  updatePreferences: () => {},
});

function loadInitialPreferences() {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        editorFontSize:
          typeof parsed.editorFontSize === 'number' &&
          parsed.editorFontSize >= 12 &&
          parsed.editorFontSize <= 22
            ? parsed.editorFontSize
            : DEFAULT_PREFERENCES.editorFontSize,
        autoSave:
          typeof parsed.autoSave === 'boolean'
            ? parsed.autoSave
            : DEFAULT_PREFERENCES.autoSave,
      };
    }
  } catch {
    // Ignore malformed stored preferences
  }
  return DEFAULT_PREFERENCES;
}

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(loadInitialPreferences);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
  }, [preferences]);

  const updatePreferences = useCallback((patch) => {
    setPreferences((prev) => {
      if (!patch || typeof patch !== 'object') return prev;
      const changed = Object.keys(patch).some((key) => prev[key] !== patch[key]);
      return changed ? { ...prev, ...patch } : prev;
    });
  }, []);

  const contextValue = useMemo(
    () => ({ preferences, updatePreferences }),
    [preferences, updatePreferences]
  );

  return (
    <PreferencesContext.Provider value={contextValue}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
