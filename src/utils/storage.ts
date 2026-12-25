import type { MistakeEntry, MockTestResult, PracticeAttempt } from '../types';

const KEYS = {
  COMPLETED_CHAPTERS: 'gate_completed_chapters',
  PRACTICE_ATTEMPTS: 'gate_practice_attempts',
  MOCK_RESULTS: 'gate_mock_results',
  MISTAKE_LOG: 'gate_mistake_log',
  BOOKMARKS: 'gate_bookmarks',
  MOCK_DRAFT: 'gate_mock_draft',
  LAST_NOTE_CHAPTER: 'gate_last_note_chapter',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getCompletedChapters(): string[] {
  return readJson<string[]>(KEYS.COMPLETED_CHAPTERS, []);
}

export function toggleChapterComplete(chapterId: string): string[] {
  const current = new Set(getCompletedChapters());
  if (current.has(chapterId)) current.delete(chapterId);
  else current.add(chapterId);
  const next = Array.from(current);
  writeJson(KEYS.COMPLETED_CHAPTERS, next);
  return next;
}

export function getPracticeAttempts(): Record<string, PracticeAttempt> {
  return readJson<Record<string, PracticeAttempt>>(KEYS.PRACTICE_ATTEMPTS, {});
}

export function savePracticeAttempt(attempt: PracticeAttempt): Record<string, PracticeAttempt> {
  const all = getPracticeAttempts();
  all[attempt.questionId] = attempt;
  writeJson(KEYS.PRACTICE_ATTEMPTS, all);
  return all;
}

export function getMockResults(): MockTestResult[] {
  return readJson<MockTestResult[]>(KEYS.MOCK_RESULTS, []);
}

export function saveMockResult(result: MockTestResult): MockTestResult[] {
  const all = [result, ...getMockResults()];
  writeJson(KEYS.MOCK_RESULTS, all);
  return all;
}

export function getMistakeLog(): MistakeEntry[] {
  return readJson<MistakeEntry[]>(KEYS.MISTAKE_LOG, []);
}

export function addMistakeEntry(entry: MistakeEntry): MistakeEntry[] {
  const all = [entry, ...getMistakeLog().filter((m) => m.questionId !== entry.questionId)];
  writeJson(KEYS.MISTAKE_LOG, all);
  return all;
}

export function removeMistakeEntry(id: string): MistakeEntry[] {
  const all = getMistakeLog().filter((m) => m.id !== id);
  writeJson(KEYS.MISTAKE_LOG, all);
  return all;
}

export function getBookmarks(): string[] {
  return readJson<string[]>(KEYS.BOOKMARKS, []);
}

export function toggleBookmark(questionId: string): string[] {
  const current = new Set(getBookmarks());
  if (current.has(questionId)) current.delete(questionId);
  else current.add(questionId);
  const next = Array.from(current);
  writeJson(KEYS.BOOKMARKS, next);
  return next;
}

export interface MockDraft {
  paperId: string;
  paperLabel: string;
  currentIdx: number;
  answers: Record<number, string>;
  statuses: Record<number, import('../types').PaletteStatus>;
  secondsLeft: number;
  isTimed: boolean;
  savedAt: string;
}

export function getMockDraft(): MockDraft | null {
  return readJson<MockDraft | null>(KEYS.MOCK_DRAFT, null);
}

export function saveMockDraft(draft: MockDraft): void {
  writeJson(KEYS.MOCK_DRAFT, draft);
}

export function clearMockDraft(): void {
  localStorage.removeItem(KEYS.MOCK_DRAFT);
}

export function getLastNoteChapter(): string | null {
  return localStorage.getItem(KEYS.LAST_NOTE_CHAPTER);
}

export function saveLastNoteChapter(chapterId: string): void {
  localStorage.setItem(KEYS.LAST_NOTE_CHAPTER, chapterId);
}

export function exportAllData(): string {
  const payload: Record<string, unknown> = {
    exportedAt: new Date().toISOString(),
    version: 1,
    data: {
      [KEYS.COMPLETED_CHAPTERS]: getCompletedChapters(),
      [KEYS.PRACTICE_ATTEMPTS]: getPracticeAttempts(),
      [KEYS.MOCK_RESULTS]: getMockResults(),
      [KEYS.MISTAKE_LOG]: getMistakeLog(),
      [KEYS.BOOKMARKS]: getBookmarks(),
      [KEYS.LAST_NOTE_CHAPTER]: getLastNoteChapter(),
    },
  };
  return JSON.stringify(payload, null, 2);
}

export function importAllData(jsonText: string): { ok: boolean; message: string } {
  try {
    const parsed = JSON.parse(jsonText);
    const data = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!data || typeof data !== 'object') {
      return { ok: false, message: 'Invalid backup file format.' };
    }
    const validKeys = Object.values(KEYS);
    let restored = 0;
    for (const k of validKeys) {
      if (k in data && data[k] !== undefined && data[k] !== null) {
        if (k === KEYS.LAST_NOTE_CHAPTER && typeof data[k] === 'string') {
          localStorage.setItem(k, data[k]);
        } else {
          writeJson(k, data[k]);
        }
        restored++;
      }
    }
    if (restored === 0) {
      return { ok: false, message: 'No compatible GATEkeeper progress keys found.' };
    }
    return { ok: true, message: `Restored ${restored} data section(s). Reloading view...` };
  } catch {
    return { ok: false, message: 'Could not parse JSON backup file.' };
  }
}
