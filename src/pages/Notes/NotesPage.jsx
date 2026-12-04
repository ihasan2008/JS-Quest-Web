import { Bookmark, Check, Code2, Copy, Edit3, FileText, Plus, Search, Trash2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';

export function NotesPage() {
  const { t } = useLanguage();
  const {
    notes,
    snippets,
    bookmarks,
    saveNote,
    removeNote,
    saveSnippet,
    removeSnippet,
    removeBookmark,
    isLoading,
    storageError,
  } = useDatabase();

  const [activeTab, setActiveTab] = useState('notes');
  const [searchQuery, setSearchQuery] = useState('');

  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteFormOpen, setNoteFormOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  const [editingSnippetId, setEditingSnippetId] = useState(null);
  const [snippetFormOpen, setSnippetFormOpen] = useState(false);
  const [snippetTitle, setSnippetTitle] = useState('');
  const [snippetDesc, setSnippetDesc] = useState('');
  const [snippetCode, setSnippetCode] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredNotes = useMemo(() => {
    if (!normalizedQuery) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(normalizedQuery) ||
        n.content.toLowerCase().includes(normalizedQuery)
    );
  }, [notes, normalizedQuery]);

  const filteredSnippets = useMemo(() => {
    if (!normalizedQuery) return snippets;
    return snippets.filter(
      (s) =>
        s.title.toLowerCase().includes(normalizedQuery) ||
        (s.description || '').toLowerCase().includes(normalizedQuery) ||
        s.code.toLowerCase().includes(normalizedQuery)
    );
  }, [snippets, normalizedQuery]);

  const filteredBookmarks = useMemo(() => {
    if (!normalizedQuery) return bookmarks;
    return bookmarks.filter(
      (b) =>
        b.title.toLowerCase().includes(normalizedQuery) ||
        b.targetId.toLowerCase().includes(normalizedQuery)
    );
  }, [bookmarks, normalizedQuery]);

  const openNewNote = () => {
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteContent('');
    setNoteFormOpen(true);
  };

  const openEditNote = (note) => {
    setEditingNoteId(note.id);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setNoteFormOpen(true);
  };

  const handleSaveNote = async (event) => {
    event.preventDefault();
    if (!noteTitle.trim() && !noteContent.trim()) return;
    await saveNote({
      id: editingNoteId,
      title: noteTitle,
      content: noteContent,
    });
    setNoteFormOpen(false);
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteContent('');
  };

  const openNewSnippet = () => {
    setEditingSnippetId(null);
    setSnippetTitle('');
    setSnippetDesc('');
    setSnippetCode('');
    setSnippetFormOpen(true);
  };

  const openEditSnippet = (snippet) => {
    setEditingSnippetId(snippet.id);
    setSnippetTitle(snippet.title);
    setSnippetDesc(snippet.description || '');
    setSnippetCode(snippet.code);
    setSnippetFormOpen(true);
  };

  const handleSaveSnippet = async (event) => {
    event.preventDefault();
    if (!snippetTitle.trim() && !snippetCode.trim()) return;
    await saveSnippet({
      id: editingSnippetId,
      title: snippetTitle,
      description: snippetDesc,
      code: snippetCode,
    });
    setSnippetFormOpen(false);
    setEditingSnippetId(null);
    setSnippetTitle('');
    setSnippetDesc('');
    setSnippetCode('');
  };

  const handleCopySnippet = async (snippet) => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopiedId(snippet.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const formatTimestamp = (iso) => {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t('notes.title')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t('notes.subtitle')}
          </p>
        </div>

        {activeTab === 'notes' && (
          <button
            type="button"
            onClick={openNewNote}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t('notes.newNote')}</span>
          </button>
        )}

        {activeTab === 'snippets' && (
          <button
            type="button"
            onClick={openNewSnippet}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t('notes.newSnippet')}</span>
          </button>
        )}
      </header>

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
          aria-label={t('notes.title')}
          className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
        >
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
            <span>{t('notes.tabs.notes')}</span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {notes.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'snippets'}
            onClick={() => setActiveTab('snippets')}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'snippets'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('notes.tabs.snippets')}</span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {snippets.length}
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
            <span>{t('notes.tabs.bookmarks')}</span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {bookmarks.length}
            </span>
          </button>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t('notes.searchPlaceholder')}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {noteFormOpen && activeTab === 'notes' && (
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
            <input
              type="text"
              value={noteTitle}
              onChange={(event) => setNoteTitle(event.target.value)}
              placeholder={t('notes.noteTitlePlaceholder')}
              required
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <textarea
              rows={5}
              value={noteContent}
              onChange={(event) => setNoteContent(event.target.value)}
              placeholder={t('notes.noteContentPlaceholder')}
              required
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setNoteFormOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {t('actions.cancel')}
              </button>
              <button
                type="submit"
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400"
              >
                {t('actions.save')}
              </button>
            </div>
          </div>
        </form>
      )}

      {snippetFormOpen && activeTab === 'snippets' && (
        <form
          onSubmit={handleSaveSnippet}
          className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {editingSnippetId ? t('notes.editSnippet') : t('notes.newSnippet')}
            </h2>
            <button
              type="button"
              onClick={() => setSnippetFormOpen(false)}
              aria-label={t('actions.close')}
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <input
              type="text"
              value={snippetTitle}
              onChange={(event) => setSnippetTitle(event.target.value)}
              placeholder={t('notes.snippetTitlePlaceholder')}
              required
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <input
              type="text"
              value={snippetDesc}
              onChange={(event) => setSnippetDesc(event.target.value)}
              placeholder={t('notes.snippetDescPlaceholder')}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <textarea
              rows={7}
              value={snippetCode}
              onChange={(event) => setSnippetCode(event.target.value)}
              placeholder={t('notes.snippetCodePlaceholder')}
              required
              spellCheck={false}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSnippetFormOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {t('actions.cancel')}
              </button>
              <button
                type="submit"
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400"
              >
                {t('actions.save')}
              </button>
            </div>
          </div>
        </form>
      )}

      {isLoading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
          {t('status.loading')}
        </div>
      ) : (
        <>
          {activeTab === 'notes' && (
            <div className="space-y-4">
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

                      <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <span>{t('notes.updated')}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatTimestamp(note.updatedAt)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t('notes.autoSaved')}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'snippets' && (
            <div className="space-y-4">
              {filteredSnippets.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {snippets.length === 0 ? t('notes.emptySnippets') : t('notes.noSearchResults')}
                  </p>
                  {snippets.length === 0 && !snippetFormOpen && (
                    <button
                      type="button"
                      onClick={openNewSnippet}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>{t('notes.newSnippet')}</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredSnippets.map((snippet) => (
                    <article
                      key={snippet.id}
                      className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                            {snippet.title}
                          </h3>
                          {snippet.description && (
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              {snippet.description}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopySnippet(snippet)}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            {copiedId === snippet.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {copiedId === snippet.id ? t('actions.copied') : t('actions.copy')}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditSnippet(snippet)}
                            aria-label={t('actions.edit')}
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeSnippet(snippet.id)}
                            aria-label={t('actions.delete')}
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                        <code>{snippet.code}</code>
                      </pre>

                      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>JavaScript</span>
                        <span aria-hidden="true">·</span>
                        <span>{t('notes.updated')}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatTimestamp(snippet.updatedAt)}
                        </span>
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
                            {formatTimestamp(bm.createdAt)}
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
