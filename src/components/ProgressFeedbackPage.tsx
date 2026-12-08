import { useRef, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  Code2,
  Download,
  FileText,
  Flame,
  ListChecks,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Upload,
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
  getLocalDateString,
  parseImportedLearningBackup,
  serializeLearningStateForExport,
} from '../utils/roadmapLogic';

interface ProgressFeedbackPageProps {
  tracks: RoadmapTrack[];
  learningState: LearningState;
  summary: LearningSummaryStats;
  feedback: LearningFeedbackReport;
  lastStudiedNode: RoadmapNode | null;
  lastStudiedTrack: RoadmapTrack | null;
  onOpenTopic: (trackId: TrackId, nodeId: string) => void;
  onOpenTrack: (trackId: TrackId) => void;
  onImportState: (imported: LearningState) => void;
  onResetAllProgress: () => void;
}

type ActivityFilter = 'all' | 'completed' | 'in-progress' | 'notes' | 'bookmarked';

export function ProgressFeedbackPage({
  learningState,
  summary,
  feedback,
  lastStudiedNode,
  lastStudiedTrack,
  onOpenTopic,
  onOpenTrack,
  onImportState,
  onResetAllProgress,
}: ProgressFeedbackPageProps) {
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all');
  const [confirmReset, setConfirmReset] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [importStatus, setImportStatus] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredActivity = feedback.activityItems.filter((item) => {
    if (activityFilter === 'completed') return item.status === 'completed';
    if (activityFilter === 'in-progress') return item.status === 'in-progress';
    if (activityFilter === 'notes') return item.note.length > 0;
    if (activityFilter === 'bookmarked') return item.bookmarked;
    return true;
  });

  const handleExport = () => {
    const json = serializeLearningStateForExport(learningState);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `codeatlas-progress-${getLocalDateString()}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setExportSuccess(true);
    window.setTimeout(() => setExportSuccess(false), 2600);
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parseImportedLearningBackup(text);
      if (!parsed) {
        setImportStatus({
          kind: 'error',
          message: 'Invalid backup file. Please select a CodeAtlas JSON export.',
        });
        return;
      }
      onImportState(parsed);
      setImportStatus({
        kind: 'success',
        message: 'Progress backup restored and saved to your browser.',
      });
    } catch {
      setImportStatus({
        kind: 'error',
        message: 'Could not read that file. Please try another JSON export.',
      });
    }
  };

  const handleConfirmReset = () => {
    onResetAllProgress();
    setConfirmReset(false);
    setImportStatus(null);
  };

  return (
    <section
      aria-label="My Progress and Feedback"
      data-testid="progress-page"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8"
    >
      {/* Top Overview & Readiness Header */}
      <div className="rounded-2xl border border-sky-400/20 glass-panel p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300">
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
              <span>Progress Report & Personalized Feedback</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-emerald-300 font-semibold">
                {feedback.readinessTier}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl font-display">
              What You’ve Done & Feedback
            </h1>
            <p className="text-sm font-medium text-sky-200">{feedback.headline}</p>
            <p
              data-testid="feedback-coaching-note"
              className="text-sm leading-relaxed text-slate-300"
            >
              {feedback.overallCoachingNote}
            </p>
          </div>

          {lastStudiedNode && lastStudiedTrack ? (
            <div className="rounded-xl border border-sky-400/25 bg-[#070E20]/85 p-4 sm:min-w-[280px] space-y-3">
              <p className="text-[11px] font-medium text-sky-300">
                Last Studied Topic
              </p>
              <div>
                <p className="text-xs text-slate-400">{lastStudiedTrack.name}</p>
                <p className="text-sm font-semibold text-slate-100 font-display">
                  {lastStudiedNode.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenTopic(lastStudiedTrack.id, lastStudiedNode.id)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/20 px-3.5 py-2 text-xs font-semibold text-sky-100 hover:bg-sky-500/30 transition-colors cursor-pointer"
              >
                <span>Resume Topic</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* 4 Core Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-sky-400/15 glass-node p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Topics Mastered</span>
          </div>
          <p
            data-testid="progress-stat-topics"
            className="mt-2 text-2xl font-bold text-slate-50 font-display tabular-nums"
          >
            {summary.overallProgress.completed}
            <span className="text-sm font-normal text-slate-400">
              /{summary.overallProgress.total}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400 tabular-nums">
            {summary.overallProgress.inProgress} in progress ·{' '}
            {summary.overallProgress.percentage}% complete
          </p>
        </div>

        <div className="rounded-xl border border-sky-400/15 glass-node p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ListChecks className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>Sub-Skills Checked</span>
          </div>
          <p
            data-testid="progress-stat-skills"
            className="mt-2 text-2xl font-bold text-slate-50 font-display tabular-nums"
          >
            {summary.completedSkills}
            <span className="text-sm font-normal text-slate-400">
              /{summary.totalSkills}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400 tabular-nums">
            {summary.notesCount} {summary.notesCount === 1 ? 'note' : 'notes'} ·{' '}
            {summary.bookmarksCount} bookmarked
          </p>
        </div>

        <div className="rounded-xl border border-sky-400/15 glass-node p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Quiz Accuracy</span>
          </div>
          <p
            data-testid="progress-stat-quizzes"
            className="mt-2 text-2xl font-bold text-slate-50 font-display tabular-nums"
          >
            {feedback.averageQuizAccuracyPct !== null
              ? `${feedback.averageQuizAccuracyPct}%`
              : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-400 tabular-nums">
            {summary.quizzesPassed}/{summary.totalQuizzes} topic quizzes passed
          </p>
        </div>

        <div className="rounded-xl border border-sky-400/15 glass-node p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Flame className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>Practice & Streak</span>
          </div>
          <p
            data-testid="progress-stat-streak"
            className="mt-2 text-2xl font-bold text-slate-50 font-display tabular-nums"
          >
            {summary.currentStreakDays}{' '}
            <span className="text-sm font-normal text-slate-400">
              {summary.currentStreakDays === 1 ? 'day' : 'days'}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400 tabular-nums">
            {summary.exercisesCompleted}/{summary.overallProgress.total} exercises practiced
          </p>
        </div>
      </div>

      {/* Personalized Feedback: Strengths vs. Focus Areas */}
      <div className="grid gap-6 md:grid-cols-2">
        <section
          aria-labelledby="feedback-strengths-heading"
          className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.05] p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-200 font-display">
            <Sparkles className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <h2 id="feedback-strengths-heading">What’s Going Well</h2>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-200">
            {feedback.strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="feedback-focus-heading"
          className="rounded-xl border border-amber-400/25 bg-amber-500/[0.05] p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-200 font-display">
            <AlertCircle className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <h2 id="feedback-focus-heading">Actionable Next Feedback</h2>
          </div>
          {feedback.focusAreas.length > 0 ? (
            <ul className="space-y-2.5 text-sm text-slate-200">
              {feedback.focusAreas.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <ArrowRight
                    className="mt-0.5 h-4 w-4 text-amber-300 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-emerald-200">
              Every topic across all tracks is complete—keep reviewing your bookmarked
              topics and personal notes!
            </p>
          )}
        </section>
      </div>

      {/* Quiz Review & Accuracy Feedback */}
      <section
        aria-labelledby="section-quiz-feedback"
        className="rounded-2xl border border-sky-400/15 glass-panel p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <h2
              id="section-quiz-feedback"
              className="text-base font-semibold text-slate-100 font-display"
            >
              Quiz Performance & Diagnostic Feedback
            </h2>
          </div>
          <span className="text-xs text-slate-400 tabular-nums">
            {feedback.quizReviews.length} attempted
          </span>
        </div>

        {feedback.quizReviews.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#070E20]/70 px-5 py-8 text-center">
            <p className="text-sm text-slate-300">
              You haven’t answered any topic quizzes yet.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Open any topic in a roadmap and answer its 4-question quiz to see instant accuracy feedback and weak-spot guidance here.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {feedback.quizReviews.map((qr) => (
              <div
                key={qr.nodeId}
                data-testid={`quiz-review-${qr.nodeId}`}
                className={`flex flex-col justify-between rounded-xl border p-4 ${
                  qr.passed
                    ? 'border-emerald-400/30 bg-emerald-500/[0.06]'
                    : 'border-amber-400/30 bg-amber-500/[0.06]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-400">{qr.trackName}</span>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        qr.passed
                          ? 'text-emerald-300'
                          : qr.answered < qr.total
                            ? 'text-sky-300'
                            : 'text-amber-300'
                      }`}
                    >
                      {qr.correct}/{qr.answered} ({qr.accuracyPct}%) ·{' '}
                      {qr.answered < qr.total
                        ? 'In Progress'
                        : qr.passed
                          ? 'Passed'
                          : 'Needs Review'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-slate-100 font-display">
                    {qr.nodeTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {qr.feedback}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800/70">
                  <button
                    type="button"
                    onClick={() => onOpenTopic(qr.trackId, qr.nodeId)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-sky-300 hover:text-sky-200 cursor-pointer"
                  >
                    <span>{qr.passed ? 'Review explanations' : 'Review & retake quiz'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* What I Have Done — Activity & Saved Notes Log */}
      <section
        aria-labelledby="section-activity-log"
        className="rounded-2xl border border-sky-400/15 glass-panel p-6 space-y-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <h2
              id="section-activity-log"
              className="text-base font-semibold text-slate-100 font-display"
            >
              What You’ve Worked On & Saved Notes
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter completed work"
            className="flex flex-wrap gap-1.5"
          >
            {(
              [
                ['all', `All (${feedback.activityItems.length})`],
                ['completed', 'Completed'],
                ['in-progress', 'In Progress'],
                ['notes', 'With Notes'],
                ['bookmarked', 'Bookmarked'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={activityFilter === key}
                onClick={() => setActivityFilter(key)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activityFilter === key
                    ? 'border-sky-400/50 bg-sky-500/15 text-sky-100'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredActivity.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#070E20]/70 px-5 py-8 text-center">
            <p className="text-sm text-slate-300">
              {feedback.activityItems.length === 0
                ? 'No topics started yet—pick any roadmap to begin.'
                : 'No items match this filter.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredActivity.map((item) => (
              <div
                key={item.nodeId}
                data-testid={`activity-item-${item.nodeId}`}
                className="rounded-xl border border-sky-400/15 bg-[#0C1732]/65 p-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-medium text-sky-300">{item.trackName}</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        item.status === 'completed'
                          ? 'text-emerald-300'
                          : item.status === 'in-progress'
                            ? 'text-amber-300'
                            : 'text-slate-400'
                      }`}
                    >
                      {item.status === 'completed' ? (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {item.status === 'completed'
                        ? 'Completed'
                        : item.status === 'in-progress'
                          ? 'In Progress'
                          : 'Saved'}
                    </span>
                    {item.bookmarked ? (
                      <>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="inline-flex items-center gap-1 text-amber-300">
                          <Bookmark className="h-3 w-3" aria-hidden="true" />
                          Bookmarked
                        </span>
                      </>
                    ) : null}
                  </div>

                  <h3 className="text-sm font-semibold text-slate-100 font-display">
                    {item.nodeTitle}
                  </h3>

                  <p className="text-xs text-slate-400 tabular-nums">
                    Skills: {item.skillsCompleted}/{item.skillsTotal}
                    <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                    Quiz: {item.quizAnswered > 0 ? `${item.quizCorrect}/${item.quizTotal}` : 'Not taken'}
                    <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                    Exercise:{' '}
                    <span className={item.exerciseDone ? 'text-emerald-300' : 'text-slate-400'}>
                      {item.exerciseDone ? 'Practiced' : 'Pending'}
                    </span>
                  </p>

                  {item.note ? (
                    <div className="mt-2 rounded-lg border border-sky-400/15 bg-[#070E20]/80 px-3 py-2 text-xs text-slate-300 leading-relaxed">
                      <span className="font-semibold text-sky-300">Your note: </span>
                      {item.note}
                    </div>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenTopic(item.trackId, item.nodeId)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200 hover:bg-sky-500/20 transition-colors cursor-pointer shrink-0"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Topic</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Per-Track Feedback Breakdown */}
      <section
        aria-labelledby="section-track-feedback"
        className="space-y-4"
      >
        <h2
          id="section-track-feedback"
          className="text-base font-semibold text-slate-100 font-display"
        >
          Track-by-Track Feedback
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {feedback.trackFeedbacks.map((tf) => (
            <div
              key={tf.trackId}
              className="glass-node flex flex-col justify-between rounded-xl border border-sky-400/15 p-5 space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-sky-300">{tf.statusLabel}</span>
                  <span className="font-mono text-slate-300 tabular-nums">
                    {tf.completed}/{tf.total} ({tf.percentage}%)
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-slate-50 font-display">
                  {tf.trackName}
                </h3>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                    style={{ width: `${tf.percentage}%` }}
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  {tf.feedbackMessage}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400 tabular-nums">
                <span>
                  {tf.skillsCompleted}/{tf.skillsTotal} skills · {tf.exercisesCompleted} exercises
                </span>
                <button
                  type="button"
                  onClick={() =>
                    tf.suggestedNodeId
                      ? onOpenTopic(tf.trackId, tf.suggestedNodeId)
                      : onOpenTrack(tf.trackId)
                  }
                  className="font-medium text-sky-300 hover:text-sky-200 cursor-pointer shrink-0"
                >
                  {tf.suggestedNodeId ? 'Continue →' : 'View →'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Local Storage Backup, Import & Reset */}
      <section
        aria-labelledby="section-storage-tools"
        className="rounded-2xl border border-sky-400/15 glass-panel p-6 space-y-4"
      >
        <div>
          <h2
            id="section-storage-tools"
            className="text-base font-semibold text-slate-100 font-display"
          >
            Browser Storage, JSON Backup & Restore
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            All topic statuses, skill checklists, quiz scores, exercise code drafts, bookmarks, and personal notes are automatically saved in{' '}
            <code className="rounded bg-sky-500/12 px-1 py-0.5 font-mono text-sky-200">
              localStorage
            </code>
            . Export a JSON snapshot anytime or import a previous backup.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            data-testid="export-progress-btn"
            className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/15 px-3.5 py-2 text-xs font-medium text-sky-100 hover:bg-sky-500/25 transition-colors cursor-pointer"
          >
            {exportSuccess ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span className="text-emerald-200">Backup downloaded</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export Progress (JSON)</span>
              </>
            )}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
            aria-label="Import JSON progress backup"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            data-testid="import-progress-btn"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/40 hover:text-sky-100 transition-colors cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span>Import Backup (JSON)</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              data-testid="reset-progress-trigger"
              className="inline-flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-200 hover:bg-rose-500/20 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset All Progress</span>
            </button>
          ) : (
            <div
              data-testid="reset-confirm-group"
              className="flex flex-wrap items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-500/10 px-3 py-1.5"
            >
              <span className="text-xs text-rose-200">Erase all local progress?</span>
              <button
                type="button"
                onClick={handleConfirmReset}
                data-testid="confirm-reset-btn"
                className="rounded bg-rose-500/80 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300 hover:text-slate-100 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {importStatus ? (
          <p
            role="status"
            className={`text-xs font-medium ${
              importStatus.kind === 'success' ? 'text-emerald-300' : 'text-rose-300'
            }`}
          >
            {importStatus.message}
          </p>
        ) : null}
      </section>
    </section>
  );
}
