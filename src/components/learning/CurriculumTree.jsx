import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Folder,
  FolderOpen,
  Lock,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  computeNodeCompletion,
  getLeafTopicIndex,
  getTopicTitle,
  isLeafTopic,
  isLeafTopicUnlocked,
} from '../../data/curriculum/curriculumTree.js';

function TreeNode({
  node,
  depth,
  language,
  expandedIds,
  onToggleExpand,
  completedSet,
  topicProgress,
  lockedLabel,
  bookmarkedMap,
  onToggleBookmark,
}) {
  const leaf = isLeafTopic(node);
  const isExpanded = expandedIds.has(node.id);
  const title = getTopicTitle(node, language);
  const stats = computeNodeCompletion(node, completedSet);
  const isBookmarked = bookmarkedMap.has(node.id);

  if (leaf) {
    const isDone = completedSet.has(node.id);
    const unlocked = isLeafTopicUnlocked(node.id, completedSet);
    const topicNum = getLeafTopicIndex(node.id) + 1;
    const tState = topicProgress?.[node.id];
    const hasActivity =
      tState && ((tState.quizAttempts || 0) > 0 || (tState.examAttempts || 0) > 0);

    return (
      <div
        className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 transition-colors ${
          unlocked
            ? 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
            : 'opacity-65'
        }`}
        style={{ paddingLeft: `${depth * 20 + 12}px` }}
      >
        {unlocked ? (
          <Link
            to={`/learn/${node.id}`}
            className="flex min-w-0 flex-1 items-center gap-2.5 text-sm font-medium text-slate-800 hover:text-amber-600 dark:text-slate-200 dark:hover:text-amber-400"
          >
            {isDone ? (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
            ) : (
              <Circle
                className="h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400"
                aria-hidden="true"
              />
            )}
            <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
              {String(topicNum).padStart(2, '0')}.
            </span>
            <span className="truncate">{title}</span>
          </Link>
        ) : (
          <div
            aria-disabled="true"
            className="flex min-w-0 flex-1 cursor-not-allowed items-center gap-2.5 text-sm font-medium text-slate-500 dark:text-slate-400"
          >
            <Lock
              className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
              {String(topicNum).padStart(2, '0')}.
            </span>
            <span className="truncate">{title}</span>
          </div>
        )}

        <div className="flex items-center gap-2.5 shrink-0">
          {!unlocked ? (
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap">
              {lockedLabel}
            </span>
          ) : (
            hasActivity && (
              <span className="hidden sm:inline font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                Q {tState.bestQuizScore || 0}/6 · E {Math.min(tState.passedExamIds?.length || 0, 1)}/1
              </span>
            )
          )}

          <button
            type="button"
            onClick={() => onToggleBookmark(node)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark topic'}
            className={`rounded-md p-1.5 transition-colors shrink-0 ${
              isBookmarked
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isBookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/60"
        style={{ paddingLeft: `${depth * 20 + 8}px` }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleExpand(node.id)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? `Collapse ${title}` : `Expand ${title}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-700/60"
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleExpand(node.id)}
            className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-semibold text-slate-900 dark:text-slate-100"
          >
            {isExpanded ? (
              <FolderOpen className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            ) : (
              <Folder className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            )}
            <span className="truncate">{title}</span>
          </button>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={`/learn/${node.id}`}
            className="font-mono text-xs font-medium tabular-nums text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 whitespace-nowrap"
          >
            {stats.completed}/{stats.total}
          </Link>
        </div>
      </div>

      {isExpanded && Array.isArray(node.children) && (
        <div className="mt-0.5 space-y-0.5">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              language={language}
              expandedIds={expandedIds}
              onToggleExpand={onToggleExpand}
              completedSet={completedSet}
              topicProgress={topicProgress}
              lockedLabel={lockedLabel}
              bookmarkedMap={bookmarkedMap}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CurriculumTree({
  nodes,
  language,
  expandedIds,
  onToggleExpand,
  completedSet,
  topicProgress = {},
  lockedLabel = 'Locked',
  bookmarkedMap,
  onToggleBookmark,
}) {
  return (
    <div className="space-y-1">
      {nodes.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          depth={0}
          language={language}
          expandedIds={expandedIds}
          onToggleExpand={onToggleExpand}
          completedSet={completedSet}
          topicProgress={topicProgress}
          lockedLabel={lockedLabel}
          bookmarkedMap={bookmarkedMap}
          onToggleBookmark={onToggleBookmark}
        />
      ))}
    </div>
  );
}
