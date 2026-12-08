import { useCallback, useEffect, useMemo, useState } from 'react';
import { ROADMAP_TRACKS, TRACK_BY_ID } from './data/curriculum';
import type {
  AppView,
  LearningState,
  NodeStatus,
  RoadmapNode,
  TrackId,
  UiSessionState,
} from './types/roadmap';
import {
  answerQuizQuestion,
  computeLearningSummary,
  createDefaultUiSession,
  createEmptyLearningState,
  cycleNodeStatusInState,
  generateLearningFeedback,
  getLocalDateString,
  getNodeStatus,
  LEARNING_STATE_STORAGE_KEY,
  parseStoredLearningState,
  parseStoredUiSession,
  PROGRESS_STORAGE_KEY,
  recordStudyActivity,
  resetNodeQuiz,
  resetTrackInState,
  searchCurriculum,
  setDailySkillGoal,
  setNodeStatusInState,
  toggleBookmarkNode,
  toggleExerciseCompleted,
  toggleSkillCheck,
  UI_SESSION_STORAGE_KEY,
  updateExerciseDraft,
  updateTopicNote,
} from './utils/roadmapLogic';
import { GlossaryModal } from './components/GlossaryModal';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ProgressFeedbackPage } from './components/ProgressFeedbackPage';
import { RoadmapTree } from './components/RoadmapTree';
import { SearchResultsPanel } from './components/SearchResultsPanel';
import { StudyDrawer } from './components/StudyDrawer';

function findNodeById(nodeId: string | null): RoadmapNode | null {
  if (!nodeId) return null;
  for (const track of ROADMAP_TRACKS) {
    const found = track.nodes.find((n) => n.id === nodeId);
    if (found) return found;
  }
  return null;
}

const VALID_TRACK_IDS: TrackId[] = ROADMAP_TRACKS.map((t) => t.id);

export default function App() {
  const [uiSession, setUiSession] = useState<UiSessionState>(() => {
    try {
      const raw = window.localStorage.getItem(UI_SESSION_STORAGE_KEY);
      return parseStoredUiSession(raw, VALID_TRACK_IDS);
    } catch {
      return createDefaultUiSession();
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);

  const [learningState, setLearningState] = useState<LearningState>(() => {
    try {
      const raw = window.localStorage.getItem(LEARNING_STATE_STORAGE_KEY);
      const legacyRaw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      return parseStoredLearningState(raw, legacyRaw);
    } catch {
      return createEmptyLearningState();
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        LEARNING_STATE_STORAGE_KEY,
        JSON.stringify(learningState)
      );
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(learningState.nodeStatuses)
      );
    } catch {
      // Ignore storage quota / private mode errors gracefully
    }
  }, [learningState]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        UI_SESSION_STORAGE_KEY,
        JSON.stringify(uiSession)
      );
    } catch {
      // Ignore storage quota / private mode errors gracefully
    }
  }, [uiSession]);

  const todayStr = getLocalDateString();
  const activeTrack = TRACK_BY_ID[uiSession.activeTrackId];

  const summary = useMemo(
    () => computeLearningSummary(ROADMAP_TRACKS, learningState, todayStr),
    [learningState, todayStr]
  );

  const feedback = useMemo(
    () => generateLearningFeedback(ROADMAP_TRACKS, learningState, todayStr),
    [learningState, todayStr]
  );

  const searchMatches = useMemo(
    () => searchCurriculum(ROADMAP_TRACKS, searchQuery),
    [searchQuery]
  );

  const selectedNode = useMemo(
    () => findNodeById(selectedNodeId),
    [selectedNodeId]
  );
  const selectedNodeTrack = selectedNode
    ? TRACK_BY_ID[selectedNode.trackId]
    : null;

  const lastStudiedNode = useMemo(
    () => findNodeById(learningState.lastStudiedNodeId),
    [learningState.lastStudiedNodeId]
  );
  const lastStudiedTrack = lastStudiedNode
    ? TRACK_BY_ID[lastStudiedNode.trackId]
    : null;

  const handleOpenNode = useCallback((nodeId: string) => {
    setSelectedNodeId(nodeId);
    setLearningState((prev) =>
      recordStudyActivity(prev, nodeId, getLocalDateString())
    );
  }, []);

  const handleChangeView = useCallback((view: AppView) => {
    setUiSession((prev) => ({ ...prev, activeView: view }));
    setSearchQuery('');
    setSelectedNodeId(null);
  }, []);

  const handleSelectTrack = useCallback((trackId: TrackId) => {
    setUiSession({ activeView: 'roadmap', activeTrackId: trackId });
    setSearchQuery('');
    setSelectedNodeId(null);
  }, []);

  const handleOpenTopic = useCallback(
    (trackId: TrackId, nodeId: string) => {
      setIsGlossaryOpen(false);
      setUiSession({ activeView: 'roadmap', activeTrackId: trackId });
      setSearchQuery('');
      handleOpenNode(nodeId);
    },
    [handleOpenNode]
  );

  const handleSetNodeStatus = useCallback((nodeId: string, status: NodeStatus) => {
    setLearningState((prev) =>
      setNodeStatusInState(prev, nodeId, status, getLocalDateString())
    );
  }, []);

  const handleCycleNodeStatus = useCallback((nodeId: string) => {
    setLearningState((prev) =>
      cycleNodeStatusInState(prev, nodeId, getLocalDateString())
    );
  }, []);

  const handleToggleSkill = useCallback((node: RoadmapNode, skillId: string) => {
    setLearningState((prev) =>
      toggleSkillCheck(prev, node, skillId, getLocalDateString())
    );
  }, []);

  const handleAnswerQuiz = useCallback(
    (nodeId: string, questionIndex: number, optionIndex: number) => {
      setLearningState((prev) =>
        answerQuizQuestion(prev, nodeId, questionIndex, optionIndex, getLocalDateString())
      );
    },
    []
  );

  const handleResetQuiz = useCallback((nodeId: string) => {
    setLearningState((prev) => resetNodeQuiz(prev, nodeId));
  }, []);

  const handleToggleExerciseCompleted = useCallback((nodeId: string) => {
    setLearningState((prev) =>
      toggleExerciseCompleted(prev, nodeId, getLocalDateString())
    );
  }, []);

  const handleToggleBookmark = useCallback((nodeId: string) => {
    setLearningState((prev) => toggleBookmarkNode(prev, nodeId));
  }, []);

  const handleUpdateTopicNote = useCallback((nodeId: string, note: string) => {
    setLearningState((prev) => updateTopicNote(prev, nodeId, note));
  }, []);

  const handleUpdateExerciseDraft = useCallback(
    (nodeId: string, draft: string, starterCode: string) => {
      setLearningState((prev) =>
        updateExerciseDraft(prev, nodeId, draft, starterCode)
      );
    },
    []
  );

  const handleSetDailyGoal = useCallback((goal: number) => {
    setLearningState((prev) => setDailySkillGoal(prev, goal));
  }, []);

  const handleResetTrack = useCallback((trackId: TrackId) => {
    const track = TRACK_BY_ID[trackId];
    setLearningState((prev) => resetTrackInState(prev, track));
  }, []);

  const handleImportState = useCallback((imported: LearningState) => {
    setLearningState(imported);
  }, []);

  const handleResetAllProgress = useCallback(() => {
    setLearningState(createEmptyLearningState());
  }, []);

  const handleSelectSearchMatch = useCallback(
    (node: RoadmapNode) => {
      handleOpenTopic(node.trackId, node.id);
    },
    [handleOpenTopic]
  );

  return (
    <div className="min-h-screen roadmap-canvas-bg flex flex-col">
      <Header
        tracks={ROADMAP_TRACKS}
        activeView={uiSession.activeView}
        onChangeView={handleChangeView}
        activeTrackId={uiSession.activeTrackId}
        onSelectTrack={handleSelectTrack}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        overallProgress={summary.overallProgress}
        progress={learningState.nodeStatuses}
        streakDays={summary.currentStreakDays}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
      />

      <main className="flex-1 pb-16">
        {searchQuery.trim() ? (
          <SearchResultsPanel
            query={searchQuery}
            matches={searchMatches}
            progress={learningState.nodeStatuses}
            onSelectMatch={handleSelectSearchMatch}
            onClearSearch={() => setSearchQuery('')}
          />
        ) : uiSession.activeView === 'home' ? (
          <HomePage
            tracks={ROADMAP_TRACKS}
            learningState={learningState}
            summary={summary}
            feedback={feedback}
            lastStudiedNode={lastStudiedNode}
            lastStudiedTrack={lastStudiedTrack}
            onOpenTrack={handleSelectTrack}
            onOpenTopic={handleOpenTopic}
            onOpenProgressPage={() => handleChangeView('progress')}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
            onSetDailyGoal={handleSetDailyGoal}
          />
        ) : uiSession.activeView === 'progress' ? (
          <ProgressFeedbackPage
            tracks={ROADMAP_TRACKS}
            learningState={learningState}
            summary={summary}
            feedback={feedback}
            lastStudiedNode={lastStudiedNode}
            lastStudiedTrack={lastStudiedTrack}
            onOpenTopic={handleOpenTopic}
            onOpenTrack={handleSelectTrack}
            onImportState={handleImportState}
            onResetAllProgress={handleResetAllProgress}
          />
        ) : (
          <RoadmapTree
            track={activeTrack}
            progress={learningState.nodeStatuses}
            checkedSkills={learningState.checkedSkills}
            quizAnswers={learningState.quizAnswers}
            bookmarkedNodes={learningState.bookmarkedNodes}
            topicNotes={learningState.topicNotes}
            selectedNodeId={selectedNodeId}
            onSelectNode={handleOpenNode}
            onCycleNodeStatus={handleCycleNodeStatus}
            onResetTrack={handleResetTrack}
            onOpenHome={() => handleChangeView('home')}
          />
        )}
      </main>

      <footer className="border-t border-sky-400/10 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>CodeAtlas — Interactive Developer Learning Platform</span>
          <span>
            Topics, notes, bookmarks, drafts, and quiz history saved locally in your browser
          </span>
        </div>
      </footer>

      <StudyDrawer
        node={selectedNode}
        track={selectedNodeTrack}
        status={
          selectedNode
            ? getNodeStatus(learningState.nodeStatuses, selectedNode.id)
            : 'not-started'
        }
        checkedSkills={learningState.checkedSkills}
        nodeQuizAnswers={
          selectedNode ? learningState.quizAnswers[selectedNode.id] ?? {} : {}
        }
        exerciseCompleted={
          selectedNode
            ? Boolean(learningState.completedExercises[selectedNode.id])
            : false
        }
        isBookmarked={
          selectedNode
            ? Boolean(learningState.bookmarkedNodes[selectedNode.id])
            : false
        }
        topicNote={
          selectedNode ? learningState.topicNotes[selectedNode.id] ?? '' : ''
        }
        exerciseDraft={
          selectedNode
            ? learningState.exerciseDrafts[selectedNode.id]
            : undefined
        }
        onClose={() => setSelectedNodeId(null)}
        onSetStatus={handleSetNodeStatus}
        onToggleSkill={handleToggleSkill}
        onAnswerQuiz={handleAnswerQuiz}
        onResetQuiz={handleResetQuiz}
        onToggleExerciseCompleted={handleToggleExerciseCompleted}
        onToggleBookmark={handleToggleBookmark}
        onUpdateTopicNote={handleUpdateTopicNote}
        onUpdateExerciseDraft={handleUpdateExerciseDraft}
        onNavigateNode={handleOpenNode}
      />

      <GlossaryModal
        isOpen={isGlossaryOpen}
        tracks={ROADMAP_TRACKS}
        onClose={() => setIsGlossaryOpen(false)}
        onSelectTopic={handleOpenTopic}
      />
    </div>
  );
}
