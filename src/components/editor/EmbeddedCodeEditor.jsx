import { javascript } from '@codemirror/lang-javascript';
import { indentUnit, syntaxTree } from '@codemirror/language';
import { Compartment, EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView, keymap } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Copy,
  Info,
  Play,
  RotateCcw,
  Send,
  Terminal,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { usePreferences } from '../../app/providers/PreferencesProvider.jsx';
import { useTheme } from '../../app/providers/ThemeProvider.jsx';
import { runJavaScriptInSandbox } from '../../services/execution/sandboxRunner.js';

const lightEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#FFFFFF',
      color: '#0F172A',
    },
    '.cm-content': {
      caretColor: '#D97706',
    },
    '.cm-gutters': {
      backgroundColor: '#F8FAFC',
      color: '#64748B',
      borderRight: '1px solid #E2E8F0',
    },
    '.cm-activeLine': {
      backgroundColor: 'rgba(241, 245, 249, 0.7)',
    },
    '.cm-activeLineGutter': {
      backgroundColor: '#F1F5F9',
    },
  },
  { dark: false }
);

const darkEditorTheme = [
  oneDark,
  EditorView.theme(
    {
      '&': {
        backgroundColor: '#0B111E',
      },
      '.cm-gutters': {
        backgroundColor: '#0E1525',
        borderRight: '1px solid #1E293B',
      },
    },
    { dark: true }
  ),
];

function createFontTheme(fontSize) {
  return EditorView.theme({
    '&': {
      fontSize: `${fontSize}px`,
      height: '100%',
      width: '100%',
      maxWidth: '100%',
    },
    '.cm-scroller': {
      fontFamily: 'JetBrains Mono, ui-monospace, SFMono-Regular, monospace',
      lineHeight: '1.6',
      paddingTop: '8px',
      paddingBottom: '8px',
    },
  });
}

function collectSyntaxIssues(state) {
  const issues = [];
  const seenLines = new Set();
  syntaxTree(state).iterate({
    enter(node) {
      if (issues.length >= 3) return false;
      if (node.type.isError) {
        const line = state.doc.lineAt(node.from).number;
        if (!seenLines.has(line)) {
          seenLines.add(line);
          issues.push({
            startLineNumber: line,
            message: 'Unexpected syntax token',
          });
        }
      }
    },
  });
  return issues;
}

export function EmbeddedCodeEditor({
  draftKey,
  starterCode = '',
  height = 240,
  onSubmit = null,
  submitLabel = null,
  onCodeChange = null,
  readOnly = false,
  sampleVars = null,
  outputVar = 'result',
}) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { preferences } = usePreferences();
  const { isLoading, progress, saveCodeDraft } = useDatabase();

  const savedDraft = draftKey ? progress?.lessonDrafts?.[draftKey] : undefined;
  const initialCode = typeof savedDraft === 'string' ? savedDraft : starterCode;

  const [code, setCode] = useState(initialCode);
  const [saveState, setSaveState] = useState('idle'); // 'idle' | 'saving' | 'saved'
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [syntaxMarkers, setSyntaxMarkers] = useState([]);

  const editorHostRef = useRef(null);
  const editorViewRef = useRef(null);
  const themeCompartmentRef = useRef(new Compartment());
  const fontCompartmentRef = useRef(new Compartment());
  const readOnlyCompartmentRef = useRef(new Compartment());

  const autosaveTimerRef = useRef(null);
  const syntaxTimerRef = useRef(null);
  const currentDraftKeyRef = useRef(draftKey);
  const hasUserEditedRef = useRef(false);
  const isInternalChangeRef = useRef(false);
  const latestCallbacksRef = useRef({});

  const scheduleAutosave = (nextCode) => {
    if (!draftKey || !preferences.autoSave) return;
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current);
    }
    setSaveState('saving');
    const targetKey = draftKey;
    autosaveTimerRef.current = setTimeout(async () => {
      try {
        await saveCodeDraft(targetKey, nextCode);
        if (currentDraftKeyRef.current === targetKey) {
          setSaveState('saved');
        }
      } catch {
        if (currentDraftKeyRef.current === targetKey) {
          setSaveState('idle');
        }
      }
    }, 500);
  };

  const handleCodeChange = (nextValue) => {
    hasUserEditedRef.current = true;
    const val = nextValue ?? '';
    setCode(val);
    onCodeChange?.(val);
    scheduleAutosave(val);
  };

  latestCallbacksRef.current = { handleCodeChange };

  useEffect(() => {
    if (!editorHostRef.current) return;

    const tabKeymap = keymap.of([
      {
        key: 'Tab',
        run: (view) => {
          view.dispatch(view.state.replaceSelection('  '));
          return true;
        },
      },
    ]);

    const startState = EditorState.create({
      doc: code,
      extensions: [
        basicSetup,
        javascript(),
        indentUnit.of('  '),
        EditorView.lineWrapping,
        tabKeymap,
        EditorView.contentAttributes.of({
          autocapitalize: 'off',
          autocorrect: 'off',
          autocomplete: 'off',
          spellcheck: 'false',
          'data-gramm': 'false',
        }),
        themeCompartmentRef.current.of(theme === 'dark' ? darkEditorTheme : lightEditorTheme),
        fontCompartmentRef.current.of(createFontTheme(preferences.editorFontSize)),
        readOnlyCompartmentRef.current.of(EditorState.readOnly.of(readOnly)),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            isInternalChangeRef.current = true;
            const nextDoc = update.state.doc.toString();
            latestCallbacksRef.current.handleCodeChange(nextDoc);

            if (syntaxTimerRef.current) {
              clearTimeout(syntaxTimerRef.current);
            }
            const nextState = update.state;
            syntaxTimerRef.current = setTimeout(() => {
              setSyntaxMarkers(collectSyntaxIssues(nextState));
            }, 350);
          }
        }),
      ],
    });

    const view = new EditorView({
      state: startState,
      parent: editorHostRef.current,
    });
    editorViewRef.current = view;
    setSyntaxMarkers(collectSyntaxIssues(startState));

    return () => {
      if (syntaxTimerRef.current) {
        clearTimeout(syntaxTimerRef.current);
      }
      view.destroy();
      editorViewRef.current = null;
    };
  }, []);

  useEffect(() => {
    const view = editorViewRef.current;
    if (!view) return;
    view.dispatch({
      effects: themeCompartmentRef.current.reconfigure(
        theme === 'dark' ? darkEditorTheme : lightEditorTheme
      ),
    });
  }, [theme]);

  useEffect(() => {
    const view = editorViewRef.current;
    if (!view) return;
    view.dispatch({
      effects: fontCompartmentRef.current.reconfigure(
        createFontTheme(preferences.editorFontSize)
      ),
    });
  }, [preferences.editorFontSize]);

  useEffect(() => {
    const view = editorViewRef.current;
    if (!view) return;
    view.dispatch({
      effects: readOnlyCompartmentRef.current.reconfigure(EditorState.readOnly.of(readOnly)),
    });
  }, [readOnly]);

  useEffect(() => {
    const view = editorViewRef.current;
    if (!view) return;
    if (isInternalChangeRef.current) {
      isInternalChangeRef.current = false;
      return;
    }
    const currentDoc = view.state.doc.toString();
    if (currentDoc !== code && !view.composing) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: code },
      });
      setSyntaxMarkers(collectSyntaxIssues(view.state));
    }
  }, [code]);

  useEffect(() => {
    currentDraftKeyRef.current = draftKey;
    hasUserEditedRef.current = false;
    const nextSaved = draftKey ? progress?.lessonDrafts?.[draftKey] : undefined;
    const resolved = typeof nextSaved === 'string' ? nextSaved : starterCode;
    setCode(resolved);
    onCodeChange?.(resolved);
    setRunResult(null);
    setSaveState('idle');
    setSyntaxMarkers([]);
  }, [draftKey, starterCode]);

  useEffect(() => {
    if (isLoading || hasUserEditedRef.current || !draftKey) return;
    const nextSaved = progress?.lessonDrafts?.[draftKey];
    if (typeof nextSaved === 'string') {
      setCode(nextSaved);
      onCodeChange?.(nextSaved);
    }
  }, [isLoading, draftKey, progress]);

  useEffect(() => {
    return () => {
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current);
      }
    };
  }, []);

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    try {
      const result = await runJavaScriptInSandbox(code, {
        timeoutMs: 2500,
        sampleVars,
        outputVar,
      });
      setRunResult(result);
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!onSubmit || isRunning) return;
    setIsRunning(true);
    try {
      await onSubmit(code);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = async () => {
    hasUserEditedRef.current = true;
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current);
    }
    isInternalChangeRef.current = false;
    setCode(starterCode);
    onCodeChange?.(starterCode);
    setRunResult(null);
    setSyntaxMarkers([]);
    if (draftKey && preferences.autoSave) {
      await saveCodeDraft(draftKey, starterCode);
      setSaveState('saved');
    } else {
      setSaveState('idle');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
            JavaScript
          </span>
          {draftKey && (
            <>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-slate-500 dark:text-slate-400">
                {!preferences.autoSave
                  ? t('editor.autosaveOff')
                  : saveState === 'saving'
                    ? t('editor.saving')
                    : saveState === 'saved' || typeof savedDraft === 'string'
                      ? t('editor.saved')
                      : t('editor.autosaveOn')}
              </span>
            </>
          )}
          {syntaxMarkers.length > 0 && (
            <>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-rose-600 dark:text-rose-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="font-mono tabular-nums">
                  {syntaxMarkers.length} {t('editor.issues')}
                </span>
              </span>
            </>
          )}
        </div>

        <div className="flex max-w-full flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{copied ? t('actions.copied') : t('actions.copy')}</span>
          </button>

          {!readOnly && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t('actions.reset')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{isRunning ? t('editor.running') : t('editor.run')}</span>
          </button>

          {onSubmit && (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{submitLabel || t('editor.submit')}</span>
            </button>
          )}
        </div>
      </div>

      <div
        ref={editorHostRef}
        style={{ height }}
        className="w-full min-w-0 max-w-full overflow-hidden"
      />

      {syntaxMarkers.length > 0 && (
        <div className="border-t border-rose-500/30 bg-rose-500/8 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
          {syntaxMarkers.slice(0, 3).map((marker, idx) => (
            <div key={idx} className="font-mono break-words">
              Line {marker.startLineNumber}: {marker.message}
            </div>
          ))}
        </div>
      )}

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 font-medium">
            <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t('editor.consoleOutput')}</span>
          </div>
          {runResult && (
            <span className="font-mono tabular-nums">
              {runResult.durationMs} ms
            </span>
          )}
        </div>

        {!runResult ? (
          <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-500">
            {t('editor.readyPrompt')}
          </p>
        ) : (
          <div className="mt-2.5 space-y-1.5 font-mono text-xs">
            {runResult.logs.map((entry, idx) => (
              <div
                key={idx}
                className={`flex min-w-0 items-start gap-2 rounded px-2 py-1 ${
                  entry.level === 'error'
                    ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
                    : entry.level === 'warn'
                      ? 'bg-amber-500/10 text-amber-800 dark:text-amber-300'
                      : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {entry.level === 'error' ? (
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : entry.level === 'warn' ? (
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : entry.level === 'info' ? (
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500" aria-hidden="true" />
                ) : (
                  <span className="select-none text-slate-400">&gt;</span>
                )}
                <pre className="min-w-0 max-w-full flex-1 whitespace-pre-wrap break-words font-mono">
                  {entry.text}
                </pre>
              </div>
            ))}

            {runResult.truncated && (
              <div className="text-amber-700 dark:text-amber-400">
                {t('editor.outputTruncated')}
              </div>
            )}

            {runResult.ok && runResult.logs.length === 0 && !runResult.error && (
              <div className="break-words text-slate-500 dark:text-slate-400">
                {runResult.returnValue !== undefined
                  ? `=> ${runResult.returnValue}`
                  : t('editor.noOutput')}
              </div>
            )}

            {runResult.error && (
              <div className="flex min-w-0 items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-rose-700 dark:text-rose-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div className="min-w-0 break-words">
                  <span className="font-semibold">{runResult.error.name}: </span>
                  <span>{runResult.error.message}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
