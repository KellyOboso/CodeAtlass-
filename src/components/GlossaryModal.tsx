import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookMarked, Search, X } from 'lucide-react';
import type { RoadmapTrack, TrackId } from '../types/roadmap';
import { buildGlossaryEntries, filterGlossaryEntries } from '../utils/roadmapLogic';

interface GlossaryModalProps {
  isOpen: boolean;
  tracks: RoadmapTrack[];
  onClose: () => void;
  onSelectTopic: (trackId: TrackId, nodeId: string) => void;
}

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded bg-sky-500/12 px-1.5 py-0.5 font-mono text-[0.88em] text-sky-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export function GlossaryModal({
  isOpen,
  tracks,
  onClose,
  onSelectTopic,
}: GlossaryModalProps) {
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<TrackId | 'all'>('all');

  const allEntries = useMemo(() => buildGlossaryEntries(tracks), [tracks]);
  const filteredEntries = useMemo(
    () => filterGlossaryEntries(allEntries, query, trackFilter),
    [allEntries, query, trackFilter]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#020612]/80"
      />

      {/* Modal Panel */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="glossary-modal-title"
        data-testid="glossary-modal"
        className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col rounded-2xl border border-sky-400/25 bg-[#081022]/96 shadow-2xl backdrop-blur-md"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-sky-400/15 px-6 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>A–Z Technical Reference</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">{allEntries.length} Terms</span>
            </div>
            <h2
              id="glossary-modal-title"
              className="mt-1 text-xl font-bold tracking-tight text-slate-50 font-display"
            >
              Developer Glossary
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-400 transition-colors hover:border-sky-400/40 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-sky-400 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search & Track Filters */}
        <div className="space-y-3 border-b border-sky-400/10 px-6 py-4">
          <div className="relative">
            <label htmlFor="glossary-search-input" className="sr-only">
              Search glossary terms
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="glossary-search-input"
              type="text"
              role="searchbox"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms or definitions (e.g., Closure, PKCE, B-Tree)..."
              className="w-full rounded-lg border border-sky-400/20 bg-[#060C1B]/80 py-2 pl-9 pr-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear glossary search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Filter glossary by track"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                aria-pressed={trackFilter === 'all'}
                onClick={() => setTrackFilter('all')}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  trackFilter === 'all'
                    ? 'border-sky-400/50 bg-sky-500/15 text-sky-100'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                All Tracks
              </button>
              {tracks.map((track) => {
                const active = trackFilter === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTrackFilter(track.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-sky-400/50 bg-sky-500/15 text-sky-100'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {track.shortName}
                  </button>
                );
              })}
            </div>

            <span
              data-testid="glossary-count"
              className="font-mono text-xs text-slate-400 tabular-nums"
            >
              Showing {filteredEntries.length} of {allEntries.length}
            </span>
          </div>
        </div>

        {/* Alphabetical Glossary Entries */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {filteredEntries.length === 0 ? (
            <div className="rounded-xl border border-sky-400/15 bg-[#0C1732]/50 px-6 py-12 text-center">
              <p className="text-sm font-medium text-slate-200">
                No glossary terms match “{query.trim()}”
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try clearing the search input or switching back to All Tracks.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="flex flex-col justify-between rounded-xl border border-sky-400/15 bg-[#0C1732]/65 p-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-sky-300 font-display">
                      {entry.term}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {renderInlineCode(entry.definition)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-2.5 text-[11px]">
                    <span className="truncate text-slate-400">
                      {entry.trackName}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectTopic(entry.trackId, entry.nodeId)}
                      className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200 cursor-pointer shrink-0 max-w-[65%]"
                    >
                      <span className="truncate">{entry.nodeTitle}</span>
                      <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
