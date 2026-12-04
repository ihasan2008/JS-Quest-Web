import { ArrowRight, ChevronsDownUp, ChevronsUpDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../../app/providers/DatabaseProvider.jsx';
import { useLanguage } from '../../app/providers/LanguageProvider.jsx';
import { CurriculumTree } from '../../components/learning/CurriculumTree.jsx';
import {
  CURRICULUM_TREE,
  FLAT_CURRICULUM,
  getCurrentSequentialTopic,
  getTopicTitle,
  isLeafTopic,
  LEAF_TOPICS,
} from '../../data/curriculum/curriculumTree.js';

const DEFAULT_EXPANDED = new Set([
  'basic-programming',
  'programming-language',
  'programming-fundamentals',
  'variable-data-types',
]);

function filterCurriculumTree(nodes, query, language) {
  const q = query.trim().toLowerCase();
  if (!q) return { filtered: nodes, forceExpandIds: null };

  const forceExpandIds = new Set();

  function filterNodes(list) {
    const out = [];
    for (const node of list) {
      const enMatch = node.title.toLowerCase().includes(q);
      const bnMatch = (node.titleBn || '').toLowerCase().includes(q);
      const localMatch = getTopicTitle(node, language).toLowerCase().includes(q);
      const selfMatches = enMatch || bnMatch || localMatch;

      if (isLeafTopic(node)) {
        if (selfMatches) out.push(node);
      } else {
        const matchedChildren = filterNodes(node.children || []);
        if (selfMatches || matchedChildren.length > 0) {
          forceExpandIds.add(node.id);
          out.push({
            ...node,
            children: selfMatches && matchedChildren.length === 0 ? node.children : matchedChildren,
          });
        }
      }
    }
    return out;
  }

  return { filtered: filterNodes(nodes), forceExpandIds };
}

export function LearningPathPage() {
  const { language, t } = useLanguage();
  const { progress, bookmarks, addBookmark, removeBookmark } = useDatabase();

  const [expandedIds, setExpandedIds] = useState(DEFAULT_EXPANDED);
  const [searchQuery, setSearchQuery] = useState('');

  const completedSet = useMemo(
    () => new Set(progress?.completedLessons || []),
    [progress?.completedLessons]
  );

  const bookmarkedMap = useMemo(() => {
    const map = new Map();
    for (const bm of bookmarks) {
      if (bm.type === 'topic') {
        map.set(bm.targetId, bm);
      }
    }
    return map;
  }, [bookmarks]);

  const { filtered: visibleTree, forceExpandIds } = useMemo(
    () => filterCurriculumTree(CURRICULUM_TREE, searchQuery, language),
    [searchQuery, language]
  );

  const effectiveExpanded = forceExpandIds || expandedIds;

  const totalLeaves = LEAF_TOPICS.length;
  const completedCount = LEAF_TOPICS.filter((topic) => completedSet.has(topic.id)).length;
  const percent = totalLeaves > 0 ? Math.round((completedCount / totalLeaves) * 100) : 0;

  const nextRecommendedTopic = useMemo(
    () => getCurrentSequentialTopic(completedSet),
    [completedSet]
  );

  const handleToggleExpand = (nodeId) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  };

  const handleExpandAll = () => {
    const allBranches = FLAT_CURRICULUM.filter((n) => !n.isLeaf).map((n) => n.id);
    setExpandedIds(new Set(allBranches));
  };

  const handleCollapseAll = () => {
    setExpandedIds(new Set(['basic-programming']));
  };

  const handleToggleBookmark = async (node) => {
    const existing = bookmarkedMap.get(node.id);
    if (existing) {
      await removeBookmark(existing.id);
    } else {
      await addBookmark({
        type: 'topic',
        targetId: node.id,
        title: getTopicTitle(node, language),
      });
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t('learning.title')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t('learning.subtitle')}
          </p>
        </div>

        {nextRecommendedTopic && (
          <Link
            to={`/learn/${nextRecommendedTopic.id}`}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
          >
            <span>{t('actions.continueLearning')}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {t('learning.overallProgress')}
          </span>
          <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
            {completedCount} / {totalLeaves} {t('learning.topicsCompleted')} ({percent}%)
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-amber-500 transition-transform duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {t('learning.sequentialRule')}
        </p>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t('learning.searchPlaceholder')}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExpandAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('learning.expandAll')}</span>
          </button>
          <button
            type="button"
            onClick={handleCollapseAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('learning.collapseAll')}</span>
          </button>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/70 sm:p-4">
        {visibleTree.length === 0 ? (
          <p className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {t('learning.noTopicsFound')}
          </p>
        ) : (
          <CurriculumTree
            nodes={visibleTree}
            language={language}
            expandedIds={effectiveExpanded}
            onToggleExpand={handleToggleExpand}
            completedSet={completedSet}
            topicProgress={progress?.topicProgress || {}}
            lockedLabel={t('learning.lockedLabel')}
            bookmarkedMap={bookmarkedMap}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      </section>
    </div>
  );
}
