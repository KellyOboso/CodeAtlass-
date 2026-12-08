import type {
  AppView,
  CompletedWorkItem,
  GlossaryEntry,
  LearningFeedbackReport,
  LearningState,
  LearningSummaryStats,
  NodeStatus,
  OverallProgressStats,
  ProgressMap,
  QuizReviewItem,
  RoadmapNode,
  RoadmapTrack,
  SearchMatch,
  TierId,
  TrackFeedbackItem,
  TrackId,
  TrackProgressStats,
  UiSessionState,
} from '../types/roadmap';

export const PROGRESS_STORAGE_KEY = 'codeatlas_roadmap_progress_v1';
export const LEARNING_STATE_STORAGE_KEY = 'codeatlas_learning_state_v1';
export const UI_SESSION_STORAGE_KEY = 'codeatlas_ui_session_v1';

export const TIER_ORDER: TierId[] = ['foundations', 'intermediate', 'pro-mastery'];

export const TIER_META: Record<
  TierId,
  { label: string; description: string; stepNumber: string }
> = {
  foundations: {
    label: 'Foundations',
    description: 'Core mental models and essential building blocks',
    stepNumber: '01',
  },
  intermediate: {
    label: 'Intermediate',
    description: 'Applied patterns, composition, and real-world architecture',
    stepNumber: '02',
  },
  'pro-mastery': {
    label: 'Pro Mastery',
    description: 'Deep internals, performance engineering, and production scale',
    stepNumber: '03',
  },
};

export function createEmptyLearningState(): LearningState {
  return {
    nodeStatuses: {},
    checkedSkills: {},
    quizAnswers: {},
    completedExercises: {},
    topicNotes: {},
    bookmarkedNodes: {},
    exerciseDrafts: {},
    dailySkillGoal: 3,
    dailyActivityCounts: {},
    lastStudiedNodeId: null,
    lastStudiedAt: null,
    studyDates: [],
  };
}

export function createDefaultUiSession(): UiSessionState {
  return {
    activeView: 'home',
    activeTrackId: 'html',
  };
}

export function parseStoredUiSession(
  raw: string | null,
  validTrackIds: TrackId[]
): UiSessionState {
  const fallback = createDefaultUiSession();
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return fallback;
    }
    const obj = parsed as Record<string, unknown>;
    const activeView: AppView =
      obj.activeView === 'home' ||
      obj.activeView === 'roadmap' ||
      obj.activeView === 'progress'
        ? obj.activeView
        : fallback.activeView;

    const activeTrackId: TrackId =
      typeof obj.activeTrackId === 'string' &&
      validTrackIds.includes(obj.activeTrackId as TrackId)
        ? (obj.activeTrackId as TrackId)
        : fallback.activeTrackId;

    return { activeView, activeTrackId };
  } catch {
    return fallback;
  }
}

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftDateString(dateStr: string, deltaDays: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return '';
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const d = new Date(Date.UTC(year, month, day));
  d.setUTCDate(d.getUTCDate() + deltaDays);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const da = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${da}`;
}

function isValidDateString(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function calculateStudyStreak(studyDates: string[], todayStr: string): number {
  if (!isValidDateString(todayStr) || studyDates.length === 0) return 0;
  const dateSet = new Set(studyDates.filter(isValidDateString));
  if (dateSet.size === 0) return 0;

  let cursor = todayStr;
  if (!dateSet.has(cursor)) {
    const yesterday = shiftDateString(todayStr, -1);
    if (!dateSet.has(yesterday)) {
      return 0;
    }
    cursor = yesterday;
  }

  let streak = 0;
  while (cursor && dateSet.has(cursor)) {
    streak += 1;
    cursor = shiftDateString(cursor, -1);
  }
  return streak;
}

export function recordStudyActivity(
  state: LearningState,
  nodeId: string | null,
  todayStr: string,
  incrementDailyAction: boolean = false,
  timestampIso: string = new Date().toISOString()
): LearningState {
  const hasToday = state.studyDates.includes(todayStr);
  const nextStudyDates = hasToday
    ? state.studyDates
    : [...state.studyDates, todayStr].sort();

  const nextDailyCounts = incrementDailyAction
    ? {
        ...state.dailyActivityCounts,
        [todayStr]: (state.dailyActivityCounts[todayStr] ?? 0) + 1,
      }
    : state.dailyActivityCounts;

  return {
    ...state,
    lastStudiedNodeId: nodeId ?? state.lastStudiedNodeId,
    lastStudiedAt: timestampIso,
    studyDates: nextStudyDates,
    dailyActivityCounts: nextDailyCounts,
  };
}

export function getNodeStatus(progress: ProgressMap, nodeId: string): NodeStatus {
  const status = progress[nodeId];
  if (status === 'in-progress' || status === 'completed') {
    return status;
  }
  return 'not-started';
}

export function cycleNodeStatus(current: NodeStatus): NodeStatus {
  if (current === 'not-started') return 'in-progress';
  if (current === 'in-progress') return 'completed';
  return 'not-started';
}

export function setNodeStatusInState(
  state: LearningState,
  nodeId: string,
  status: NodeStatus,
  todayStr: string
): LearningState {
  const nextStatuses = { ...state.nodeStatuses };
  if (status === 'not-started') {
    delete nextStatuses[nodeId];
    return {
      ...state,
      nodeStatuses: nextStatuses,
    };
  }
  nextStatuses[nodeId] = status;
  return recordStudyActivity(
    {
      ...state,
      nodeStatuses: nextStatuses,
    },
    nodeId,
    todayStr,
    status === 'completed'
  );
}

export function cycleNodeStatusInState(
  state: LearningState,
  nodeId: string,
  todayStr: string
): LearningState {
  const current = getNodeStatus(state.nodeStatuses, nodeId);
  return setNodeStatusInState(state, nodeId, cycleNodeStatus(current), todayStr);
}

export function getNodeSkillProgress(
  node: RoadmapNode,
  checkedSkills: Record<string, boolean>
): { completed: number; total: number; percentage: number } {
  const total = node.skillsChecklist.length;
  if (total === 0) return { completed: 0, total: 0, percentage: 0 };
  let completed = 0;
  for (const item of node.skillsChecklist) {
    if (checkedSkills[item.id]) {
      completed += 1;
    }
  }
  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100),
  };
}

export function toggleSkillCheck(
  state: LearningState,
  node: RoadmapNode,
  skillId: string,
  todayStr: string
): LearningState {
  const nextCheckedSkills = { ...state.checkedSkills };
  const willCheck = !nextCheckedSkills[skillId];
  if (willCheck) {
    nextCheckedSkills[skillId] = true;
  } else {
    delete nextCheckedSkills[skillId];
  }

  const { completed, total } = getNodeSkillProgress(node, nextCheckedSkills);
  const nextStatuses = { ...state.nodeStatuses };

  if (total > 0) {
    if (completed === 0) {
      delete nextStatuses[node.id];
    } else if (completed >= total) {
      nextStatuses[node.id] = 'completed';
    } else {
      nextStatuses[node.id] = 'in-progress';
    }
  }

  const nextState: LearningState = {
    ...state,
    checkedSkills: nextCheckedSkills,
    nodeStatuses: nextStatuses,
  };

  return willCheck
    ? recordStudyActivity(nextState, node.id, todayStr, true)
    : {
        ...nextState,
        lastStudiedNodeId: node.id,
      };
}

export function answerQuizQuestion(
  state: LearningState,
  nodeId: string,
  questionIndex: number,
  optionIndex: number,
  todayStr: string
): LearningState {
  const existingNodeAnswers = state.quizAnswers[nodeId] ?? {};
  const isFirstAnswerForQ = typeof existingNodeAnswers[questionIndex] !== 'number';
  const nextState: LearningState = {
    ...state,
    quizAnswers: {
      ...state.quizAnswers,
      [nodeId]: {
        ...existingNodeAnswers,
        [questionIndex]: optionIndex,
      },
    },
  };
  return recordStudyActivity(nextState, nodeId, todayStr, isFirstAnswerForQ);
}

export function resetNodeQuiz(state: LearningState, nodeId: string): LearningState {
  if (!state.quizAnswers[nodeId]) return state;
  const nextQuizAnswers = { ...state.quizAnswers };
  delete nextQuizAnswers[nodeId];
  return {
    ...state,
    quizAnswers: nextQuizAnswers,
  };
}

export function getNodeQuizStats(
  node: RoadmapNode,
  quizAnswers: Record<string, Record<number, number>>
): { answered: number; correct: number; total: number; passed: boolean } {
  const total = node.quiz.length;
  if (total === 0) {
    return { answered: 0, correct: 0, total: 0, passed: false };
  }
  const answers = quizAnswers[node.id] ?? {};
  let answered = 0;
  let correct = 0;

  node.quiz.forEach((q, idx) => {
    const chosen = answers[idx];
    if (typeof chosen === 'number') {
      answered += 1;
      if (chosen === q.correctIndex) {
        correct += 1;
      }
    }
  });

  const passThreshold = Math.ceil(total * 0.75);
  const passed = answered === total && correct >= passThreshold;

  return { answered, correct, total, passed };
}

export function toggleExerciseCompleted(
  state: LearningState,
  nodeId: string,
  todayStr: string
): LearningState {
  const nextCompleted = { ...state.completedExercises };
  const willMark = !nextCompleted[nodeId];
  if (willMark) {
    nextCompleted[nodeId] = true;
  } else {
    delete nextCompleted[nodeId];
  }

  const nextState: LearningState = {
    ...state,
    completedExercises: nextCompleted,
  };

  return willMark ? recordStudyActivity(nextState, nodeId, todayStr, true) : nextState;
}

export function updateTopicNote(
  state: LearningState,
  nodeId: string,
  noteText: string
): LearningState {
  const nextNotes = { ...state.topicNotes };
  if (!noteText.trim()) {
    delete nextNotes[nodeId];
  } else {
    nextNotes[nodeId] = noteText;
  }
  return {
    ...state,
    topicNotes: nextNotes,
  };
}

export function toggleBookmarkNode(
  state: LearningState,
  nodeId: string
): LearningState {
  const nextBookmarks = { ...state.bookmarkedNodes };
  if (nextBookmarks[nodeId]) {
    delete nextBookmarks[nodeId];
  } else {
    nextBookmarks[nodeId] = true;
  }
  return {
    ...state,
    bookmarkedNodes: nextBookmarks,
  };
}

export function updateExerciseDraft(
  state: LearningState,
  nodeId: string,
  draft: string,
  starterCode: string
): LearningState {
  const nextDrafts = { ...state.exerciseDrafts };
  if (draft === starterCode) {
    delete nextDrafts[nodeId];
  } else {
    nextDrafts[nodeId] = draft;
  }
  return {
    ...state,
    exerciseDrafts: nextDrafts,
  };
}

export function setDailySkillGoal(
  state: LearningState,
  goal: number
): LearningState {
  const clamped = Math.max(1, Math.min(20, Math.round(goal)));
  return {
    ...state,
    dailySkillGoal: clamped,
  };
}

export function resetTrackInState(
  state: LearningState,
  track: RoadmapTrack
): LearningState {
  const nextStatuses = { ...state.nodeStatuses };
  const nextSkills = { ...state.checkedSkills };
  const nextQuiz = { ...state.quizAnswers };
  const nextExercises = { ...state.completedExercises };
  const nextNotes = { ...state.topicNotes };
  const nextBookmarks = { ...state.bookmarkedNodes };
  const nextDrafts = { ...state.exerciseDrafts };

  for (const node of track.nodes) {
    delete nextStatuses[node.id];
    delete nextQuiz[node.id];
    delete nextExercises[node.id];
    delete nextNotes[node.id];
    delete nextBookmarks[node.id];
    delete nextDrafts[node.id];
    for (const item of node.skillsChecklist) {
      delete nextSkills[item.id];
    }
  }

  return {
    ...state,
    nodeStatuses: nextStatuses,
    checkedSkills: nextSkills,
    quizAnswers: nextQuiz,
    completedExercises: nextExercises,
    topicNotes: nextNotes,
    bookmarkedNodes: nextBookmarks,
    exerciseDrafts: nextDrafts,
  };
}

export function computeTrackProgress(
  track: RoadmapTrack,
  progress: ProgressMap
): TrackProgressStats {
  let completed = 0;
  let inProgress = 0;
  let notStarted = 0;

  for (const node of track.nodes) {
    const status = getNodeStatus(progress, node.id);
    if (status === 'completed') completed += 1;
    else if (status === 'in-progress') inProgress += 1;
    else notStarted += 1;
  }

  const total = track.nodes.length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    trackId: track.id,
    total,
    completed,
    inProgress,
    notStarted,
    percentage,
  };
}

export function computeOverallProgress(
  tracks: RoadmapTrack[],
  progress: ProgressMap
): OverallProgressStats {
  let total = 0;
  let completed = 0;
  let inProgress = 0;
  let notStarted = 0;

  for (const track of tracks) {
    const stats = computeTrackProgress(track, progress);
    total += stats.total;
    completed += stats.completed;
    inProgress += stats.inProgress;
    notStarted += stats.notStarted;
  }

  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    inProgress,
    notStarted,
    percentage,
  };
}

export function computeLearningSummary(
  tracks: RoadmapTrack[],
  state: LearningState,
  todayStr: string
): LearningSummaryStats {
  let totalSkills = 0;
  let completedSkills = 0;
  let quizzesPassed = 0;
  let totalQuizzes = 0;
  let exercisesCompleted = 0;
  let notesCount = 0;
  let bookmarksCount = 0;

  for (const track of tracks) {
    for (const node of track.nodes) {
      const skillStats = getNodeSkillProgress(node, state.checkedSkills);
      totalSkills += skillStats.total;
      completedSkills += skillStats.completed;

      if (node.quiz.length > 0) {
        totalQuizzes += 1;
        if (getNodeQuizStats(node, state.quizAnswers).passed) {
          quizzesPassed += 1;
        }
      }

      if (state.completedExercises[node.id]) {
        exercisesCompleted += 1;
      }

      if (state.topicNotes[node.id]?.trim()) {
        notesCount += 1;
      }

      if (state.bookmarkedNodes[node.id]) {
        bookmarksCount += 1;
      }
    }
  }

  return {
    totalSkills,
    completedSkills,
    quizzesPassed,
    totalQuizzes,
    exercisesCompleted,
    notesCount,
    bookmarksCount,
    currentStreakDays: calculateStudyStreak(state.studyDates, todayStr),
    overallProgress: computeOverallProgress(tracks, state.nodeStatuses),
  };
}

export function generateLearningFeedback(
  tracks: RoadmapTrack[],
  state: LearningState,
  todayStr: string
): LearningFeedbackReport {
  const summary = computeLearningSummary(tracks, state, todayStr);
  const trackFeedbacks: TrackFeedbackItem[] = [];
  const quizReviews: QuizReviewItem[] = [];
  const activityItems: CompletedWorkItem[] = [];
  const recommendedNextNodes: LearningFeedbackReport['recommendedNextNodes'] = [];

  let totalRemainingMinutes = 0;
  let totalQuizQuestionsAttempted = 0;
  let totalQuizQuestionsCorrect = 0;

  for (const track of tracks) {
    const trackStats = computeTrackProgress(track, state.nodeStatuses);
    let trackSkillsCompleted = 0;
    let trackSkillsTotal = 0;
    let trackQuizzesPassed = 0;
    let trackQuizzesAttempted = 0;
    let trackTotalQuizzes = 0;
    let trackExercises = 0;
    let trackRemainingMinutes = 0;
    let suggestedNode: RoadmapNode | null = null;
    let lowQuizNodeTitle: string | null = null;

    const orderedNodes = [...track.nodes].sort((a, b) => a.order - b.order);

    for (const node of orderedNodes) {
      const status = getNodeStatus(state.nodeStatuses, node.id);
      const skillStats = getNodeSkillProgress(node, state.checkedSkills);
      const quizStats = getNodeQuizStats(node, state.quizAnswers);
      const exerciseDone = Boolean(state.completedExercises[node.id]);
      const bookmarked = Boolean(state.bookmarkedNodes[node.id]);
      const note = state.topicNotes[node.id] ?? '';

      trackSkillsCompleted += skillStats.completed;
      trackSkillsTotal += skillStats.total;

      if (status !== 'completed') {
        trackRemainingMinutes += node.estimatedMinutes;
        totalRemainingMinutes += node.estimatedMinutes;

        // Suggest first prerequisite-ready unfinished node in this track
        if (!suggestedNode) {
          const prereqsMet = node.prerequisites.every(
            (pid) => getNodeStatus(state.nodeStatuses, pid) === 'completed'
          );
          if (prereqsMet) {
            suggestedNode = node;
          }
        }
      }

      if (node.quiz.length > 0) {
        trackTotalQuizzes += 1;
        if (quizStats.answered > 0) {
          trackQuizzesAttempted += 1;
          totalQuizQuestionsAttempted += quizStats.answered;
          totalQuizQuestionsCorrect += quizStats.correct;
          if (quizStats.passed) trackQuizzesPassed += 1;
          else if (!lowQuizNodeTitle && quizStats.answered === quizStats.total) {
            lowQuizNodeTitle = node.title;
          }

          const accuracyPct = Math.round((quizStats.correct / quizStats.answered) * 100);
          let quizFeedback = '';
          if (quizStats.answered < quizStats.total) {
            quizFeedback = `In progress (${quizStats.answered}/${quizStats.total} answered) — finish the remaining questions to lock in your score.`;
          } else if (quizStats.passed) {
            quizFeedback =
              accuracyPct === 100
                ? 'Perfect score — strong conceptual and debugging mastery.'
                : 'Passed (>=75%) — review any missed question explanation for 100% recall.';
          } else {
            quizFeedback =
              'Below 75% pass bar — revisit the Concept Summary, Pro Tip, and retake this quiz.';
          }

          quizReviews.push({
            nodeId: node.id,
            nodeTitle: node.title,
            trackId: track.id,
            trackName: track.name,
            answered: quizStats.answered,
            correct: quizStats.correct,
            total: quizStats.total,
            accuracyPct,
            passed: quizStats.passed,
            feedback: quizFeedback,
          });
        }
      }

      if (exerciseDone) {
        trackExercises += 1;
      }

      const hasAnyActivity =
        status !== 'not-started' ||
        skillStats.completed > 0 ||
        quizStats.answered > 0 ||
        exerciseDone ||
        bookmarked ||
        note.trim().length > 0;

      if (hasAnyActivity) {
        activityItems.push({
          nodeId: node.id,
          nodeTitle: node.title,
          trackId: track.id,
          trackName: track.name,
          status,
          skillsCompleted: skillStats.completed,
          skillsTotal: skillStats.total,
          quizCorrect: quizStats.correct,
          quizTotal: quizStats.total,
          quizAnswered: quizStats.answered,
          quizPassed: quizStats.passed,
          exerciseDone,
          bookmarked,
          note: note.trim(),
        });
      }
    }

    // Fallback suggested node if all remaining have unmet prereqs
    if (!suggestedNode) {
      suggestedNode =
        orderedNodes.find((n) => getNodeStatus(state.nodeStatuses, n.id) !== 'completed') ??
        null;
    }

    if (suggestedNode && recommendedNextNodes.length < 3) {
      const st = getNodeStatus(state.nodeStatuses, suggestedNode.id);
      recommendedNextNodes.push({
        node: suggestedNode,
        trackName: track.name,
        reason:
          st === 'in-progress'
            ? 'Already in progress — finish remaining sub-skills & quiz'
            : suggestedNode.prerequisites.length === 0
              ? 'Entry foundation topic ready to start'
              : 'All prerequisites completed — ready to unlock next',
      });
    }

    let statusLabel = 'Not Started';
    let feedbackMessage = `Start with "${orderedNodes[0]?.title ?? track.name}" to build core ${track.shortName} fluency.`;

    if (trackStats.percentage === 100) {
      statusLabel = 'Track Mastered';
      feedbackMessage =
        trackQuizzesPassed === trackTotalQuizzes
          ? `Outstanding! All ${trackStats.total} topics and all ${trackTotalQuizzes} quizzes passed.`
          : `All ${trackStats.total} topics marked complete — pass ${trackTotalQuizzes - trackQuizzesPassed} remaining quizzes to verify full mastery.`;
    } else if (lowQuizNodeTitle) {
      statusLabel = 'Reinforce Concepts';
      feedbackMessage = `Good momentum (${trackStats.percentage}%), though "${lowQuizNodeTitle}" scored under 75%. Review its Pro Tip and retake the quiz.`;
    } else if (trackStats.completed + trackStats.inProgress > 0 || trackSkillsCompleted > 0) {
      statusLabel = trackStats.percentage >= 50 ? 'Strong Progress' : 'In Progress';
      feedbackMessage = suggestedNode
        ? `${trackStats.completed}/${trackStats.total} topics complete (${trackSkillsCompleted}/${trackSkillsTotal} sub-skills). Next recommended: "${suggestedNode.title}".`
        : `${trackStats.completed}/${trackStats.total} topics completed.`;
    }

    trackFeedbacks.push({
      trackId: track.id,
      trackName: track.name,
      completed: trackStats.completed,
      total: trackStats.total,
      percentage: trackStats.percentage,
      skillsCompleted: trackSkillsCompleted,
      skillsTotal: trackSkillsTotal,
      quizzesPassed: trackQuizzesPassed,
      quizzesAttempted: trackQuizzesAttempted,
      totalQuizzes: trackTotalQuizzes,
      exercisesCompleted: trackExercises,
      remainingMinutes: trackRemainingMinutes,
      statusLabel,
      feedbackMessage,
      suggestedNodeId: suggestedNode?.id ?? null,
      suggestedNodeTitle: suggestedNode?.title ?? null,
    });
  }

  const averageQuizAccuracyPct =
    totalQuizQuestionsAttempted > 0
      ? Math.round((totalQuizQuestionsCorrect / totalQuizQuestionsAttempted) * 100)
      : null;

  const pct = summary.overallProgress.percentage;
  let readinessTier: LearningFeedbackReport['readinessTier'] = 'Getting Started';
  if (pct >= 80 && summary.quizzesPassed >= Math.floor(summary.totalQuizzes * 0.6)) {
    readinessTier = 'Production Ready';
  } else if (pct >= 35 || summary.completedSkills >= 25) {
    readinessTier = 'Intermediate Practitioner';
  } else if (
    summary.overallProgress.completed > 0 ||
    summary.overallProgress.inProgress > 0 ||
    summary.completedSkills > 0 ||
    quizReviews.length > 0
  ) {
    readinessTier = 'Building Momentum';
  }

  const strengths: string[] = [];
  const focusAreas: string[] = [];

  if (summary.currentStreakDays >= 3) {
    strengths.push(`Consistent ${summary.currentStreakDays}-day study streak shows strong daily habit formation.`);
  } else if (summary.currentStreakDays >= 1) {
    strengths.push(`Active ${summary.currentStreakDays}-day study streak started — keep checking off at least ${state.dailySkillGoal} items daily.`);
  }

  if (averageQuizAccuracyPct !== null && averageQuizAccuracyPct >= 80) {
    strengths.push(`High quiz accuracy (${averageQuizAccuracyPct}% across ${quizReviews.length} ${quizReviews.length === 1 ? 'topic' : 'topics'}) demonstrates genuine understanding.`);
  }

  if (summary.exercisesCompleted >= 3) {
    strengths.push(`Hands-on focus: you have practiced ${summary.exercisesCompleted} coding exercises instead of passively reading.`);
  }

  if (summary.notesCount >= 1) {
    strengths.push(`Personal study notes saved across ${summary.notesCount} ${summary.notesCount === 1 ? 'topic' : 'topics'} for quick interview revision.`);
  }

  const completedTracks = trackFeedbacks.filter((t) => t.percentage === 100);
  if (completedTracks.length > 0) {
    strengths.push(`Completed ${completedTracks.map((t) => t.trackName).join(', ')} track mastery.`);
  }

  if (strengths.length === 0) {
    strengths.push('Clean slate ready: every completed sub-skill, quiz, and note is saved automatically in your browser.');
  }

  const failedQuizzes = quizReviews.filter(
    (q) => q.answered === q.total && !q.passed
  );
  if (failedQuizzes.length > 0) {
    focusAreas.push(
      `Retake ${failedQuizzes.length} ${failedQuizzes.length === 1 ? 'quiz' : 'quizzes'} scoring under 75% (${failedQuizzes
        .slice(0, 2)
        .map((q) => q.nodeTitle)
        .join(', ')}).`
    );
  }

  if (summary.completedSkills > 0 && summary.exercisesCompleted === 0) {
    focusAreas.push('Try the Hands-On Coding Exercise inside your active topics to turn reading into muscle memory.');
  }

  if (summary.overallProgress.completed > 0 && quizReviews.length < summary.overallProgress.completed) {
    focusAreas.push('Validate completed topics by finishing their 4-question Interactive Quiz (aim for >=75%).');
  }

  if (summary.notesCount === 0 && summary.completedSkills > 0) {
    focusAreas.push('Jot 1–2 personal takeaways inside the Topic Notes box so your future self has fast revision summaries.');
  }

  if (focusAreas.length === 0 && pct < 100) {
    const nextItem = recommendedNextNodes[0];
    if (nextItem) {
      focusAreas.push(`Continue with "${nextItem.node.title}" (${nextItem.trackName}) to unlock the next tier.`);
    }
  }

  let headline = 'Begin your first topic to unlock personalized feedback';
  let overallCoachingNote =
    'Check off sub-skills, run through the coding exercises, and take topic quizzes—your browser saves everything automatically so you never start over.';

  if (activityItems.length > 0) {
    headline = `${summary.overallProgress.completed}/${summary.overallProgress.total} topics mastered · ${summary.completedSkills} sub-skills verified`;
    overallCoachingNote =
      failedQuizzes.length > 0
        ? `You have built ${summary.completedSkills} checked skills across ${trackFeedbacks.filter((t) => t.skillsCompleted > 0 || t.completed > 0).length} active tracks. Focus next on reviewing ${failedQuizzes[0].nodeTitle} (${failedQuizzes[0].accuracyPct}% quiz score) before advancing.`
        : averageQuizAccuracyPct !== null
          ? averageQuizAccuracyPct >= 75
            ? `Strong work: you are averaging ${averageQuizAccuracyPct}% on quizzes with ${summary.exercisesCompleted} exercises practiced. Keep your ${state.dailySkillGoal}-action daily target rolling!`
            : `Keep refining: you are averaging ${averageQuizAccuracyPct}% across answered quiz questions. Review missed explanations and retake quizzes to pass the 75% mastery bar.`
          : `You have completed ${summary.completedSkills} sub-skills so far. Take a topic quiz next to get accuracy feedback on what stuck.`;
  }

  return {
    readinessTier,
    headline,
    overallCoachingNote,
    strengths,
    focusAreas,
    recommendedNextNodes,
    quizReviews,
    averageQuizAccuracyPct,
    trackFeedbacks,
    activityItems,
    todayProgressCount: state.dailyActivityCounts[todayStr] ?? 0,
    totalRemainingMinutes,
  };
}

export function buildGlossaryEntries(tracks: RoadmapTrack[]): GlossaryEntry[] {
  const entries: GlossaryEntry[] = [];

  for (const track of tracks) {
    for (const node of track.nodes) {
      node.definitions.forEach((def, idx) => {
        entries.push({
          id: `${node.id}::${idx}`,
          term: def.term,
          definition: def.definition,
          nodeId: node.id,
          nodeTitle: node.title,
          trackId: track.id,
          trackName: track.name,
        });
      });
    }
  }

  entries.sort((a, b) => {
    const cmp = a.term.localeCompare(b.term, 'en', { sensitivity: 'base' });
    if (cmp !== 0) return cmp;
    return a.id.localeCompare(b.id);
  });

  return entries;
}

export function filterGlossaryEntries(
  entries: GlossaryEntry[],
  rawQuery: string,
  trackFilter: TrackId | 'all'
): GlossaryEntry[] {
  const query = rawQuery.trim().toLowerCase();
  return entries.filter((entry) => {
    if (trackFilter !== 'all' && entry.trackId !== trackFilter) {
      return false;
    }
    if (!query) return true;
    return (
      entry.term.toLowerCase().includes(query) ||
      entry.definition.toLowerCase().includes(query) ||
      entry.nodeTitle.toLowerCase().includes(query)
    );
  });
}

export function groupNodesByTier(
  nodes: RoadmapNode[]
): Record<TierId, RoadmapNode[]> {
  const grouped: Record<TierId, RoadmapNode[]> = {
    foundations: [],
    intermediate: [],
    'pro-mastery': [],
  };

  for (const node of nodes) {
    grouped[node.tier].push(node);
  }

  for (const tier of TIER_ORDER) {
    grouped[tier].sort((a, b) => a.order - b.order);
  }

  return grouped;
}

export function getPrerequisiteEdges(
  track: RoadmapTrack
): Array<{ fromId: string; toId: string }> {
  const validIds = new Set(track.nodes.map((n) => n.id));
  const edges: Array<{ fromId: string; toId: string }> = [];

  for (const node of track.nodes) {
    for (const prereqId of node.prerequisites) {
      if (validIds.has(prereqId)) {
        edges.push({ fromId: prereqId, toId: node.id });
      }
    }
  }

  return edges;
}

export function searchCurriculum(
  tracks: RoadmapTrack[],
  rawQuery: string
): SearchMatch[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const matches: SearchMatch[] = [];

  for (const track of tracks) {
    for (const node of track.nodes) {
      const matchedIn: SearchMatch['matchedIn'] = [];

      if (node.title.toLowerCase().includes(query)) matchedIn.push('title');
      if (node.subtitle.toLowerCase().includes(query)) matchedIn.push('subtitle');
      if (
        node.summary.toLowerCase().includes(query) ||
        node.keyPoints.some((kp) => kp.toLowerCase().includes(query))
      ) {
        matchedIn.push('summary');
      }
      if (
        node.codeExample.code.toLowerCase().includes(query) ||
        node.codeExample.filename.toLowerCase().includes(query) ||
        node.exercise.prompt.toLowerCase().includes(query) ||
        node.exercise.solutionCode.toLowerCase().includes(query)
      ) {
        matchedIn.push('code');
      }
      if (
        node.proTip.title.toLowerCase().includes(query) ||
        node.proTip.body.toLowerCase().includes(query)
      ) {
        matchedIn.push('proTip');
      }
      if (
        node.quiz.some(
          (q) =>
            q.question.toLowerCase().includes(query) ||
            q.explanation.toLowerCase().includes(query)
        )
      ) {
        matchedIn.push('quiz');
      }
      if (
        node.definitions.some(
          (d) =>
            d.term.toLowerCase().includes(query) ||
            d.definition.toLowerCase().includes(query)
        )
      ) {
        matchedIn.push('definitions');
      }
      if (
        node.skillsChecklist.some((item) => item.label.toLowerCase().includes(query))
      ) {
        matchedIn.push('checklist');
      }

      if (matchedIn.length > 0) {
        matches.push({
          node,
          trackName: track.name,
          matchedIn,
        });
      }
    }
  }

  matches.sort((a, b) => {
    const aScore = a.matchedIn.includes('title')
      ? 3
      : a.matchedIn.includes('definitions')
        ? 2
        : a.matchedIn.includes('subtitle')
          ? 1
          : 0;
    const bScore = b.matchedIn.includes('title')
      ? 3
      : b.matchedIn.includes('definitions')
        ? 2
        : b.matchedIn.includes('subtitle')
          ? 1
          : 0;
    if (bScore !== aScore) return bScore - aScore;
    return a.node.order - b.node.order;
  });

  return matches;
}

export function parseStoredProgress(raw: string | null): ProgressMap {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: ProgressMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (val === 'not-started' || val === 'in-progress' || val === 'completed') {
        clean[key] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function sanitizeLearningStateObject(obj: Record<string, unknown>): LearningState {
  const nodeStatuses: ProgressMap = {};
  if (obj.nodeStatuses && typeof obj.nodeStatuses === 'object' && !Array.isArray(obj.nodeStatuses)) {
    for (const [key, val] of Object.entries(obj.nodeStatuses as Record<string, unknown>)) {
      if (val === 'not-started' || val === 'in-progress' || val === 'completed') {
        nodeStatuses[key] = val;
      }
    }
  }

  const checkedSkills: Record<string, boolean> = {};
  if (obj.checkedSkills && typeof obj.checkedSkills === 'object' && !Array.isArray(obj.checkedSkills)) {
    for (const [key, val] of Object.entries(obj.checkedSkills as Record<string, unknown>)) {
      if (val === true) checkedSkills[key] = true;
    }
  }

  const quizAnswers: Record<string, Record<number, number>> = {};
  if (obj.quizAnswers && typeof obj.quizAnswers === 'object' && !Array.isArray(obj.quizAnswers)) {
    for (const [nodeId, rawMap] of Object.entries(obj.quizAnswers as Record<string, unknown>)) {
      if (rawMap && typeof rawMap === 'object' && !Array.isArray(rawMap)) {
        const cleanNodeAnswers: Record<number, number> = {};
        for (const [qIdxStr, optVal] of Object.entries(rawMap as Record<string, unknown>)) {
          const qIdx = Number(qIdxStr);
          if (
            Number.isInteger(qIdx) &&
            qIdx >= 0 &&
            typeof optVal === 'number' &&
            Number.isInteger(optVal) &&
            optVal >= 0
          ) {
            cleanNodeAnswers[qIdx] = optVal;
          }
        }
        if (Object.keys(cleanNodeAnswers).length > 0) {
          quizAnswers[nodeId] = cleanNodeAnswers;
        }
      }
    }
  }

  const completedExercises: Record<string, boolean> = {};
  if (
    obj.completedExercises &&
    typeof obj.completedExercises === 'object' &&
    !Array.isArray(obj.completedExercises)
  ) {
    for (const [key, val] of Object.entries(obj.completedExercises as Record<string, unknown>)) {
      if (val === true) completedExercises[key] = true;
    }
  }

  const topicNotes: Record<string, string> = {};
  if (obj.topicNotes && typeof obj.topicNotes === 'object' && !Array.isArray(obj.topicNotes)) {
    for (const [key, val] of Object.entries(obj.topicNotes as Record<string, unknown>)) {
      if (typeof val === 'string' && val.trim().length > 0) {
        topicNotes[key] = val;
      }
    }
  }

  const bookmarkedNodes: Record<string, boolean> = {};
  if (
    obj.bookmarkedNodes &&
    typeof obj.bookmarkedNodes === 'object' &&
    !Array.isArray(obj.bookmarkedNodes)
  ) {
    for (const [key, val] of Object.entries(obj.bookmarkedNodes as Record<string, unknown>)) {
      if (val === true) bookmarkedNodes[key] = true;
    }
  }

  const exerciseDrafts: Record<string, string> = {};
  if (
    obj.exerciseDrafts &&
    typeof obj.exerciseDrafts === 'object' &&
    !Array.isArray(obj.exerciseDrafts)
  ) {
    for (const [key, val] of Object.entries(obj.exerciseDrafts as Record<string, unknown>)) {
      if (typeof val === 'string') {
        exerciseDrafts[key] = val;
      }
    }
  }

  const dailySkillGoal =
    typeof obj.dailySkillGoal === 'number' &&
    Number.isFinite(obj.dailySkillGoal) &&
    obj.dailySkillGoal >= 1 &&
    obj.dailySkillGoal <= 20
      ? Math.round(obj.dailySkillGoal)
      : 3;

  const dailyActivityCounts: Record<string, number> = {};
  if (
    obj.dailyActivityCounts &&
    typeof obj.dailyActivityCounts === 'object' &&
    !Array.isArray(obj.dailyActivityCounts)
  ) {
    for (const [dateKey, countVal] of Object.entries(
      obj.dailyActivityCounts as Record<string, unknown>
    )) {
      if (
        isValidDateString(dateKey) &&
        typeof countVal === 'number' &&
        Number.isFinite(countVal) &&
        countVal > 0
      ) {
        dailyActivityCounts[dateKey] = Math.round(countVal);
      }
    }
  }

  const lastStudiedNodeId =
    typeof obj.lastStudiedNodeId === 'string' && obj.lastStudiedNodeId.trim().length > 0
      ? obj.lastStudiedNodeId
      : null;

  const lastStudiedAt =
    typeof obj.lastStudiedAt === 'string' && obj.lastStudiedAt.trim().length > 0
      ? obj.lastStudiedAt
      : null;

  const studyDatesSet = new Set<string>();
  if (Array.isArray(obj.studyDates)) {
    for (const item of obj.studyDates) {
      if (isValidDateString(item)) {
        studyDatesSet.add(item);
      }
    }
  }

  return {
    nodeStatuses,
    checkedSkills,
    quizAnswers,
    completedExercises,
    topicNotes,
    bookmarkedNodes,
    exerciseDrafts,
    dailySkillGoal,
    dailyActivityCounts,
    lastStudiedNodeId,
    lastStudiedAt,
    studyDates: Array.from(studyDatesSet).sort(),
  };
}

export function parseStoredLearningState(
  raw: string | null,
  legacyRaw: string | null = null
): LearningState {
  const fallback = createEmptyLearningState();

  if (!raw) {
    if (legacyRaw) {
      fallback.nodeStatuses = parseStoredProgress(legacyRaw);
    }
    return fallback;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return fallback;
    }
    return sanitizeLearningStateObject(parsed as Record<string, unknown>);
  } catch {
    return fallback;
  }
}

export function parseImportedLearningBackup(raw: string): LearningState | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    const obj = parsed as Record<string, unknown>;
    const candidate =
      obj.state && typeof obj.state === 'object' && !Array.isArray(obj.state)
        ? (obj.state as Record<string, unknown>)
        : obj;

    if (
      !('nodeStatuses' in candidate) &&
      !('checkedSkills' in candidate) &&
      !('quizAnswers' in candidate)
    ) {
      return null;
    }
    return sanitizeLearningStateObject(candidate);
  } catch {
    return null;
  }
}

export function serializeLearningStateForExport(state: LearningState): string {
  return JSON.stringify(
    {
      app: 'CodeAtlas',
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2
  );
}

export function getAdjacentNodes(
  track: RoadmapTrack,
  nodeId: string
): { prev: RoadmapNode | null; next: RoadmapNode | null } {
  const ordered = [...track.nodes].sort((a, b) => a.order - b.order);
  const idx = ordered.findIndex((n) => n.id === nodeId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}
