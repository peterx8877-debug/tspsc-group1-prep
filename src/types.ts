export type BookCategory = 'national' | 'telangana' | 'current_affairs';

export type PaperTag =
  | 'Prelims'
  | 'Paper I (Essay)'
  | 'Paper II (History & Geography)'
  | 'Paper III (Society & Polity)'
  | 'Paper IV (Economy & Dev)'
  | 'Paper V (S&T & DI)'
  | 'Paper VI (Telangana Movement)';

export type ChapterStatus = 'not_started' | 'reading' | 'revised' | 'mastered';

export interface OfficialLink {
  label: string;
  url: string;
  note?: string;
}

export interface Chapter {
  id: string;
  title: string;
  topics: string[];
  highYieldNotes: string[];
  prelimsFacts: string[];
  mainsAngle: string;
  estimatedMinutes: number;
}

export interface BookModule {
  id: string;
  title: string;
  authors: string;
  category: BookCategory;
  subject: string;
  papers: PaperTag[];
  priority: 'Core' | 'High-Yield' | 'Non-Negotiable';
  description: string;
  officialLinks?: OfficialLink[];
  chapters: Chapter[];
}

export interface Flashcard {
  id: string;
  subject: string;
  bookId: string;
  front: string;
  back: string;
  tag: string;
}

export interface MockQuestion {
  id: string;
  subject: string;
  bookId: string;
  paper: PaperTag;
  difficulty: 'Easy' | 'Moderate' | 'Tough';
  type: 'single' | 'statement' | 'di';
  stem: string;
  statements?: string[];
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  sourceTag: string;
  diSetId?: string;
}

export interface DISeries {
  name: string;
  color: string;
  values: number[];
}

export interface DISet {
  id: string;
  title: string;
  chartType: 'pie' | 'bar' | 'line' | 'table';
  sourceBook: string;
  description: string;
  unit: string;
  labels: string[];
  series: DISeries[];
  tableHeaders?: string[];
  tableRows?: (string | number)[][];
  shortcutTrick: string;
  questions: MockQuestion[];
}

export interface MainsPrompt {
  id: string;
  paper: PaperTag;
  marks: 10 | 15 | 50;
  durationMin: number;
  question: string;
  sourceBook: string;
  modelStructure: {
    intro: string;
    bodyPoints: string[];
    telanganaOrDataLink: string;
    conclusion: string;
  };
}

export interface DailyNewsItem {
  id: string;
  title: string;
  source: string;
  editionType: 'national' | 'telangana' | 'editorial' | 'scitech' | 'economy' | 'official';
  publishedAt: string;
  url: string;
  paperTags: PaperTag[];
  subject: string;
  summary: string;
  prelimsBullets: string[];
  mainsAngle: string;
  essayTheme?: string;
}

export interface DailyFeedPayload {
  generatedAt: string;
  istDate: string;
  aiEnhanced: boolean;
  sourcesChecked: { name: string; status: string; count: number }[];
  officialPortals: { name: string; url: string; lastChecked: string; note: string }[];
  items: DailyNewsItem[];
  dailyMcqs: MockQuestion[];
  dailyEssayPrompt: MainsPrompt;
}

export interface MonthlyThemeDigest {
  theme: string;
  paper: string;
  count: number;
  highlights: string[];
}

export interface MonthlyCompilationEntry {
  monthKey: string;
  label: string;
  nationalCount: number;
  telanganaCount: number;
  topThemes: MonthlyThemeDigest[];
  visionIasTopics: string[];
  shineIndiaTopics: string[];
}

export interface MonthlyDigestPayload {
  updatedAt: string;
  months: MonthlyCompilationEntry[];
}

export interface QuestionResult {
  questionId: string;
  subject: string;
  bookId: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  timeSec: number;
}

export interface MockAttempt {
  id: string;
  timestamp: string;
  mode: 'full_prelims' | 'mini_mock' | 'subject_mock' | 'daily_ca' | 'di_drill' | 'mistake_retest';
  title: string;
  scoringRule: 'tspsc_no_neg' | 'upsc_strict';
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  score: number;
  maxScore: number;
  percentage: number;
  totalTimeSec: number;
  perQuestionResults: QuestionResult[];
}

export interface MainsAttempt {
  id: string;
  promptId: string;
  question: string;
  paper: PaperTag;
  timestamp: string;
  timeSpentSec: number;
  rubricScores: {
    intro: number;
    content: number;
    dataLink: number;
    presentation: number;
    conclusion: number;
  };
  selfNotes: string;
}

export interface VaultDocument {
  id: string;
  title: string;
  bookId: string;
  chapterId?: string;
  fileType: 'pdf' | 'image' | 'note';
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
  textNote?: string;
}

export interface ChapterProgress {
  status: ChapterStatus;
  confidence: number; // 1 to 5
  personalNote: string;
  updatedAt: string;
}

export interface AppSettings {
  examDate: string; // YYYY-MM-DD
  dailyTargetMinutes: number;
  dailyTargetQuestions: number;
  feedBaseUrl: string; // e.g. './data' or 'https://<user>.github.io/<repo>/data'
  theme: 'dark' | 'light';
  scoringPreference: 'tspsc_no_neg' | 'upsc_strict';
}
