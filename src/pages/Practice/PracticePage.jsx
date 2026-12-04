import {
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  CloudUpload,
  Code2,
  Copy,
  Edit3,
  ExternalLink,
  FileText,
  NotebookPen,
  Play,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { EmbeddedCodeEditor } from '../../components/editor/EmbeddedCodeEditor.jsx';
import { formatPracticeFolderName } from '../../services/github/githubService.js';

const NOTE_CATEGORIES = ['Concept', 'Syntax', 'Logic', 'Example', 'Observation', 'Learning'];

const PRACTICE_TEMPLATES = [
  {
    id: 'blank',
    labelKey: 'practice.templates.blank',
    titleEn: 'Custom JS Practice',
    titleBn: 'কাস্টম JS প্র্যাকটিস',
    code: `// Write any JavaScript code here and press Run\nconsole.log("Hello, JS Quest!");\n`,
  },
  {
    id: 'loops',
    labelKey: 'practice.templates.loops',
    titleEn: 'Loops & Conditionals Practice',
    titleBn: 'লুপ ও কন্ডিশনাল প্র্যাকটিস',
    code: `// Practice loops and conditions\nfor (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) {\n    console.log(i + " is even");\n  }\n}\n`,
  },
  {
    id: 'arrays',
    labelKey: 'practice.templates.arrays',
    titleEn: 'Array Methods Practice',
    titleBn: 'অ্যারে মেথড প্র্যাকটিস',
    code: `// Practice map, filter, and reduce\nconst numbers = [2, 5, 8, 11, 14];\nconst doubledEvens = numbers\n  .filter((n) => n % 2 === 0)\n  .map((n) => n * 2);\n\nconsole.log("Doubled evens:", doubledEvens);\n`,
  },
  {
    id: 'functions',
    labelKey: 'practice.templates.functions',
    titleEn: 'Functions & Closures Practice',
    titleBn: 'ফাংশন ও ক্লোজার প্র্যাকটিস',
    code: `// Practice functions and closures\nfunction createCounter(start = 0) {\n  let count = start;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\n\nconst next = createCounter(10);\nconsole.log(next(), next(), next());\n`,
  },
  {
    id: 'objects',
    labelKey: 'practice.templates.objects',
    titleEn: 'Objects & Destructuring Practice',
    titleBn: 'অবজেক্ট ও ডিস্ট্রাকচারিং প্র্যাকটিস',
    code: `// Practice objects and destructuring\nconst learner = {\n  name: "HaSaN",\n  track: "JavaScript",\n  topicsDone: 12,\n};\n\nconst { name, track, topicsDone } = learner;\nconsole.log(\`\${name} · \${track} (\${topicsDone} topics)\`);\n`,
  },
];

export function PracticePage() {
  const { language, t } = useLanguage();
  const {
    notes,
    snippets,
    bookmarks,
    saveNote,
    removeNote,
    saveSnippet,
    renameSnippet,
    removeSnippet,
    removeBookmark,
    githubPrefs,
    hasGithubSessionToken,
    syncNowWithGitHub,
    isLoading,
    storageError,
  } = useDatabase();

  const [activeTab, setActiveTab] = useState('practice');
  const [searchQuery, setSearchQuery] = useState('');

  // Practice Sandbox state
  const [editingPracticeId, setEditingPracticeId] = useState(null);
  const [practiceTitle, setPracticeTitle] = useState('');
  const [practiceDesc, setPracticeDesc] = useState('');
  const [editorDraftKey, setEditorDraftKey] = useState('practice:scratch');
  const [editorStarterCode, setEditorStarterCode] = useState(PRACTICE_TEMPLATES[0].code);
  const latestCodeRef = useRef(PRACTICE_TEMPLATES[0].code);
  const editorSectionRef = useRef(null);

  const [savingPractice, setSavingPractice] = useState(false);
  const [practiceFeedback, setPracticeFeedback] = useState(null);

  // Inline rename state on saved practices
  const [renamingId, setRenamingId] = useState(null);
  const [renameTitleInput, setRenameTitleInput] = useState('');

  // Quick Note inside Practice Lab
  const [quickNoteOpen, setQuickNoteOpen] = useState(false);
  const [quickNoteTitle, setQuickNoteTitle] = useState('');
  const [quickNoteCategory, setQuickNoteCategory] = useState('Learning');
  const [quickNoteContent, setQuickNoteContent] = useState('');
  const [savingQuickNote, setSavingQuickNote] = useState(false);
  const [quickNoteFeedback, setQuickNoteFeedback] = useState(null);

  // Notes tab state
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteFormOpen, setNoteFormOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCategory, setNoteCategory] = useState('Learning');
  const [noteContent, setNoteContent] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [noteTabFeedback, setNoteTabFeedback] = useState(null);

  // GitHub manual sync banner
  const [syncingGithub, setSyncingGithub] = useState(false);
  const [githubBanner, setGithubBanner] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const isGithubConnected = Boolean(
    hasGithubSessionToken && githubPrefs?.connected && githubPrefs?.authStatus !== 'expired'
  );
  const selectedRepo = githubPrefs?.selectedRepo || '';

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPractices = useMemo(() => {
    if (!normalizedQuery) return snippets;
    return snippets.filter(
      (s) =>
        s.title.toLowerCase().includes(normalizedQuery) ||
        (s.description || '').toLowerCase().includes(normalizedQuery) ||
        s.code.toLowerCase().includes(normalizedQuery)
    );
  }, [snippets, normalizedQuery]);

  const filteredNotes = useMemo(() => {
    if (!normalizedQuery) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(normalizedQuery) ||
        n.content.toLowerCase().includes(normalizedQuery)
    );
  }, [notes, normalizedQuery]);

  const filteredBookmarks = useMemo(() => {
    if (!normalizedQuery) return bookmarks;
    return bookmarks.filter(
      (b) =>
        b.title.toLowerCase().includes(normalizedQuery) ||
        b.targetId.toLowerCase().includes(normalizedQuery)
    );
  }, [bookmarks, normalizedQuery]);

  const formatDateTime = (iso) => {
    if (!iso) return '';
    try {
      const dt = new Date(iso);
      if (Number.isNaN(dt.getTime())) return '';
      return dt.toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  const handleSelectTemplate = (tpl) => {
    const nonce = Date.now();
    setEditingPracticeId(null);
    setPracticeTitle(language === 'bn' ? tpl.titleBn : tpl.titleEn);
    setPracticeDesc('');
    setEditorDraftKey(`practice:tpl:${tpl.id}:${nonce}`);
    setEditorStarterCode(tpl.code);
    latestCodeRef.current = tpl.code;
    setPracticeFeedback(null);
  };

  const handleStartFreshPractice = () => {
    const nonce = Date.now();
    setEditingPracticeId(null);
    setPracticeTitle('');
    setPracticeDesc('');
    setEditorDraftKey(`practice:fresh:${nonce}`);
    setEditorStarterCode(PRACTICE_TEMPLATES[0].code);
    latestCodeRef.current = PRACTICE_TEMPLATES[0].code;
    setPracticeFeedback(null);
  };

  const handleLoadPracticeInEditor = (practice) => {
    const nonce = Date.now();
    setEditingPracticeId(practice.id);
    setPracticeTitle(practice.title || '');
    setPracticeDesc(practice.description || '');
    setEditorDraftKey(`practice:item:${practice.id}:${nonce}`);
    setEditorStarterCode(practice.code || '');
    latestCodeRef.current = practice.code || '';
    setPracticeFeedback(null);
    setActiveTab('practice');
    editorSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSavePractice = async (event) => {
    event.preventDefault();
    const codeToSave = String(latestCodeRef.current || '');
    if (!codeToSave.trim()) {
      setPracticeFeedback({
        type: 'error',
        text: t('practice.emptyCodeWarning'),
      });
      return;
    }

    setSavingPractice(true);
    setPracticeFeedback(null);
    try {
      const fallbackTitle = `${t('practice.defaultPracticePrefix')} (${new Date().toLocaleDateString()})`;
      const saved = await saveSnippet({
        id: editingPracticeId,
        title: practiceTitle.trim() || fallbackTitle,
        description: practiceDesc.trim(),
        code: codeToSave,
      });
      setEditingPracticeId(saved.id);
      if (!practiceTitle.trim()) {
        setPracticeTitle(saved.title);
      }

      if (isGithubConnected) {
        try {
          const syncRes = await syncNowWithGitHub({ forcePush: false });
          if (syncRes?.status === 'conflict') {
            setPracticeFeedback({
              type: 'success',
              text: t('practice.savedLocalSyncPending'),
            });
          } else {
            setPracticeFeedback({
              type: 'success',
              text: t('practice.savedAndSynced'),
            });
          }
        } catch {
          setPracticeFeedback({
            type: 'success',
            text: t('practice.savedLocalSyncRetry'),
          });
        }
      } else {
        setPracticeFeedback({
          type: 'success',
          text: t('practice.savedLocallyOnly'),
        });
      }
    } catch (err) {
      setPracticeFeedback({
        type: 'error',
        text: err?.message || t('practice.saveError'),
      });
    } finally {
      setSavingPractice(false);
    }
  };

  const handleSaveQuickNote = async (event) => {
    event.preventDefault();
    if (!quickNoteContent.trim() && !quickNoteTitle.trim()) return;
    setSavingQuickNote(true);
    setQuickNoteFeedback(null);
    try {
      const defaultTitle =
        practiceTitle.trim() ||
        `${t('practice.noteDefaultPrefix')} · ${new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })}`;
      await saveNote({
        title: quickNoteTitle.trim() || defaultTitle,
        category: quickNoteCategory,
        content: quickNoteContent.trim(),
      });
      setQuickNoteTitle('');
      setQuickNoteCategory('Learning');
      setQuickNoteContent('');

      if (isGithubConnected) {
        try {
          await syncNowWithGitHub({ forcePush: false });
          setQuickNoteFeedback({
            type: 'success',
            text: t('practice.noteSavedAndSyncedMd'),
          });
        } catch {
          setQuickNoteFeedback({
            type: 'success',
            text: t('practice.noteSavedLocallyPending'),
          });
        }
      } else {
        setQuickNoteFeedback({
          type: 'success',
          text: t('practice.noteSavedLocally'),
        });
      }
    } catch (err) {
      setQuickNoteFeedback({
        type: 'error',
        text: err?.message || t('practice.saveError'),
      });
    } finally {
      setSavingQuickNote(false);
    }
  };

  const handleConfirmRename = async (event, practiceId) => {
    event.preventDefault();
    const clean = renameTitleInput.trim();
    if (!clean) return;
    await renameSnippet(practiceId, clean);
    if (editingPracticeId === practiceId) {
      setPracticeTitle(clean);
    }
    setRenamingId(null);
    setRenameTitleInput('');
  };

  const openNewNote = () => {
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteCategory('Learning');
    setNoteContent('');
    setNoteFormOpen(true);
    setNoteTabFeedback(null);
  };

  const openEditNote = (note) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteCategory(note.category || 'Learning');
    setNoteContent(note.content);
    setNoteFormOpen(true);
    setNoteTabFeedback(null);
  };

  const handleSaveNote = async (event) => {
    event.preventDefault();
    if (!noteTitle.trim() && !noteContent.trim()) return;
    setSavingNote(true);
    setNoteTabFeedback(null);
    try {
      await saveNote({
        id: editingNoteId,
        title: noteTitle,
        category: noteCategory,
        content: noteContent,
      });
      setNoteFormOpen(false);
      setEditingNoteId(null);
      setNoteTitle('');
      setNoteCategory('Learning');
      setNoteContent('');

      if (isGithubConnected) {
        try {
          await syncNowWithGitHub({ forcePush: false });
          setNoteTabFeedback({
            type: 'success',
            text: t('practice.noteSavedAndSyncedMd'),
          });
        } catch {
          setNoteTabFeedback({
            type: 'success',
            text: t('practice.noteSavedLocallyPending'),
          });
        }
      } else {
        setNoteTabFeedback({
          type: 'success',
          text: t('practice.noteSavedLocally'),
        });
      }
    } catch (err) {
      setNoteTabFeedback({
        type: 'error',
        text: err?.message || t('practice.saveError'),
      });
    } finally {
      setSavingNote(false);
    }
  };

  const handleManualSync = async () => {
    if (!isGithubConnected || syncingGithub) return;
    setSyncingGithub(true);
    setGithubBanner(null);
    try {
      const res = await syncNowWithGitHub({ forcePush: false });
      if (res?.status === 'conflict') {
        setGithubBanner({
          type: 'error',
          text: t('practice.syncConflictNotice'),
        });
      } else {
        setGithubBanner({
          type: 'success',
          text: `${t('practice.githubSyncedBanner')} (${res.updatedCount} ${t('github.filesUpdated')})`,
        });
      }
    } catch (err) {
      setGithubBanner({
        type: 'error',
        text: err?.message || t('github.syncError'),
      });
    } finally {
      setSyncingGithub(false);
    }
  };

  const handleCopyPractice = async (practice) => {
    try {
      await navigator.clipboard.writeText(practice.code);
      setCopiedId(practice.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t('practice.title')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t('practice.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isGithubConnected ? (
            <>
              {selectedRepo && (
                <a
                  href={`https://github.com/${selectedRepo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <span>{selectedRepo}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={handleManualSync}
                disabled={syncingGithub}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/15 disabled:opacity-60 dark:text-emerald-300 whitespace-nowrap"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${syncingGithub ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>
                  {syncingGithub ? t('github.syncing') : t('practice.syncGithubBtn')}
                </span>
              </button>
            </>
          ) : (
            <Link
              to="/settings"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <CloudUpload className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>{t('practice.connectGithubLink')}</span>
            </Link>
          )}
        </div>
      </header>

      {githubBanner && (
        <div
          role="status"
          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
            githubBanner.type === 'error'
              ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          <span>{githubBanner.text}</span>
          {githubBanner.type === 'error' && (
            <Link to="/settings" className="underline font-semibold whitespace-nowrap">
              {t('actions.openSettings')}
            </Link>
          )}
        </div>
      )}

      {storageError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
        >
          {storageError}
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label={t('practice.title')}
          className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'practice'}
            onClick={() => setActiveTab('practice')}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'practice'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('practice.tabs.practice')}</span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {snippets.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'notes'}
            onClick={() => setActiveTab('notes')}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'notes'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('practice.tabs.notes')}</span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {notes.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'bookmarks'}
            onClick={() => setActiveTab('bookmarks')}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'bookmarks'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('practice.tabs.bookmarks')}</span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {bookmarks.length}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {activeTab === 'notes' && (
            <button
              type="button"
              onClick={openNewNote}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t('notes.newNote')}</span>
            </button>
          )}

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t('practice.searchPlaceholder')}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
          {t('status.loading')}
        </div>
      ) : (
        <>
          {activeTab === 'practice' && (
            <div className="space-y-6">
              <section
                ref={editorSectionRef}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70 sm:p-6 space-y-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {editingPracticeId
                        ? t('practice.editingPracticeTitle')
                        : t('practice.sandboxTitle')}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t('practice.sandboxSubtitle')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuickNoteOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        quickNoteOpen
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('practice.quickNoteToggle')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStartFreshPractice}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('practice.newPracticeBtn')}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t('practice.templatesLabel')}:
                  </span>
                  {PRACTICE_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tpl)}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-amber-500/50 hover:text-amber-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-amber-300 whitespace-nowrap"
                    >
                      {t(tpl.labelKey)}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSavePractice} className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={practiceTitle}
                      onChange={(event) => setPracticeTitle(event.target.value)}
                      placeholder={t('practice.practiceTitlePlaceholder')}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <input
                      type="text"
                      value={practiceDesc}
                      onChange={(event) => setPracticeDesc(event.target.value)}
                      placeholder={t('practice.practiceDescPlaceholder')}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>

                  <EmbeddedCodeEditor
                    draftKey={editorDraftKey}
                    starterCode={editorStarterCode}
                    height={280}
                    onCodeChange={(nextVal) => {
                      latestCodeRef.current = nextVal;
                    }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isGithubConnected
                          ? t('practice.githubPathHint')
                          : t('practice.localOnlyHint')}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Practice/{formatPracticeFolderName(practiceTitle || t('practice.defaultPracticePrefix'))}/practice.js
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={savingPractice}
                      className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:opacity-60 whitespace-nowrap"
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {savingPractice
                          ? t('practice.savingBtn')
                          : editingPracticeId
                            ? t('practice.updatePracticeBtn')
                            : t('practice.savePracticeBtn')}
                      </span>
                    </button>
                  </div>

                  {practiceFeedback && (
                    <div
                      role="status"
                      className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                        practiceFeedback.type === 'error'
                          ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                          : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {practiceFeedback.type === 'success' && (
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{practiceFeedback.text}</span>
                    </div>
                  )}
                </form>

                {quickNoteOpen && (
                  <form
                    onSubmit={handleSaveQuickNote}
                    className="space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {t('practice.quickNoteTitle')}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {t('practice.quickNoteSubtitle')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setQuickNoteOpen(false)}
                        aria-label={t('actions.close')}
                        className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={quickNoteTitle}
                        onChange={(event) => setQuickNoteTitle(event.target.value)}
                        placeholder={t('notes.noteTitlePlaceholder')}
                        className="sm:col-span-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                      <select
                        aria-label={t('practice.noteCategoryLabel')}
                        value={quickNoteCategory}
                        onChange={(event) => setQuickNoteCategory(event.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {NOTE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {t(`practice.noteCategories.${cat}`)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      rows={3}
                      value={quickNoteContent}
                      onChange={(event) => setQuickNoteContent(event.target.value)}
                      placeholder={t('notes.noteContentPlaceholder')}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{new Date().toLocaleString()}</span>
                      </span>

                      <button
                        type="submit"
                        disabled={savingQuickNote}
                        className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:opacity-60 whitespace-nowrap"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {savingQuickNote ? t('practice.savingBtn') : t('practice.saveNoteMdBtn')}
                        </span>
                      </button>
                    </div>

                    {quickNoteFeedback && (
                      <div
                        role="status"
                        className={`rounded-lg border px-3.5 py-2 text-xs font-medium ${
                          quickNoteFeedback.type === 'error'
                            ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                            : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {quickNoteFeedback.text}
                      </div>
                    )}
                  </form>
                )}
              </section>

              <section className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {t('practice.savedListTitle')}
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {filteredPractices.length}
                  </span>
                </div>

                {filteredPractices.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/70">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {snippets.length === 0
                        ? t('practice.emptyPractices')
                        : t('notes.noSearchResults')}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredPractices.map((practice) => {
                      const folderName = formatPracticeFolderName(practice.title);
                      const isRenaming = renamingId === practice.id;
                      return (
                        <article
                          key={practice.id}
                          className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1 min-w-0 flex-1">
                              {isRenaming ? (
                                <form
                                  onSubmit={(e) => handleConfirmRename(e, practice.id)}
                                  className="flex flex-wrap items-center gap-2"
                                >
                                  <input
                                    type="text"
                                    value={renameTitleInput}
                                    onChange={(e) => setRenameTitleInput(e.target.value)}
                                    placeholder={t('practice.renamePlaceholder')}
                                    required
                                    autoFocus
                                    className="w-full max-w-xs rounded-lg border border-amber-500 bg-slate-50 px-3 py-1.5 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-amber-500 dark:bg-slate-950 dark:text-slate-100"
                                  />
                                  <button
                                    type="submit"
                                    className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400 whitespace-nowrap"
                                  >
                                    {t('actions.save')}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setRenamingId(null);
                                      setRenameTitleInput('');
                                    }}
                                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300 whitespace-nowrap"
                                  >
                                    {t('actions.cancel')}
                                  </button>
                                </form>
                              ) : (
                                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                                  {practice.title}
                                </h3>
                              )}
                              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 break-all">
                                Practice/{folderName}/
                              </p>
                              {practice.description && (
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  {practice.description}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleLoadPracticeInEditor(practice)}
                                className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 transition-colors hover:bg-amber-500/15 dark:text-amber-300 whitespace-nowrap"
                              >
                                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t('practice.loadInEditor')}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setRenamingId(practice.id);
                                  setRenameTitleInput(practice.title || '');
                                }}
                                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                              >
                                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t('practice.renameBtn')}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleCopyPractice(practice)}
                                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                              >
                                {copiedId === practice.id ? (
                                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                <span>
                                  {copiedId === practice.id ? t('actions.copied') : t('actions.copy')}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => removeSnippet(practice.id)}
                                aria-label={t('actions.delete')}
                                className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <pre className="mt-4 max-h-60 overflow-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                            <code>{practice.code}</code>
                          </pre>

                          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span>JavaScript</span>
                            <span aria-hidden="true">·</span>
                            <span>{t('notes.updated')}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {formatDateTime(practice.updatedAt || practice.createdAt)}
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                {t('practice.notesMdDescription')}
              </div>

              {noteTabFeedback && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                    noteTabFeedback.type === 'error'
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {noteTabFeedback.text}
                </div>
              )}

              {noteFormOpen && (
                <form
                  onSubmit={handleSaveNote}
                  className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {editingNoteId ? t('notes.editNote') : t('notes.newNote')}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setNoteFormOpen(false)}
                      aria-label={t('actions.close')}
                      className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={noteTitle}
                        onChange={(event) => setNoteTitle(event.target.value)}
                        placeholder={t('notes.noteTitlePlaceholder')}
                        required
                        className="sm:col-span-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                      <select
                        aria-label={t('practice.noteCategoryLabel')}
                        value={noteCategory}
                        onChange={(event) => setNoteCategory(event.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {NOTE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {t(`practice.noteCategories.${cat}`)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      rows={5}
                      value={noteContent}
                      onChange={(event) => setNoteContent(event.target.value)}
                      placeholder={t('notes.noteContentPlaceholder')}
                      required
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{new Date().toLocaleString()}</span>
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setNoteFormOpen(false)}
                          className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          {t('actions.cancel')}
                        </button>
                        <button
                          type="submit"
                          disabled={savingNote}
                          className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-60"
                        >
                          {savingNote ? t('practice.savingBtn') : t('actions.save')}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {filteredNotes.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {notes.length === 0 ? t('notes.emptyNotes') : t('notes.noSearchResults')}
                  </p>
                  {notes.length === 0 && !noteFormOpen && (
                    <button
                      type="button"
                      onClick={openNewNote}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>{t('notes.newNote')}</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredNotes.map((note) => (
                    <article
                      key={note.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                            {note.title}
                          </h3>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => openEditNote(note)}
                              aria-label={t('actions.edit')}
                              className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                            >
                              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeNote(note.id)}
                              aria-label={t('actions.delete')}
                              className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {note.content}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <span className="font-semibold text-amber-600 dark:text-amber-400">
                          {t(`practice.noteCategories.${note.category || 'Learning'}`)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatDateTime(note.updatedAt || note.createdAt)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">Practice/Notes.md</span>
                        <span aria-hidden="true">·</span>
                        <span>{t('notes.autoSaved')}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'bookmarks' && (
            <div className="space-y-3">
              {filteredBookmarks.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {bookmarks.length === 0 ? t('notes.emptyBookmarks') : t('notes.noSearchResults')}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/70">
                  {filteredBookmarks.map((bm) => (
                    <div
                      key={bm.id}
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <Link
                          to={bm.type === 'topic' ? `/learn/${bm.targetId}` : `/problems/${bm.targetId}`}
                          className="block truncate text-sm font-semibold text-slate-900 transition-colors hover:text-amber-600 dark:text-slate-100 dark:hover:text-amber-400"
                        >
                          {bm.title}
                        </Link>
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>
                            {bm.type === 'topic' ? t('notes.bookmarkTopic') : t('notes.bookmarkProblem')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatDateTime(bm.createdAt)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeBookmark(bm.id)}
                        aria-label={t('actions.delete')}
                        className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 shrink-0"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
