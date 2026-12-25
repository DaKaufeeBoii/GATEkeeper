import type { QuestionType } from '../types';

export function normalizeAnswer(raw: string, type: QuestionType): string {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (type === 'MSQ') {
    return cleaned
      .split(/[;,]/)
      .filter(Boolean)
      .sort()
      .join(';');
  }
  return cleaned;
}

export function checkIsCorrect(userAns: string, keyAns: string, type: QuestionType): boolean {
  if (type === 'MSQ') {
    return normalizeAnswer(userAns, 'MSQ') === normalizeAnswer(keyAns, 'MSQ');
  }
  if (type === 'NAT') {
    const uNum = parseFloat(userAns);
    const kTrim = keyAns.trim();
    // Support ranges like "1.5 to 1.6" or "2:3" or "-2 to -1"
    const rangeMatch = kTrim.match(/^(-?\d+(?:\.\d+)?)\s*(?:to|:)\s*(-?\d+(?:\.\d+)?)$/i);
    if (rangeMatch && !Number.isNaN(uNum)) {
      const lo = parseFloat(rangeMatch[1]);
      const hi = parseFloat(rangeMatch[2]);
      return uNum >= Math.min(lo, hi) && uNum <= Math.max(lo, hi);
    }
    const dashRangeMatch = kTrim.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/);
    if (dashRangeMatch && !Number.isNaN(uNum)) {
      const lo = parseFloat(dashRangeMatch[1]);
      const hi = parseFloat(dashRangeMatch[2]);
      return uNum >= Math.min(lo, hi) && uNum <= Math.max(lo, hi);
    }
    const kNum = parseFloat(kTrim);
    if (!Number.isNaN(uNum) && !Number.isNaN(kNum)) {
      return Math.abs(uNum - kNum) < 0.011;
    }
  }
  return userAns.trim().toUpperCase() === keyAns.trim().toUpperCase();
}
