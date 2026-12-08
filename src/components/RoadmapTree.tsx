import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  GitBranch,
  RotateCcw,
} from 'lucide-react';
import type {
  NodeStatus,
  ProgressMap,
  RoadmapFilter,
  RoadmapNode,
  RoadmapTrack,
} from '../types/roadmap';
import {
  computeTrackProgress,
  getNodeQuizStats,
  getNodeSkillProgress,
  getNodeStatus,
  getPrerequisiteEdges,
  groupNodesByTier,
  TIER_META,
  TIER_ORDER,
} from '../utils/roadmapLogic';

interface RoadmapTreeProps {
  track: RoadmapTrack;
  progress: ProgressMap;
  checkedSkills: Record<string, boolean>;
  quizAnswers: Record<string, Record<number, number>>;
  bookmarkedNodes: Record<string, boolean>;
  topicNotes: Record<string, string>;
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  onCycleNodeStatus: (nodeId: string) => void;
  onResetTrack: (trackId: RoadmapTrack['id']) => void;
  onOpenHome?: () => void;
}

interface ComputedPath {
  key: string;
  fromId: string;
  toId: string;
  d: string;
  isHighlighted: boolean;
  isCompleted: boolean;
}

const STATUS_CONFIG: Record<
  NodeStatus,
  {
    label: string;
    cardBorder: string;
    buttonStyle: string;
  }
> = {
  'not-started': {
    label: 'Not Started',
    cardBorder: '',
    buttonStyle:
      'border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/40 hover:text-slate-100',
  },
  'in-progress': {
    label: 'In Progress',
    cardBorder: 'border-amber-400/45 shadow-[0_0_24px_-10px_rgba(251,191,36,0.35)]',
    buttonStyle:
      'border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25',
  },
  completed: {
    label: 'Completed',
    cardBorder: 'border-emerald-400/45 shadow-[0_0_24px_-10px_rgba(52,211,153,0.35)]',
    buttonStyle:
      'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25',
  },
};

function formatDuration(minutes: number): string {
  if (minutes <= 0) return '0 min';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function RoadmapTree({
  track,
  progress,
  checkedSkills,
  quizAnswers,
  bookmarkedNodes,
  topicNotes,
  selectedNodeId,
  onSelectNode,
  onCycleNodeStatus,
  onResetTrack,
  onOpenHome,
}: RoadmapTreeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [filter, setFilter] = useState<RoadmapFilter>('all');
  const [paths, setPaths] = useState<ComputedPath[]>([]);
  const [svgSize, setSvgSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  // Reset filter when switching track
  useEffect(() => {
    setFilter('all');
  }, [track.id]);

  const filterCounts = useMemo(() => {
    let core = 0;
    let optional = 0;
    let remaining = 0;
    let bookmarked = 0;

    for (const node of track.nodes) {
      if (node.required) core += 1;
      else optional += 1;
      if (getNodeStatus(progress, node.id) !== 'completed') remaining += 1;
      if (bookmarkedNodes[node.id]) bookmarked += 1;
    }

    return {
      all: track.nodes.length,
      core,
      optional,
      remaining,
      bookmarked,
    };
  }, [track.nodes, progress, bookmarkedNodes]);

  const visibleNodes = useMemo(() => {
    return track.nodes.filter((node) => {
      if (filter === 'core') return node.required;
      if (filter === 'optional') return !node.required;
      if (filter === 'remaining') return getNodeStatus(progress, node.id) !== 'completed';
      if (filter === 'bookmarked') return Boolean(bookmarkedNodes[node.id]);
      return true;
    });
  }, [track.nodes, filter, progress, bookmarkedNodes]);

  const visibleNodeIdSet = useMemo(
    () => new Set(visibleNodes.map((n) => n.id)),
    [visibleNodes]
  );

  const groupedTiers = useMemo(() => groupNodesByTier(visibleNodes), [visibleNodes]);

  const edges = useMemo(
    () =>
      getPrerequisiteEdges(track).filter(
        (edge) => visibleNodeIdSet.has(edge.fromId) && visibleNodeIdSet.has(edge.toId)
      ),
    [track, visibleNodeIdSet]
  );

  const trackStats = useMemo(
    () => computeTrackProgress(track, progress),
    [track, progress]
  );

  const remainingMinutes = useMemo(
    () =>
      track.nodes.reduce((sum, node) => {
        return getNodeStatus(progress, node.id) === 'completed'
          ? sum
          : sum + node.estimatedMinutes;
      }, 0),
    [track.nodes, progress]
  );

  const activeFocusId = hoveredNodeId ?? selectedNodeId;

  const setNodeRef = useCallback(
    (nodeId: string) => (el: HTMLDivElement | null) => {
      nodeRefs.current[nodeId] = el;
    },
    []
  );

  const recomputePaths = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const width = container.clientWidth;
    const height = container.scrollHeight;
    setSvgSize({ width, height });

    const nextPaths: ComputedPath[] = [];

    for (const edge of edges) {
      const fromEl = nodeRefs.current[edge.fromId];
      const toEl = nodeRefs.current[edge.toId];
      if (!fromEl || !toEl) continue;

      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const fLeft = fRect.left - cRect.left;
      const fRight = fRect.right - cRect.left;
      const fTop = fRect.top - cRect.top;
      const fBottom = fRect.bottom - cRect.top;
      const fCenterX = fLeft + fRect.width / 2;
      const fCenterY = fTop + fRect.height / 2;

      const tLeft = tRect.left - cRect.left;
      const tRight = tRect.right - cRect.left;
      const tTop = tRect.top - cRect.top;
      const tCenterX = tLeft + tRect.width / 2;
      const tCenterY = tTop + tRect.height / 2;

      let d = '';
      if (tTop >= fBottom + 6) {
        const x1 = fCenterX;
        const y1 = fBottom;
        const x2 = tCenterX;
        const y2 = tTop;
        const dy = Math.max(28, (y2 - y1) * 0.55);
        d = `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
      } else if (tLeft >= fRight + 4) {
        const x1 = fRight;
        const y1 = fCenterY;
        const x2 = tLeft;
        const y2 = tCenterY;
        const dx = Math.max(16, (x2 - x1) * 0.5);
        d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      } else if (fLeft >= tRight + 4) {
        const x1 = fLeft;
        const y1 = fCenterY;
        const x2 = tRight;
        const y2 = tCenterY;
        const dx = Math.max(16, (x1 - x2) * 0.5);
        d = `M ${x1} ${y1} C ${x1 - dx} ${y1}, ${x2 + dx} ${y2}, ${x2} ${y2}`;
      } else {
        const x1 = fCenterX;
        const y1 = fBottom;
        const x2 = tCenterX;
        const y2 = tTop;
        d = `M ${x1} ${y1} L ${x2} ${y2}`;
      }

      const isHighlighted =
        activeFocusId === edge.fromId || activeFocusId === edge.toId;
      const fromStatus = getNodeStatus(progress, edge.fromId);
      const toStatus = getNodeStatus(progress, edge.toId);
      const isCompleted = fromStatus === 'completed' && toStatus === 'completed';

      nextPaths.push({
        key: `${edge.fromId}->${edge.toId}`,
        fromId: edge.fromId,
        toId: edge.toId,
        d,
        isHighlighted,
        isCompleted,
      });
    }

    setPaths(nextPaths);
  }, [edges, activeFocusId, progress]);

  useLayoutEffect(() => {
    recomputePaths();
  }, [recomputePaths, track.id, filter]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      recomputePaths();
    });
    observer.observe(container);
    window.addEventListener('resize', recomputePaths);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recomputePaths);
    };
  }, [recomputePaths]);

  const nodeTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const n of track.nodes) map.set(n.id, n.title);
    return map;
  }, [track.nodes]);

  const filterButtons: Array<{ id: RoadmapFilter; label: string; count: number }> = [
    { id: 'all', label: 'All Topics', count: filterCounts.all },
    { id: 'core', label: 'Core', count: filterCounts.core },
    { id: 'optional', label: 'Optional', count: filterCounts.optional },
    { id: 'remaining', label: 'Remaining', count: filterCounts.remaining },
    { id: 'bookmarked', label: 'Bookmarked', count: filterCounts.bookmarked },
  ];

  return (
    <section
      id="roadmap-canvas"
      aria-label={`${track.name} learning roadmap`}
      data-testid="roadmap-canvas"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
    >
      {/* Track Overview Header */}
      <div className="mb-10 rounded-2xl border border-sky-400/15 glass-panel p-5 sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300/90 font-medium">
              {onOpenHome ? (
                <>
                  <button
                    type="button"
                    onClick={onOpenHome}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-sky-200 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                    <span>Home</span>
                  </button>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                </>
              ) : null}
              <span>Interactive Curriculum</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">{track.nodes.length} Topics</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">
                {remainingMinutes > 0
                  ? `${formatDuration(remainingMinutes)} left`
                  : 'All caught up'}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl font-display text-balance">
              {track.name} Developer Roadmap
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              {track.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-[290px]">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">
                Track Progress
              </span>
              <span className="font-mono text-sm text-slate-100 tabular-nums">
                {trackStats.completed}/{trackStats.total} completed ({trackStats.percentage}%)
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={`${track.name} completion`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={trackStats.percentage}
              className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-200 ease-out"
                style={{ width: `${trackStats.percentage}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1 text-xs text-slate-400 tabular-nums">
              <div className="flex items-center gap-3">
                <span>
                  <strong className="font-medium text-emerald-300">{trackStats.completed}</strong> Done
                </span>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <span>
                  <strong className="font-medium text-amber-300">{trackStats.inProgress}</strong> In Progress
                </span>
                <span aria-hidden="true" className="text-slate-700">·</span>
                <span>
                  <strong className="font-medium text-slate-300">{trackStats.notStarted}</strong> Remaining
                </span>
              </div>

              {trackStats.completed + trackStats.inProgress > 0 ? (
                <button
                  type="button"
                  onClick={() => onResetTrack(track.id)}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 rounded px-1"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Visual Legend & Topic Filter Bar */}
        <div className="mt-5 flex flex-col gap-4 border-t border-sky-400/10 pt-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-3 w-5 rounded border border-sky-400/50 bg-sky-500/10" aria-hidden="true" />
              <span>Core Required</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-5 rounded border border-dashed border-slate-500/70 bg-slate-900/60" aria-hidden="true" />
              <span>Optional / Advanced</span>
            </div>
            <div className="flex items-center gap-2">
              <GitBranch className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Click any card to study</span>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter track topics"
            className="flex flex-wrap items-center gap-1.5"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={active}
                  data-testid={`roadmap-filter-${btn.id}`}
                  onClick={() => setFilter(btn.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-sky-400/50 bg-sky-500/18 text-sky-100'
                      : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:border-sky-400/35 hover:text-slate-200'
                  }`}
                >
                  <span>{btn.label}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-75">
                    {btn.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Empty Filter State */}
      {visibleNodes.length === 0 ? (
        <div className="rounded-2xl border border-sky-400/15 glass-panel p-10 text-center">
          <p className="text-sm text-slate-300">
            No topics match the <span className="font-semibold text-sky-200">{filter}</span> filter in {track.name}.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/15 px-4 py-2 text-xs font-medium text-sky-100 hover:bg-sky-500/25 cursor-pointer"
          >
            <span>Show all topics</span>
          </button>
        </div>
      ) : (
        /* Connected Node Graph */
        <div ref={containerRef} className="relative space-y-14">
          {/* SVG Prerequisite Connectors Layer */}
          {svgSize.width > 0 && svgSize.height > 0 ? (
            <svg
              aria-hidden="true"
              width={svgSize.width}
              height={svgSize.height}
              viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
              className="pointer-events-none absolute inset-0 z-0 max-w-full overflow-hidden"
            >
              <defs>
                <marker
                  id="arrow-default"
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 7 4 L 0 7 z" fill="rgba(148, 163, 184, 0.45)" />
                </marker>
                <marker
                  id="arrow-active"
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 7 4 L 0 7 z" fill="#38BDF8" />
                </marker>
                <marker
                  id="arrow-done"
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 7 4 L 0 7 z" fill="#34D399" />
                </marker>
              </defs>

              {paths.map((p) => {
                const stroke = p.isHighlighted
                  ? '#38BDF8'
                  : p.isCompleted
                    ? 'rgba(52, 211, 153, 0.55)'
                    : 'rgba(148, 163, 184, 0.25)';

                const marker = p.isHighlighted
                  ? 'url(#arrow-active)'
                  : p.isCompleted
                    ? 'url(#arrow-done)'
                    : 'url(#arrow-default)';

                return (
                  <path
                    key={p.key}
                    d={p.d}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={p.isHighlighted ? 2 : 1.5}
                    strokeDasharray={p.isHighlighted || p.isCompleted ? undefined : '5 5'}
                    markerEnd={marker}
                    className="transition-colors duration-150"
                  />
                );
              })}
            </svg>
          ) : null}

          {/* Progressive Tiers */}
          {TIER_ORDER.map((tierId) => {
            const nodes = groupedTiers[tierId];
            if (nodes.length === 0) return null;
            const meta = TIER_META[tierId];

            return (
              <div key={tierId} className="relative z-10">
                {/* Tier Divider Header */}
                <div className="mb-6 flex flex-col gap-1 border-b border-sky-400/15 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-sky-400 tabular-nums">
                      {meta.stepNumber}.
                    </span>
                    <h2 className="text-lg font-semibold text-slate-100 font-display">
                      {meta.label}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    {meta.description}
                  </p>
                </div>

                {/* Tier Nodes Grid */}
                <div
                  className={`grid gap-6 ${
                    nodes.length === 2
                      ? 'md:grid-cols-2 max-w-4xl mx-auto'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {nodes.map((node: RoadmapNode) => {
                    const status = getNodeStatus(progress, node.id);
                    const isSelected = selectedNodeId === node.id;
                    const isBookmarked = Boolean(bookmarkedNodes[node.id]);
                    const hasNote = Boolean(topicNotes[node.id]?.trim());
                    const statusStyle = STATUS_CONFIG[status];
                    const skillStats = getNodeSkillProgress(node, checkedSkills);
                    const quizStats = getNodeQuizStats(node, quizAnswers);
                    const prereqNames = node.prerequisites
                      .map((id) => nodeTitleMap.get(id))
                      .filter(Boolean);

                    const baseBorderClass = node.required
                      ? 'border-sky-400/25 hover:border-sky-400/60'
                      : 'border-dashed border-slate-500/45 hover:border-sky-400/50';

                    const activeRingClass = isSelected
                      ? 'ring-2 ring-sky-400/60 border-sky-400/70 shadow-[0_0_28px_-6px_rgba(56,189,248,0.45)]'
                      : '';

                    return (
                      <div
                        key={node.id}
                        ref={setNodeRef(node.id)}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        data-testid={`roadmap-node-${node.id}`}
                        data-status={status}
                        className={`glass-node relative flex min-w-0 flex-col justify-between rounded-xl border p-5 transition-all duration-150 ${baseBorderClass} ${statusStyle.cardBorder} ${activeRingClass}`}
                      >
                        {/* Top Row: Clean Unboxed Metadata + Status Toggle Button */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-x-1.5 text-xs text-slate-400 tabular-nums leading-relaxed">
                            <span className="font-mono text-slate-300">
                              {String(node.order).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                            <span
                              className={
                                node.required ? 'text-sky-300 font-medium' : 'text-slate-400'
                              }
                            >
                              {node.required ? 'Core' : 'Optional'}
                            </span>
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                            <span>{node.estimatedMinutes} min</span>
                            {isBookmarked ? (
                              <Bookmark
                                aria-label="Bookmarked"
                                className="ml-0.5 h-3.5 w-3.5 fill-amber-300 text-amber-300 inline-block"
                              />
                            ) : null}
                            {hasNote ? (
                              <FileText
                                aria-label="Has personal note"
                                className="ml-0.5 h-3.5 w-3.5 text-sky-300 inline-block"
                              />
                            ) : null}
                          </div>

                          <button
                            type="button"
                            onClick={() => onCycleNodeStatus(node.id)}
                            aria-label={`Change status for ${node.title} (currently ${statusStyle.label})`}
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${statusStyle.buttonStyle}`}
                          >
                            {status === 'completed' ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            ) : status === 'in-progress' ? (
                              <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                            )}
                            <span>{statusStyle.label}</span>
                          </button>
                        </div>

                        {/* Primary Node Action Button */}
                        <button
                          type="button"
                          onClick={() => onSelectNode(node.id)}
                          aria-label={`Study ${node.title}`}
                          className="group mt-3 flex min-w-0 w-full flex-1 flex-col justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-md cursor-pointer"
                        >
                          <div className="min-w-0 w-full">
                            <h3 className="text-base font-semibold text-slate-100 transition-colors group-hover:text-sky-200 font-display">
                              {node.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                              {node.subtitle}
                            </p>
                          </div>

                          <div className="mt-4 flex min-w-0 w-full items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs">
                            <span className="truncate text-slate-500 tabular-nums">
                              {skillStats.completed > 0 || quizStats.answered > 0 ? (
                                <>
                                  {skillStats.completed > 0
                                    ? `${skillStats.completed}/${skillStats.total} skills`
                                    : null}
                                  {skillStats.completed > 0 && quizStats.answered > 0 ? ' · ' : null}
                                  {quizStats.answered > 0
                                    ? `Quiz ${quizStats.correct}/${quizStats.total}`
                                    : null}
                                </>
                              ) : prereqNames.length > 0 ? (
                                `Requires: ${prereqNames.join(', ')}`
                              ) : (
                                'Entry point · No prerequisites'
                              )}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-medium text-sky-300 group-hover:text-sky-200 shrink-0">
                              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Study</span>
                            </span>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
