import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Code2,
  ExternalLink,
  FileText,
  HelpCircle,
  Lightbulb,
  ListChecks,
  PlayCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import type {
  CodeExample,
  NodeStatus,
  RoadmapNode,
  RoadmapTrack,
} from '../types/roadmap';
import {
  getAdjacentNodes,
  getNodeQuizStats,
  getNodeSkillProgress,
  TIER_META,
} from '../utils/roadmapLogic';
import { CodeBlock } from './CodeBlock';

interface StudyDrawerProps {
  node: RoadmapNode | null;
  track: RoadmapTrack | null;
  status: NodeStatus;
  checkedSkills: Record<string, boolean>;
  nodeQuizAnswers: Record<number, number>;
  exerciseCompleted: boolean;
  isBookmarked: boolean;
  topicNote: string;
  exerciseDraft: string | undefined;
  onClose: () => void;
  onSetStatus: (nodeId: string, status: NodeStatus) => void;
  onToggleSkill: (node: RoadmapNode, skillId: string) => void;
  onAnswerQuiz: (nodeId: string, questionIndex: number, optionIndex: number) => void;
  onResetQuiz: (nodeId: string) => void;
  onToggleExerciseCompleted: (nodeId: string) => void;
  onToggleBookmark: (nodeId: string) => void;
  onUpdateTopicNote: (nodeId: string, note: string) => void;
  onUpdateExerciseDraft: (nodeId: string, draft: string, starterCode: string) => void;
  onNavigateNode: (nodeId: string) => void;
}

const STATUS_OPTIONS: Array<{
  value: NodeStatus;
  label: string;
}> = [
  { value: 'not-started', label: 'Not Started' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const LANGUAGE_EXT: Record<CodeExample['language'], string> = {
  html: 'html',
  css: 'css',
  typescript: 'ts',
  javascript: 'js',
  python: 'py',
  sql: 'sql',
  bash: 'sh',
};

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

export function StudyDrawer({
  node,
  track,
  status,
  checkedSkills,
  nodeQuizAnswers,
  exerciseCompleted,
  isBookmarked,
  topicNote,
  exerciseDraft,
  onClose,
  onSetStatus,
  onToggleSkill,
  onAnswerQuiz,
  onResetQuiz,
  onToggleExerciseCompleted,
  onToggleBookmark,
  onUpdateTopicNote,
  onUpdateExerciseDraft,
  onNavigateNode,
}: StudyDrawerProps) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Reset collapsible hint/solution when switching nodes
  useEffect(() => {
    setShowHint(false);
    setShowSolution(false);
  }, [node?.id]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!node) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [node, onClose]);

  if (!node || !track) return null;

  const { prev, next } = getAdjacentNodes(track, node.id);
  const tierLabel = TIER_META[node.tier].label;
  const prerequisiteNodes = node.prerequisites
    .map((id) => track.nodes.find((n) => n.id === id))
    .filter((n): n is RoadmapNode => Boolean(n));

  const skillProgress = getNodeSkillProgress(node, checkedSkills);
  const quizStats = getNodeQuizStats(node, { [node.id]: nodeQuizAnswers });
  const youtubeLinks = node.resources.filter((r) => r.kind === 'youtube');
  const docLinks = node.resources.filter((r) => r.kind === 'docs');
  const ext = LANGUAGE_EXT[node.exercise.language] || 'txt';
  const currentDraft = exerciseDraft ?? node.exercise.starterCode;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#020612]/78 transition-opacity"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="study-drawer-title"
        data-testid="study-drawer"
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-sky-400/20 bg-[#081022]/96 shadow-2xl backdrop-blur-md"
      >
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-sky-400/15 px-6 py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="font-medium text-sky-300">{track.name}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{tierLabel}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{node.required ? 'Core Required' : 'Optional / Advanced'}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">{node.estimatedMinutes} min study</span>
            </div>
            <h2
              id="study-drawer-title"
              className="mt-1.5 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl font-display"
            >
              {node.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{node.subtitle}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(node.id)}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark topic for review'}
              data-testid="drawer-bookmark-btn"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
                isBookmarked
                  ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                  : 'border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/40 hover:text-slate-100'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-300 text-amber-300' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {isBookmarked ? 'Saved' : 'Bookmark'}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close study drawer"
              className="rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-400 transition-colors hover:border-sky-400/40 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-sky-400 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* Status Selector */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-sky-400/15 bg-[#0C1732]/70 p-4">
            <span className="text-xs font-medium text-slate-300">
              Topic Status
            </span>
            <div
              role="group"
              aria-label="Topic completion status"
              className="inline-flex flex-wrap gap-1.5"
            >
              {STATUS_OPTIONS.map((opt) => {
                const active = status === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSetStatus(node.id, opt.value)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
                      active
                        ? opt.value === 'completed'
                          ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                          : opt.value === 'in-progress'
                            ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                            : 'border-sky-400/50 bg-sky-500/20 text-sky-100'
                        : 'border-slate-700/80 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                    }`}
                  >
                    {opt.value === 'completed' ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : opt.value === 'in-progress' ? (
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prerequisites Links */}
          {prerequisiteNodes.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Prerequisites:</span>
              {prerequisiteNodes.map((prereq) => (
                <button
                  key={prereq.id}
                  type="button"
                  onClick={() => onNavigateNode(prereq.id)}
                  className="rounded-md border border-sky-400/20 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-200 hover:bg-sky-500/20 transition-colors cursor-pointer"
                >
                  {prereq.title}
                </button>
              ))}
            </div>
          ) : null}

          {/* 1. Granular Skills & Concepts Checklist */}
          <section
            aria-labelledby="section-checklist"
            className="rounded-xl border border-sky-400/20 bg-[#0B152D]/80 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <h3
                  id="section-checklist"
                  className="text-sm font-semibold text-slate-100 font-display"
                >
                  Skills & Concepts Checklist
                </h3>
              </div>
              <span
                data-testid="checklist-progress-label"
                className="font-mono text-xs text-slate-300 tabular-nums"
              >
                {skillProgress.completed}/{skillProgress.total} learned ·{' '}
                <span className="text-sky-300 font-semibold">
                  {skillProgress.percentage}%
                </span>
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Topic sub-skills learned"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={skillProgress.percentage}
              className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-200 ease-out"
                style={{ width: `${skillProgress.percentage}%` }}
              />
            </div>

            <ul className="mt-4 space-y-2">
              {node.skillsChecklist.map((skill) => {
                const checked = Boolean(checkedSkills[skill.id]);
                return (
                  <li key={skill.id}>
                    <label
                      className={`flex items-start gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                        checked
                          ? 'border-emerald-400/35 bg-emerald-500/[0.08] text-slate-100'
                          : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-sky-400/35'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleSkill(node, skill.id)}
                        data-testid={`skill-checkbox-${skill.id}`}
                        className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-slate-950 text-emerald-400 accent-emerald-400 cursor-pointer shrink-0"
                      />
                      <span className={checked ? 'text-slate-100' : 'text-slate-300'}>
                        {renderInlineCode(skill.label)}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* 2. Concept Summary */}
          <section aria-labelledby="section-summary">
            <h3
              id="section-summary"
              className="text-sm font-semibold text-slate-100 font-display"
            >
              Concept Summary
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300">
              {renderInlineCode(node.summary)}
            </p>
            <ul className="mt-4 space-y-2 border-t border-slate-800/90 pt-4">
              {node.keyPoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0"
                  />
                  <span>{renderInlineCode(point)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Key Definitions */}
          <section aria-labelledby="section-definitions">
            <div className="mb-3 flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <h3
                id="section-definitions"
                className="text-sm font-semibold text-slate-100 font-display"
              >
                Key Definitions
              </h3>
            </div>
            <dl className="grid gap-2.5 sm:grid-cols-2">
              {node.definitions.map((item) => (
                <div
                  key={item.term}
                  className="rounded-lg border border-sky-400/15 bg-[#0C1732]/65 p-3.5"
                >
                  <dt className="text-xs font-semibold tracking-wide text-sky-300 font-display">
                    {item.term}
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {renderInlineCode(item.definition)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 4. Syntax-Highlighted Code Example */}
          <section aria-labelledby="section-code">
            <h3
              id="section-code"
              className="mb-3 text-sm font-semibold text-slate-100 font-display"
            >
              Production Code Example
            </h3>
            <CodeBlock example={node.codeExample} />
          </section>

          {/* 5. Pro Engineer Tip / Gotcha */}
          <section
            aria-labelledby="section-protip"
            className="rounded-xl border border-amber-400/25 bg-amber-500/[0.06] p-5"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 text-amber-300 shrink-0"
                aria-hidden="true"
              />
              <div>
                <h3
                  id="section-protip"
                  className="text-sm font-semibold text-amber-200 font-display"
                >
                  Pro Engineer Tip: {renderInlineCode(node.proTip.title)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {renderInlineCode(node.proTip.body)}
                </p>
              </div>
            </div>
          </section>

          {/* 6. Personal Study Notes (Persisted in localStorage) */}
          <section
            aria-labelledby="section-notes"
            className="rounded-xl border border-sky-400/20 bg-[#0B152D]/80 p-5"
          >
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <h3
                  id="section-notes"
                  className="text-sm font-semibold text-slate-100 font-display"
                >
                  Personal Study Notes
                </h3>
              </div>
              <span className="text-[11px] text-slate-400">
                {topicNote.trim() ? 'Saved locally' : 'Auto-saved to browser'}
              </span>
            </div>
            <label htmlFor={`note-input-${node.id}`} className="sr-only">
              Personal notes for {node.title}
            </label>
            <textarea
              id={`note-input-${node.id}`}
              data-testid="topic-notes-input"
              value={topicNote}
              onChange={(e) => onUpdateTopicNote(node.id, e.target.value)}
              rows={3}
              placeholder="Write your mental model, edge cases to remember, or interview takeaways..."
              className="w-full rounded-lg border border-sky-400/20 bg-[#050A17] p-3 text-sm leading-relaxed text-slate-200 placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
            />
          </section>

          {/* 7. Hands-On Coding Exercise (Draft persisted in localStorage) */}
          <section
            aria-labelledby="section-exercise"
            className="rounded-xl border border-sky-400/20 bg-[#0B152D]/80 p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <h3
                  id="section-exercise"
                  className="text-sm font-semibold text-slate-100 font-display"
                >
                  Hands-On Exercise: {node.exercise.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onToggleExerciseCompleted(node.id)}
                aria-pressed={exerciseCompleted}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  exerciseCompleted
                    ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                    : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-sky-400/40 hover:text-slate-100'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{exerciseCompleted ? 'Practiced' : 'Mark Practiced'}</span>
              </button>
            </div>

            <p className="text-sm leading-relaxed text-slate-300">
              {renderInlineCode(node.exercise.prompt)}
            </p>

            {/* Interactive Practice Scratchpad */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono">
                  practice.{ext}
                  {exerciseDraft !== undefined &&
                  exerciseDraft !== node.exercise.starterCode
                    ? ' · draft saved'
                    : ''}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateExerciseDraft(
                      node.id,
                      node.exercise.starterCode,
                      node.exercise.starterCode
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset starter</span>
                </button>
              </div>
              <textarea
                aria-label="Practice code editor"
                data-testid="exercise-scratchpad"
                value={currentDraft}
                onChange={(e) =>
                  onUpdateExerciseDraft(
                    node.id,
                    e.target.value,
                    node.exercise.starterCode
                  )
                }
                rows={6}
                spellCheck={false}
                className="w-full rounded-lg border border-sky-400/20 bg-[#050A17] p-3.5 font-mono text-xs leading-relaxed text-slate-200 focus:border-sky-400/50 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
              />
            </div>

            {/* Collapsible Hint & Solution Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                aria-expanded={showHint}
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                {showHint ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                aria-expanded={showSolution}
                onClick={() => setShowSolution((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200 hover:bg-sky-500/20 transition-colors cursor-pointer"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showSolution ? 'Hide Solution' : 'Reveal Solution'}</span>
                {showSolution ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {showHint ? (
              <div
                data-testid="exercise-hint-panel"
                className="rounded-lg border border-amber-400/25 bg-amber-500/[0.06] p-3.5 text-xs leading-relaxed text-amber-100"
              >
                <span className="font-semibold text-amber-200">Hint: </span>
                {renderInlineCode(node.exercise.hint)}
              </div>
            ) : null}

            {showSolution ? (
              <div data-testid="exercise-solution-panel" className="pt-1">
                <CodeBlock
                  example={{
                    language: node.exercise.language,
                    filename: `solution.${ext}`,
                    code: node.exercise.solutionCode,
                  }}
                />
              </div>
            ) : null}
          </section>

          {/* 8. Expanded Interactive Knowledge Quiz */}
          <section
            aria-labelledby="section-quiz"
            className="rounded-xl border border-sky-400/20 bg-[#0B152D]/80 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3.5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <h3
                  id="section-quiz"
                  className="text-sm font-semibold text-slate-100 font-display"
                >
                  Interactive Quiz
                </h3>
              </div>

              <div className="flex items-center gap-3 text-xs tabular-nums">
                <span data-testid="quiz-score-label" className="font-mono text-slate-300">
                  Score:{' '}
                  <strong
                    className={
                      quizStats.passed ? 'text-emerald-300' : 'text-sky-300'
                    }
                  >
                    {quizStats.correct}/{quizStats.total}
                  </strong>
                  {quizStats.passed ? ' · Passed' : ''}
                </span>
                {quizStats.answered > 0 ? (
                  <button
                    type="button"
                    onClick={() => onResetQuiz(node.id)}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset quiz</span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="mt-4 space-y-6">
              {node.quiz.map((q, qIdx) => {
                const chosen = nodeQuizAnswers[qIdx];
                const hasAnswered = typeof chosen === 'number';
                const isCorrect = hasAnswered && chosen === q.correctIndex;

                return (
                  <div
                    key={qIdx}
                    data-testid={`quiz-question-${qIdx}`}
                    className="space-y-3 border-b border-slate-800/70 pb-5 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-medium leading-relaxed text-slate-200">
                      <span className="mr-2 font-mono text-xs text-sky-300">
                        Q{qIdx + 1}.
                      </span>
                      {renderInlineCode(q.question)}
                    </p>

                    <div className="space-y-2">
                      {q.options.map((option, optIdx) => {
                        const isChosen = chosen === optIdx;
                        const isAnswer = optIdx === q.correctIndex;

                        let optionClasses =
                          'border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-slate-100';
                        if (hasAnswered) {
                          if (isAnswer) {
                            optionClasses =
                              'border-emerald-400/50 bg-emerald-500/15 text-emerald-100';
                          } else if (isChosen) {
                            optionClasses =
                              'border-rose-400/50 bg-rose-500/15 text-rose-100';
                          } else {
                            optionClasses =
                              'border-slate-800 bg-slate-900/40 text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => onAnswerQuiz(node.id, qIdx, optIdx)}
                            aria-pressed={isChosen}
                            className={`flex w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${optionClasses}`}
                          >
                            <span className="font-mono text-xs text-slate-400 mt-0.5 shrink-0">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span className="flex-1">{renderInlineCode(option)}</span>
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered ? (
                      <div
                        role="status"
                        className={`rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                            : 'border-amber-400/30 bg-amber-500/10 text-amber-100'
                        }`}
                      >
                        <span className="font-semibold">
                          {isCorrect ? 'Correct: ' : 'Not quite: '}
                        </span>
                        <span className="text-slate-200">
                          {renderInlineCode(q.explanation)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 9. Curated YouTube Resource Links & Official Docs */}
          <section aria-labelledby="section-resources" className="space-y-3">
            <h3
              id="section-resources"
              className="text-sm font-semibold text-slate-100 font-display"
            >
              Watch & Go Deeper (YouTube & Official Docs)
            </h3>

            <div className="grid gap-2.5">
              {youtubeLinks.map((res) => (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-lg border border-sky-400/15 bg-[#0C1732]/60 px-4 py-3 text-left transition-colors hover:border-sky-400/45 hover:bg-sky-500/10"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <PlayCircle
                      className="h-4 w-4 text-rose-400 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-200 group-hover:text-sky-200">
                        {res.title}
                      </p>
                      <p className="text-xs text-slate-400">{res.creatorOrSource}</p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-slate-500 group-hover:text-sky-300 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}

              {docLinks.map((res) => (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-lg border border-sky-400/15 bg-[#0C1732]/60 px-4 py-3 text-left transition-colors hover:border-sky-400/45 hover:bg-sky-500/10"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <BookMarked
                      className="h-4 w-4 text-sky-400 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-200 group-hover:text-sky-200">
                        {res.title}
                      </p>
                      <p className="text-xs text-slate-400">{res.creatorOrSource}</p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-slate-500 group-hover:text-sky-300 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* Drawer Footer Navigation */}
        <div className="flex items-center justify-between gap-4 border-t border-sky-400/15 bg-[#070E20]/90 px-6 py-4">
          {prev ? (
            <button
              type="button"
              onClick={() => onNavigateNode(prev.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/40 hover:text-sky-200 transition-colors cursor-pointer max-w-[46%]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{prev.title}</span>
            </button>
          ) : (
            <span />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => onNavigateNode(next.id)}
              className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/15 px-3.5 py-2 text-xs font-medium text-sky-100 hover:bg-sky-500/25 transition-colors cursor-pointer max-w-[46%]"
            >
              <span className="truncate">{next.title}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-500/25 transition-colors cursor-pointer"
            >
              <span>Finish track review</span>
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
