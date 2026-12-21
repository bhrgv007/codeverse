export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type QuestionDifficulty = "Easy" | "Medium" | "Hard";
export type QuizQuestionType =
  | "mcq"
  | "true_false"
  | "fill_blank"
  | "output_prediction"
  | "find_bug"
  | "arrange_code"
  | "write_code"
  | "scenario";

export interface World {
  id: string;
  order: number;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  difficulty: Difficulty;
  category: "core" | "advanced";
  accentColor: string;
  gradient: string;
  icon: string;
  estimatedHours: number;
  topics: string[];
  courseCount: number;
  xpReward: number;
  isPublished: boolean;
}

export interface LessonLineExplanation {
  line: string;
  code: string;
  telugu: string;
}

export interface LessonMistake {
  title: string;
  wrongCode: string;
  rightCode: string;
  teluguWhy: string;
}

export interface InterviewQA {
  question: string;
  englishAnswer: string;
  teluguTip: string;
}

export interface QuizQuestion {
  id: string;
  lessonId?: string;
  worldSlug: string;
  topic: string;
  type: QuizQuestionType;
  difficulty: QuestionDifficulty;
  prompt: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer: string | string[];
  arrangeLines?: string[];
  starterCode?: string;
  expectedOutput?: string;
  teluguExplanation: string;
  englishExplanation: string;
  xp: number;
}

export interface Lesson {
  id: string;
  worldSlug: string;
  moduleTitle: string;
  order: number;
  title: string;
  slug: string;
  level: Difficulty;
  durationMinutes: number;
  xpReward: number;
  objectives: string[];
  teluguExplanationParagraphs: string[];
  englishDefinition: string;
  realLifeAnalogy: {
    title: string;
    teluguStory: string;
    mapping: { realWorld: string; programming: string }[];
  };
  diagramType:
    | "memory-box"
    | "cpu-ram"
    | "binary"
    | "compiler-interpreter"
    | "flowchart"
    | "if-else"
    | "loop"
    | "function"
    | "list-grid"
    | "dict-map"
    | "oop-blueprint"
    | "big-o"
    | "sql-join"
    | "rag-flow"
    | "adk-agent"
    | "neural-net"
    | "transformer"
    | "system-design"
    | "netflix-stream"
    | "amazon-scale"
    | "facebook-graph"
    | "algorithm-visual";
  stepByStep: { step: number; title: string; telugu: string }[];
  codeExample: {
    language: "python" | "sql" | "javascript";
    code: string;
    output: string;
    sampleInput?: string;
  };
  lineByLine: LessonLineExplanation[];
  commonMistakes: LessonMistake[];
  memoryNotes: {
    oneLineTelugu: string;
    keyPoints: string[];
    memoryTrick: string;
  };
  quickRevision: string[];
  codingChallenge: {
    title: string;
    instructions: string;
    teluguHint: string;
    starterCode: string;
    solutionCode: string;
    expectedOutput: string;
    sampleInput?: string;
  };
  interviewQuestions: InterviewQA[];
  practicalApplication: {
    title: string;
    telugu: string;
    examples: string[];
  };
  quizQuestionIds: string[];
  hasAudioScript: boolean;
  audioUrl?: string;
  isPublished: boolean;
}

export interface RevisionNote {
  id: string;
  lessonId?: string;
  worldSlug: string;
  topic: string;
  difficulty: Difficulty;
  oneLineTelugu: string;
  englishDefinition: string;
  keyPoints: string[];
  syntaxExample: string;
  memoryTrick: string;
  interviewQuestion: string;
  importantSnippet: string;
}

export interface Flashcard {
  id: string;
  worldSlug: string;
  topic: string;
  front: string;
  backTelugu: string;
  backEnglish: string;
  codeHint?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  worldSlug: string;
  estimatedHours: number;
  xpReward: number;
  summary: string;
  skills: string[];
  requirements: string[];
  architecture: string[];
  teluguSteps: string[];
  starterCode: string;
  challenges: string[];
  testingChecklist: string[];
  finalExplanationTelugu: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpBonus: number;
  conditionLabel: string;
  category: "milestone" | "mastery" | "streak" | "builder";
}

export interface BossBattle {
  id: string;
  worldSlug: string;
  title: string;
  difficulty: QuestionDifficulty;
  durationSeconds: number;
  xpReward: number;
  description: string;
  questionIds: string[];
  challengeCode?: {
    title: string;
    instructions: string;
    starterCode: string;
    expectedOutput: string;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  avatarInitials: string;
  authMode: "supabase" | "local";
  joinedAt: string;
}

export interface UserSettings {
  theme: "dark" | "light";
  language?: "en" | "te" | "hi" | "ta" | "kn" | "ml";
  preferredTeluguVoice: string;
  playbackSpeed: 0.75 | 1 | 1.25 | 1.5;
  dailyGoalXp: number;
  notificationsEnabled: boolean;
  learningReminders: boolean;
  reminderTime: string;
  leaderboardVisibility: "public" | "friends" | "private";
  rightPanelOpen: boolean;
  lowDataMode?: boolean;
  dyslexiaFont?: boolean;
  highContrast?: boolean;
  festivalTheme?: "none" | "sankranti" | "diwali";
}

export interface FlashcardReviewState {
  intervalDays: number;
  nextReviewAt: string;
  ease: number;
  reviews: number;
}

export interface UserProgressState {
  xp: number;
  streak: {
    current: number;
    longest: number;
    lastActiveDate: string | null;
    dailyXpToday: number;
    weeklyHistory: { day: string; xp: number; minutes: number }[];
  };
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  bookmarkedNoteIds: string[];
  understoodNoteIds: string[];
  completedProjectIds: string[];
  completedBossBattleIds: string[];
  solvedChallengeIds: string[];
  unlockedAchievementIds: string[];
  quizAttempts: {
    questionId: string;
    topic: string;
    correct: boolean;
    timestamp: string;
  }[];
  flashcardReviews: Record<string, FlashcardReviewState>;
  audioPositions: Record<string, number>;
  recentActivity: {
    id: string;
    label: string;
    xp: number;
    timestamp: string;
  }[];
  settings: UserSettings;
  dailyMissionCompleted: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  initials: string;
  levelTitle: string;
  weeklyXp: number;
  monthlyXp: number;
  streak: number;
  isFriend: boolean;
  isCurrentUser?: boolean;
  location: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  provider?: "ollama" | "openrouter" | "local-fallback";
}
