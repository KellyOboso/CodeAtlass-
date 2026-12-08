import { useEffect, useRef } from 'react';
import {
  BookMarked,
  Compass,
  Flame,
  Home,
  Map as MapIcon,
  Search,
  TrendingUp,
  X,
} from 'lucide-react';
import type {
  AppView,
  OverallProgressStats,
  ProgressMap,
  RoadmapTrack,
  TrackId,
} from '../types/roadmap';
import { computeTrackProgress } from '../utils/roadmapLogic';

interface HeaderProps {
  tracks: RoadmapTrack[];
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  activeTrackId: TrackId;
  onSelectTrack: (trackId: TrackId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  overallProgress: OverallProgressStats;
  progress: ProgressMap;
  streakDays: number;
  onOpenGlossary: () => void;
}

export function Header({
  tracks,
  activeView,
  onChangeView,
  activeTrackId,
  onSelectTrack,
  searchQuery,
  onSearchChange,
  overallProgress,
  progress,
  streakDays,
  onOpenGlossary,
}: HeaderProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isSearching = Boolean(searchQuery.trim());

  const navItems: Array<{
    id: AppView;
    label: string;
    shortLabel: string;
    icon: typeof Home;
    testId: string;
  }> = [
    {
      id: 'home',
      label: 'Home',
      shortLabel: 'Home',
      icon: Home,
      testId: 'nav-home-btn',
    },
    {
      id: 'roadmap',
      label: 'Roadmaps',
      shortLabel: 'Roadmaps',
      icon: MapIcon,
      testId: 'nav-roadmaps-btn',
    },
    {
      id: 'progress',
      label: 'Progress & Feedback',
      shortLabel: 'Progress',
      icon: TrendingUp,
      testId: 'nav-progress-btn',
    },
  ];

  return (
    <header className="md:sticky md:top-0 z-30 border-b border-sky-400/15 glass-panel">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Row: Brand, Primary Page Switcher, Search, Utilities */}
        <div className="flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-4 min-w-0">
              <button
                type="button"
                onClick={() => onChangeView('home')}
                data-testid="brand-home-btn"
                className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-50 font-display whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 rounded-md cursor-pointer"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/15 text-sky-300">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>CodeAtlas</span>
              </button>

              {/* Desktop Primary View Switcher */}
              <nav
                aria-label="Primary pages"
                className="hidden lg:flex items-center gap-1 rounded-xl border border-sky-400/15 bg-slate-950/60 p-1"
              >
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeView === item.id && !isSearching;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={item.testId}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => onChangeView(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
                        active
                          ? 'bg-sky-500/20 text-sky-100 border border-sky-400/35'
                          : 'border border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Mobile compact utility actions */}
            <div className="flex items-center gap-1.5 lg:hidden">
              {streakDays > 0 ? (
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/25 bg-amber-500/10 px-2 py-1.5 font-mono text-[11px] text-amber-200 tabular-nums">
                  <Flame className="h-3 w-3 text-amber-300" aria-hidden="true" />
                  {streakDays}d
                </span>
              ) : null}
              <button
                type="button"
                onClick={onOpenGlossary}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/20 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/45 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                <span>Glossary</span>
              </button>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-xs">
            <label htmlFor="global-roadmap-search" className="sr-only">
              Search topics and study notes
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="global-roadmap-search"
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search topics, notes, or terms..."
              className="w-full rounded-lg border border-sky-400/20 bg-[#060C1B]/80 py-2 pl-9 pr-12 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-sky-400 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-700 bg-slate-900/90 px-1.5 py-0.5 text-[11px] font-mono text-slate-400 sm:inline-block"
              >
                ⌘K
              </kbd>
            )}
          </div>

          {/* Desktop Right Utilities + Overall Mastery */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenGlossary}
              data-testid="nav-glossary-btn"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/20 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/45 hover:text-sky-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <BookMarked className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <span>Glossary</span>
            </button>

            <div className="h-7 w-px bg-sky-400/15" aria-hidden="true" />

            <button
              type="button"
              onClick={() => onChangeView('progress')}
              title="Open My Progress & Feedback"
              className="min-w-[156px] text-left cursor-pointer rounded-md p-1 -m-1 hover:bg-sky-500/10 transition-colors focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                <span className="text-slate-400 whitespace-nowrap inline-flex items-center gap-1">
                  <span>Mastery</span>
                  {streakDays > 0 ? (
                    <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-amber-300 tabular-nums">
                      <Flame className="h-3 w-3" aria-hidden="true" />
                      {streakDays}d
                    </span>
                  ) : null}
                </span>
                <span className="font-mono text-slate-200 tabular-nums whitespace-nowrap">
                  {overallProgress.completed}/{overallProgress.total} ·{' '}
                  <span className="text-sky-300 font-semibold">
                    {overallProgress.percentage}%
                  </span>
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Overall roadmap completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={overallProgress.percentage}
                className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-200 ease-out"
                  style={{ width: `${overallProgress.percentage}%` }}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Primary Page Tabs */}
        <nav
          aria-label="Primary pages mobile"
          className="flex lg:hidden items-center gap-1.5 pb-3 overflow-x-auto"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id && !isSearching;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onChangeView(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-sky-400/50 bg-sky-500/20 text-sky-100'
                    : 'border-sky-400/15 bg-slate-900/55 text-slate-300 hover:border-sky-400/35'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Track Selector Tabs (visible on Roadmap view so Home & Progress stay focused) */}
        {activeView === 'roadmap' ? (
          <nav
            aria-label="Learning tracks"
            className="-mx-4 flex items-center gap-1.5 overflow-x-auto border-t border-sky-400/10 px-4 py-2.5 sm:mx-0 sm:px-0"
          >
            <div role="tablist" aria-label="Curriculum tracks" className="flex items-center gap-1.5">
              {tracks.map((track) => {
                const isActive = track.id === activeTrackId && !isSearching;
                const stats = computeTrackProgress(track, progress);

                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTrack(track.id)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      isActive
                        ? 'border-sky-400/50 bg-sky-500/15 text-sky-100 shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)]'
                        : 'border-transparent bg-slate-900/50 text-slate-400 hover:border-sky-400/20 hover:bg-slate-800/60 hover:text-slate-200'
                    }`}
                  >
                    <span>{track.name}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-sky-300' : 'text-slate-500'
                      }`}
                    >
                      {stats.completed}/{stats.total}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
