import type { MistakeEntry, MockTestResult, PracticeAttempt } from '../types';

const KEYS = {
  COMPLETED_CHAPTERS: 'gate_completed_chapters',
  PRACTICE_ATTEMPTS: 'gate_practice_attempts',
  MOCK_RESULTS: 'gate_mock_results',
  MISTAKE_LOG: 'gate_mistake_log',
  BOOKMARKS: 'gate_bookmarks',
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
