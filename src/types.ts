export interface NoteChapter {
  id: string;
  title: string;
  filename: string;
  url: string;
}

export interface NoteSubject {
  id: string;
  title: string;
  chapters: NoteChapter[];
}

export type QuestionType = 'MCQ' | 'MSQ' | 'NAT' | 'DESCRIPTIVE';

export interface PracticeQuestion {
  id: string;
  qnum: string;
  volume: string;
  subject: string;
  subtopic: string;
  source?: string;
  type: QuestionType;
  answer: string | null;
  imageUrls: string[];
  page: number;
  qrUrl?: string;
  qrImageUrl?: string;
}

export interface PyqPaperMeta {
  id: string;
  year: number;
  set: number;
  sessionLabel?: string;
  label: string;
  filename: string;
  pdfUrl: string;
  questionCount: number;
}

export interface PyqQuestion {
  id: string;
  qnum: number;
  localQnum?: number;
  section: 'General Aptitude' | 'Computer Science';
  marks: 1 | 2;
  type: QuestionType;
  stem: string;
  options: Record<string, string>;
  answer: string | null;
}

export type PaletteStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked'
  | 'answered_marked';

export interface QuestionAttempt {
  questionId: string;
  qnum: number;
  section: string;
  marks: number;
  type: QuestionType;
  userAnswer: string;
  correctAnswer: string | null;
  isCorrect: boolean | null; // null if no answer key
  marksAwarded: number;
  status: PaletteStatus;
}

export interface MockTestResult {
  id: string;
  paperId: string;
  paperLabel: string;
  date: string;
  durationSeconds: number;
  totalMarks: number;
  maxMarks: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  accuracy: number;
  sectionBreakdown: Record<
    string,
    {
      attempted: number;
      correct: number;
      incorrect: number;
      marksAwarded: number;
      maxMarks: number;
    }
  >;
  attempts: QuestionAttempt[];
}

export interface PracticeAttempt {
  questionId: string;
  subject: string;
  subtopic: string;
  isCorrect: boolean;
  timestamp: string;
}

export interface MistakeEntry {
  id: string;
  questionId: string;
  subject: string;
  subtopic: string;
  stem: string;
  userAnswer: string;
  correctAnswer: string;
  reason: string;
  timestamp: string;
  qrUrl?: string;
}

export type AppView = 'landing' | 'notes' | 'practice' | 'mock' | 'downloads' | 'analytics';
