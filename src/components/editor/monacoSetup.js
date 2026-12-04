import { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import editorWorker from 'monaco-editor/editor/editor.worker?worker';
import tsWorker from 'monaco-editor/language/typescript/ts.worker?worker';

let initialized = false;

export function ensureMonacoConfigured() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  self.MonacoEnvironment = {
    getWorker(_workerId, label) {
      if (label === 'typescript' || label === 'javascript') {
        return new tsWorker();
      }
      return new editorWorker();
    },
  };

  const tsNamespace = monaco.typescript || monaco.languages?.typescript;
  const jsDefaults = tsNamespace?.javascriptDefaults;

  if (jsDefaults) {
    jsDefaults.setDiagnosticsOptions({
      noSemanticValidation: false,
      noSyntaxValidation: false,
    });

    const target =
      tsNamespace?.ScriptTarget?.ESNext ??
      tsNamespace?.ScriptTarget?.Latest ??
      99;

    jsDefaults.setCompilerOptions({
      target,
      allowNonTsExtensions: true,
      allowJs: true,
      checkJs: false,
    });
  }

  loader.config({ monaco });
}
