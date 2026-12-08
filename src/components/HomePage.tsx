import {
  ArrowRight,
  Award,
  Bookmark,
  BookMarked,
  CheckCircle2,
  Code2,
  Compass,
  Flame,
  GraduationCap,
  Layers,
  ListChecks,
  Sparkles,
  Target,
} from 'lucide-react';
import type {
  LearningFeedbackReport,
  LearningState,
  LearningSummaryStats,
  RoadmapNode,
  RoadmapTrack,
  TrackId,
} from '../types/roadmap';
import {
  computeTrackProgress,
  getNodeQuizStats,
  getNodeSkillProgress,
} from '../utils/roadmapLogic';

interface HomePageProps {
  tracks: RoadmapTrack[];
  learningState: LearningState;
  summary: LearningSummaryStats;
  feedback: LearningFeedbackReport;
  lastStudiedNode: RoadmapNode | null;
  lastStudiedTrack: RoadmapTrack | null;
  onOpenTrack: (trackId: TrackId) => void;
  onOpenTopic: (trackId: TrackId, nodeId: string) => void;
  onOpenProgressPage: () => void;
  onOpenGlossary: () => void;
  onSetDailyGoal: (goal: number) => void;
}

const GOAL_CHOICES = [2, 3, 5, 8];

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function HomePage({
  tracks,
  learningState,
  summary,
  feedback,
  lastStudiedNode,
  lastStudiedTrack,
  onOpenTrack,
  onOpenTopic,
  onOpenProgressPage,
  onOpenGlossary,
  onSetDailyGoal,
}: HomePageProps) {
  const starterNode = tracks[0]?.nodes[0] ?? null;
  const starterTrack = tracks[0] ?? null;
  const resumeNode = lastStudiedNode ?? starterNode;
  const resumeTrack = lastStudiedTrack ?? starterTrack;

  const dailyPct = Math.min(
    100,
    Math.round((feedback.todayProgressCount / learningState.dailySkillGoal) * 100)
  );

  const bookmarkedItems = tracks.flatMap((track) =>
    track.nodes
      .filter((node) => learningState.bookmarkedNodes[node.id])
      .map((node) => ({ node, track }))
  );

  return (
    <section
      aria-label="CodeAtlas Home"
      data-testid="home-page"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-10"
    >
      {/* Hero + Live Daily Study Tracker */}
      <div className="rounded-2xl border border-sky-400/20 glass-panel p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>CodeAtlas Developer Learning Workspace</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">{summary.overallProgress.total} Topics</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Saved Locally in Your Browser</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl font-display text-balance leading-[1.15]">
              Master Modern Engineering From Foundations to Production.
            </h1>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base max-w-2xl">
              Follow 6 structured developer roadmaps with hands-on coding exercises,
              granular skill checklists, 4-question diagnostic quizzes, personal study
              notes, and a personalized feedback page—all persisted automatically in{' '}
              <code className="rounded bg-sky-500/12 px-1.5 py-0.5 font-mono text-xs text-sky-200">
                localStorage
              </code>{' '}
              so you never start over.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {resumeNode && resumeTrack ? (
                <button
                  type="button"
                  onClick={() => onOpenTopic(resumeTrack.id, resumeNode.id)}
                  data-testid="home-primary-cta"
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-400/50 bg-sky-500/20 px-4 py-2.5 text-sm font-semibold text-sky-50 shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)] hover:bg-sky-500/30 transition-colors cursor-pointer"
                >
                  <span>
                    {lastStudiedNode
                      ? `Continue: ${resumeNode.title}`
                      : `Start Learning: ${resumeNode.title}`}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}

              <button
                type="button"
                onClick={onOpenProgressPage}
                data-testid="home-view-progress-btn"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/25 bg-[#0C1732]/80 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-sky-400/50 hover:text-sky-100 transition-colors cursor-pointer"
              >
                <GraduationCap className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>My Progress & Feedback</span>
              </button>

              <button
                type="button"
                onClick={onOpenGlossary}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-sky-400/40 hover:text-slate-100 transition-colors cursor-pointer"
              >
                <BookMarked className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Glossary</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Live Saved Session & Daily Goal */}
          <div className="lg:col-span-5 rounded-xl border border-sky-400/20 bg-[#070E20]/85 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Target className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Daily Study Goal</span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-300 tabular-nums">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                {summary.currentStreakDays}{' '}
                {summary.currentStreakDays === 1 ? 'day' : 'days'} streak
              </span>
            </div>

            <div>
              <div className="flex items-baseline justify-between text-xs mb-1.5">
                <span className="text-slate-400">Today’s verified actions</span>
                <span
                  data-testid="home-daily-goal-count"
                  className="font-mono text-slate-200 tabular-nums"
                >
                  {feedback.todayProgressCount} / {learningState.dailySkillGoal} ({dailyPct}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-200"
                  style={{ width: `${dailyPct}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-400">Daily target:</span>
              <div className="flex items-center gap-1">
                {GOAL_CHOICES.map((goal) => {
                  const active = learningState.dailySkillGoal === goal;
                  return (
                    <button
                      key={goal}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onSetDailyGoal(goal)}
                      className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer ${
                        active
                          ? 'border-sky-400/60 bg-sky-500/20 text-sky-100'
                          : 'border-slate-700/80 bg-slate-900/70 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {goal}/d
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 border-t border-slate-800/80 pt-3.5 text-center">
              <div>
                <p className="font-mono text-lg font-bold text-slate-50 tabular-nums">
                  {summary.overallProgress.completed}/{summary.overallProgress.total}
                </p>
                <p className="text-[11px] text-slate-400">Topics Done</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-sky-300 tabular-nums">
                  {summary.completedSkills}/{summary.totalSkills}
                </p>
                <p className="text-[11px] text-slate-400">Skills Checked</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-emerald-300 tabular-nums">
                  {summary.quizzesPassed}/{summary.totalQuizzes}
                </p>
                <p className="text-[11px] text-slate-400">Quizzes Passed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Next Topics (Prerequisite-Ready) */}
      {feedback.recommendedNextNodes.length > 0 ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-slate-100 font-display">
                Recommended Next Steps
              </h2>
            </div>
            <span className="text-xs text-slate-400">
              Prerequisite-ready topics based on your saved progress
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {feedback.recommendedNextNodes.map(({ node, trackName, reason }) => {
              const skillStats = getNodeSkillProgress(node, learningState.checkedSkills);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onOpenTopic(node.trackId, node.id)}
                  className="group glass-node flex flex-col justify-between rounded-xl border border-sky-400/20 p-5 text-left transition-all hover:border-sky-400/55 hover:shadow-[0_0_24px_-8px_rgba(56,189,248,0.4)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-medium text-sky-300">{trackName}</span>
                      <span className="tabular-nums">{node.estimatedMinutes} min</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-slate-100 group-hover:text-sky-200 font-display">
                      {node.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {reason}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs">
                    <span className="font-mono text-slate-400 tabular-nums">
                      {skillStats.completed}/{skillStats.total} skills
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-sky-300 group-hover:text-sky-200">
                      Study now
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* 6 Comprehensive Roadmaps Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-100 font-display">
              6 Complete Learning Roadmaps
            </h2>
          </div>
          <span className="text-xs text-slate-400 tabular-nums">
            {formatDuration(feedback.totalRemainingMinutes)} remaining across curriculum
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track) => {
            const stats = computeTrackProgress(track, learningState.nodeStatuses);
            const totalMinutes = track.nodes.reduce((sum, n) => sum + n.estimatedMinutes, 0);
            let skillsDone = 0;
            let skillsTotal = 0;
            let quizzesPassed = 0;

            for (const node of track.nodes) {
              const sp = getNodeSkillProgress(node, learningState.checkedSkills);
              skillsDone += sp.completed;
              skillsTotal += sp.total;
              if (getNodeQuizStats(node, learningState.quizAnswers).passed) {
                quizzesPassed += 1;
              }
            }

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onOpenTrack(track.id)}
                data-testid={`home-track-card-${track.id}`}
                className="group glass-node flex flex-col justify-between rounded-xl border border-sky-400/20 p-5 text-left transition-all hover:border-sky-400/55 hover:shadow-[0_0_26px_-8px_rgba(56,189,248,0.4)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400 tabular-nums">
                    <span>
                      {track.nodes.length} Topics <span aria-hidden="true">·</span>{' '}
                      {formatDuration(totalMinutes)}
                    </span>
                    <span className="font-mono text-sky-300 font-semibold">
                      {stats.percentage}%
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-slate-50 group-hover:text-sky-200 font-display">
                    {track.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {track.tagline}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-200"
                      style={{ width: `${stats.percentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                    <span>
                      {skillsDone}/{skillsTotal} skills · {quizzesPassed}/{track.nodes.length} quizzes
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-sky-300 group-hover:text-sky-200">
                      Open
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bookmarked Topics Shelf (when any exist) */}
      {bookmarkedItems.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-100 font-display">
              Bookmarked for Review
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarkedItems.map(({ node, track }) => (
              <button
                key={node.id}
                type="button"
                onClick={() => onOpenTopic(track.id, node.id)}
                className="flex items-center justify-between gap-3 rounded-xl border border-amber-400/25 bg-amber-500/[0.05] px-4 py-3 text-left hover:border-amber-400/50 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-amber-300">{track.name}</p>
                  <p className="truncate text-sm font-medium text-slate-100">
                    {node.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* What's Inside CodeAtlas */}
      <div className="rounded-2xl border border-sky-400/15 glass-panel p-6">
        <h2 className="text-base font-semibold text-slate-100 font-display">
          Everything Built Into Every Topic
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs text-slate-300">
          <div className="flex items-start gap-2.5">
            <ListChecks className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-100">Sub-Skill Checklists</p>
              <p className="mt-1 text-slate-400 leading-relaxed">
                Granular checkboxes auto-sync your topic status from In Progress to Completed.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Code2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-100">Hands-On Exercises</p>
              <p className="mt-1 text-slate-400 leading-relaxed">
                Practice right in the persistent scratchpad with collapsible hints and solutions.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Award className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-100">Quizzes & Feedback</p>
              <p className="mt-1 text-slate-400 leading-relaxed">
                Instant explanations per question plus weak-spot diagnostics on your Progress page.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-100">Browser-Saved Progress</p>
              <p className="mt-1 text-slate-400 leading-relaxed">
                Your notes, code drafts, bookmarks, and scores stay saved in localStorage with JSON backup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
