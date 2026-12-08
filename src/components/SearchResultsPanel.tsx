import { ArrowRight, CheckCircle2, Circle, Clock, SearchX } from 'lucide-react';
import type { ProgressMap, RoadmapNode, SearchMatch } from '../types/roadmap';
import { getNodeStatus, TIER_META } from '../utils/roadmapLogic';

interface SearchResultsPanelProps {
  query: string;
  matches: SearchMatch[];
  progress: ProgressMap;
  onSelectMatch: (node: RoadmapNode) => void;
  onClearSearch: () => void;
}

const MATCH_FIELD_LABELS: Record<SearchMatch['matchedIn'][number], string> = {
  title: 'Title',
  subtitle: 'Topic focus',
  summary: 'Concept notes',
  code: 'Code & exercise',
  proTip: 'Pro tip',
  quiz: 'Quiz',
  definitions: 'Definitions',
  checklist: 'Checklist',
};

export function SearchResultsPanel({
  query,
  matches,
  progress,
  onSelectMatch,
  onClearSearch,
}: SearchResultsPanelProps) {
  return (
    <section
      aria-label="Search results"
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-sky-400/15 pb-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-100 font-display">
            Search Results
          </h1>
          <p className="mt-1 text-sm text-slate-400 tabular-nums">
            {matches.length} {matches.length === 1 ? 'topic' : 'topics'} matching{' '}
            <span className="text-sky-300 font-medium">“{query.trim()}”</span> across all 6 tracks
          </p>
        </div>

        <button
          type="button"
          onClick={onClearSearch}
          className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-4 py-2 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-500/20 focus-visible:outline-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Clear search
        </button>
      </div>

      {matches.length === 0 ? (
        <div className="glass-node rounded-2xl border border-sky-400/15 px-6 py-14 text-center">
          <SearchX
            className="mx-auto h-10 w-10 text-slate-500"
            aria-hidden="true"
          />
          <h2 className="mt-4 text-lg font-semibold text-slate-200 font-display">
            No matching topics or study notes
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
            Try searching for concepts like closures, flexbox, decorators, XGBoost, OAuth2, or Docker layers.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-6 rounded-lg border border-sky-400/30 bg-sky-500/15 px-4 py-2 text-sm font-medium text-sky-100 transition-colors hover:bg-sky-500/25 cursor-pointer"
          >
            Back to roadmap
          </button>
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2">
          {matches.map(({ node, trackName, matchedIn }) => {
            const status = getNodeStatus(progress, node.id);
            const tierLabel = TIER_META[node.tier].label;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectMatch(node)}
                className="group glass-node flex flex-col justify-between rounded-xl border border-sky-400/20 p-5 text-left transition-all duration-150 hover:border-sky-400/50 hover:shadow-[0_0_24px_-8px_rgba(56,189,248,0.4)] focus-visible:outline-2 focus-visible:outline-sky-400 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {trackName} <span aria-hidden="true">·</span> {tierLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      {status === 'completed' ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-300">Completed</span>
                        </>
                      ) : status === 'in-progress' ? (
                        <>
                          <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                          <span className="text-amber-300">In Progress</span>
                        </>
                      ) : (
                        <>
                          <Circle className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          <span className="text-slate-400">Not Started</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h2 className="mt-2 text-base font-semibold text-slate-100 group-hover:text-sky-200 font-display">
                    {node.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400 line-clamp-2">
                    {node.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                  <span className="truncate">
                    Matched in:{' '}
                    <span className="text-slate-300">
                      {matchedIn.map((f) => MATCH_FIELD_LABELS[f]).join(', ')}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-sky-300 shrink-0">
                    Open notes
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
