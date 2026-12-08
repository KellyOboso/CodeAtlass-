export type TrackId =
  | 'html'
  | 'css'
  | 'javascript'
  | 'python'
  | 'ai-ml'
  | 'pro-engineering';

export type TierId = 'foundations' | 'intermediate' | 'pro-mastery';

export type NodeStatus = 'not-started' | 'in-progress' | 'completed';

export interface SelfCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodeExample {
  language: 'html' | 'css' | 'typescript' | 'javascript' | 'python' | 'sql' | 'bash';
  filename: string;
  code: string;
}

export interface SkillChecklistItem {
  id: string;
  label: string;
}

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface CodingExercise {
  title: string;
  prompt: string;
  language: CodeExample['language'];
  starterCode: string;
  hint: string;
  solutionCode: string;
}

export interface LearningResource {
  title: string;
  creatorOrSource: string;
  url: string;
  kind: 'youtube' | 'docs';
}

export interface RoadmapNode {
  id: string;
  trackId: TrackId;
  tier: TierId;
  order: number;
  title: string;
  subtitle: string;
  required: boolean; // true = Core required topic, false = Optional / Advanced topic
  estimatedMinutes: number;
  prerequisites: string[]; // IDs of prerequisite nodes in the same track
  summary: string;
  keyPoints: string[];
  codeExample: CodeExample;
  proTip: {
    title: string;
    body: string;
  };
  skillsChecklist: SkillChecklistItem[];
  definitions: DefinitionItem[];
  quiz: SelfCheckQuestion[];
  exercise: CodingExercise;
  resources: LearningResource[];
}

export interface RoadmapTrack {
  id: TrackId;
  name: string;
  shortName: string;
  tagline: string;
  accentColor: string;
  nodes: RoadmapNode[];
}

export type ProgressMap = Record<string, NodeStatus>;

export interface NodeQuizRecord {
  answers: Record<number, number>; // questionIndex -> selectedOptionIndex
}

export type AppView = 'home' | 'roadmap' | 'progress';

export type RoadmapFilter = 'all' | 'core' | 'optional' | 'remaining' | 'bookmarked';

export interface LearningState {
  nodeStatuses: ProgressMap;
  checkedSkills: Record<string, boolean>;
  quizAnswers: Record<string, Record<number, number>>; // nodeId -> { qIdx: optIdx }
  completedExercises: Record<string, boolean>;
  topicNotes: Record<string, string>; // nodeId -> personal notes
  bookmarkedNodes: Record<string, boolean>; // nodeId -> true
  exerciseDrafts: Record<string, string>; // nodeId -> code draft
  dailySkillGoal: number;
  dailyActivityCounts: Record<string, number>; // YYYY-MM-DD -> actions count
  lastStudiedNodeId: string | null;
  lastStudiedAt: string | null;
  studyDates: string[]; // YYYY-MM-DD strings
}

export interface UiSessionState {
  activeView: AppView;
  activeTrackId: TrackId;
}

export interface TrackProgressStats {
  trackId: TrackId;
  total: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  percentage: number;
}

export interface OverallProgressStats {
  total: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  percentage: number;
}

export interface SearchMatch {
  node: RoadmapNode;
  trackName: string;
  matchedIn: (
    | 'title'
    | 'subtitle'
    | 'summary'
    | 'code'
    | 'proTip'
    | 'quiz'
    | 'definitions'
    | 'checklist'
  )[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  definition: string;
  nodeId: string;
  nodeTitle: string;
  trackId: TrackId;
  trackName: string;
}

export interface LearningSummaryStats {
  totalSkills: number;
  completedSkills: number;
  quizzesPassed: number;
  totalQuizzes: number;
  exercisesCompleted: number;
  notesCount: number;
  bookmarksCount: number;
  currentStreakDays: number;
  overallProgress: OverallProgressStats;
}

export interface TrackFeedbackItem {
  trackId: TrackId;
  trackName: string;
  completed: number;
  total: number;
  percentage: number;
  skillsCompleted: number;
  skillsTotal: number;
  quizzesPassed: number;
  quizzesAttempted: number;
  totalQuizzes: number;
  exercisesCompleted: number;
  remainingMinutes: number;
  statusLabel: string;
  feedbackMessage: string;
  suggestedNodeId: string | null;
  suggestedNodeTitle: string | null;
}

export interface QuizReviewItem {
  nodeId: string;
  nodeTitle: string;
  trackId: TrackId;
  trackName: string;
  answered: number;
  correct: number;
  total: number;
  accuracyPct: number;
  passed: boolean;
  feedback: string;
}

export interface CompletedWorkItem {
  nodeId: string;
  nodeTitle: string;
  trackId: TrackId;
  trackName: string;
  status: NodeStatus;
  skillsCompleted: number;
  skillsTotal: number;
  quizCorrect: number;
  quizTotal: number;
  quizAnswered: number;
  quizPassed: boolean;
  exerciseDone: boolean;
  bookmarked: boolean;
  note: string;
}

export interface LearningFeedbackReport {
  readinessTier:
    | 'Getting Started'
    | 'Building Momentum'
    | 'Intermediate Practitioner'
    | 'Production Ready';
  headline: string;
  overallCoachingNote: string;
  strengths: string[];
  focusAreas: string[];
  recommendedNextNodes: Array<{
    node: RoadmapNode;
    trackName: string;
    reason: string;
  }>;
  quizReviews: QuizReviewItem[];
  averageQuizAccuracyPct: number | null;
  trackFeedbacks: TrackFeedbackItem[];
  activityItems: CompletedWorkItem[];
  todayProgressCount: number;
  totalRemainingMinutes: number;
}
