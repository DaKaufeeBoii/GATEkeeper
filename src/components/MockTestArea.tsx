import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {
  Clock,
  Play,
  Flag,
  CheckSquare,
  RotateCcw,
  Send,
  ArrowLeft,
  ChevronLeft,
  Calculator,
  AlertTriangle,
  LayoutGrid,
  X,
} from 'lucide-react';
import type { MockTestResult, PaletteStatus, PyqPaperMeta, PyqQuestion, QuestionAttempt } from '../types';
import { clearMockDraft, getMockDraft, saveMockDraft, saveMockResult } from '../utils/storage';
import { checkIsCorrect } from '../utils/grading';
import { ScientificCalculator } from './ScientificCalculator';

interface MockTestAreaProps {
  onTestComplete: (result: MockTestResult) => void;
}

export function MockTestArea({ onTestComplete }: MockTestAreaProps) {
  const [papers, setPapers] = useState<PyqPaperMeta[]>([]);
  const [allPapersData, setAllPapersData] = useState<Record<string, PyqQuestion[]>>({});
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const [activePaper, setActivePaper] = useState<PyqPaperMeta | null>(null);
  const [questions, setQuestions] = useState<PyqQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [statuses, setStatuses] = useState<Record<number, PaletteStatus>>({});
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [isTimed, setIsTimed] = useState(true);

  const [draft, setDraft] = useState(() => getMockDraft());
  const [showCalc, setShowCalc] = useState(false);
  const [confirmModal, setConfirmModal] = useState<'submit' | 'exit' | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/data/pyq_index.json').then((r) => r.json()),
      fetch('/data/pyq_papers.json').then((r) => r.json()),
    ])
      .then(([idx, data]) => {
        setPapers(idx);
        setAllPapersData(data);
        if (idx.length > 0) {
          setSelectedYear(idx[0].year);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!activePaper || !isTimed) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePaper, isTimed]);

  // Auto-save in-progress mock test draft
  useEffect(() => {
    if (!activePaper) return;
    saveMockDraft({
      paperId: activePaper.id,
      paperLabel: activePaper.label,
      currentIdx,
      answers,
      statuses,
      secondsLeft,
      isTimed,
      savedAt: new Date().toISOString(),
    });
  }, [activePaper, currentIdx, answers, statuses, secondsLeft, isTimed]);

  const years = useMemo(() => {
    const s = new Set(papers.map((p) => p.year));
    return Array.from(s).sort((a, b) => b - a);
  }, [papers]);

  const yearSessions = useMemo(
    () => papers.filter((p) => p.year === selectedYear),
    [papers, selectedYear]
  );

  const startTest = (paper: PyqPaperMeta, timed: boolean) => {
    clearMockDraft();
    setDraft(null);
    const qs = allPapersData[paper.id] || [];
    setActivePaper(paper);
    setQuestions(qs);
    setCurrentIdx(0);
    setAnswers({});
    setStatuses({ 0: 'not_answered' });
    setSecondsLeft(180 * 60);
    setIsTimed(timed);
    setConfirmModal(null);
  };

  const resumeDraft = () => {
    if (!draft) return;
    const paper = papers.find((p) => p.id === draft.paperId);
    const qs = allPapersData[draft.paperId] || [];
    if (!paper || qs.length === 0) {
      clearMockDraft();
      setDraft(null);
      return;
    }
    setActivePaper(paper);
    setQuestions(qs);
    setCurrentIdx(Math.min(draft.currentIdx, qs.length - 1));
    setAnswers(draft.answers || {});
    setStatuses(draft.statuses || { 0: 'not_answered' });
    setSecondsLeft(draft.secondsLeft || 180 * 60);
    setIsTimed(draft.isTimed);
  };

  const discardDraft = () => {
    clearMockDraft();
    setDraft(null);
  };

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const goToQuestion = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentIdx(idx);
    setStatuses((prev) => ({
      ...prev,
      [idx]: prev[idx] || 'not_answered',
    }));
  };

  const handleSaveNext = () => {
    const hasAns = Boolean((answers[currentIdx] || '').trim());
    setStatuses((prev) => ({
      ...prev,
      [currentIdx]: hasAns ? 'answered' : 'not_answered',
    }));
    if (currentIdx + 1 < questions.length) {
      goToQuestion(currentIdx + 1);
    }
  };

  const handleMarkReviewNext = () => {
    const hasAns = Boolean((answers[currentIdx] || '').trim());
    setStatuses((prev) => ({
      ...prev,
      [currentIdx]: hasAns ? 'answered_marked' : 'marked',
    }));
    if (currentIdx + 1 < questions.length) {
      goToQuestion(currentIdx + 1);
    }
  };

  const handleClear = () => {
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentIdx];
      return copy;
    });
    setStatuses((prev) => ({ ...prev, [currentIdx]: 'not_answered' }));
  };

  const handleSubmit = () => {
    if (!activePaper) return;
    let totalMarks = 0;
    let maxMarks = 0;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    const sectionBreakdown: MockTestResult['sectionBreakdown'] = {
      'General Aptitude': { attempted: 0, correct: 0, incorrect: 0, marksAwarded: 0, maxMarks: 0 },
      'Computer Science': { attempted: 0, correct: 0, incorrect: 0, marksAwarded: 0, maxMarks: 0 },
    };

    const attempts: QuestionAttempt[] = questions.map((q, idx) => {
      const userAns = (answers[idx] || '').trim().toUpperCase();
      maxMarks += q.marks;
      sectionBreakdown[q.section].maxMarks += q.marks;

      let isCorrect: boolean | null = null;
      let marksAwarded = 0;

      if (!userAns) {
        unattempted++;
      } else {
        attempted++;
        sectionBreakdown[q.section].attempted++;
        if (q.answer) {
          isCorrect = checkIsCorrect(userAns, q.answer, q.type);
          if (isCorrect) {
            correct++;
            marksAwarded = q.marks;
            sectionBreakdown[q.section].correct++;
          } else {
            incorrect++;
            sectionBreakdown[q.section].incorrect++;
            if (q.type === 'MCQ') {
              marksAwarded = -(q.marks / 3);
            }
          }
        }
      }

      totalMarks += marksAwarded;
      sectionBreakdown[q.section].marksAwarded += marksAwarded;

      return {
        questionId: q.id,
        qnum: q.qnum,
        section: q.section,
        marks: q.marks,
        type: q.type,
        userAnswer: userAns,
        correctAnswer: q.answer,
        isCorrect,
        marksAwarded: Number(marksAwarded.toFixed(2)),
        status: statuses[idx] || 'not_visited',
      };
    });

    const result: MockTestResult = {
      id: `mock_${Date.now()}`,
      paperId: activePaper.id,
      paperLabel: activePaper.label,
      date: new Date().toISOString(),
      durationSeconds: isTimed ? 180 * 60 - secondsLeft : 0,
      totalMarks: Number(totalMarks.toFixed(2)),
      maxMarks,
      attempted,
      correct,
      incorrect,
      unattempted,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
      sectionBreakdown,
      attempts,
    };

    saveMockResult(result);
    clearMockDraft();
    setDraft(null);
    setConfirmModal(null);
    setShowCalc(false);
    setActivePaper(null);
    onTestComplete(result);
  };

  if (loading) {
    return <div className="p-12 text-center text-[#64748B] text-sm">Loading 2014–2026 mock papers...</div>;
  }

  // Year -> Session Picker
  if (!activePaper) {
    const draftAnswered = draft ? Object.keys(draft.answers || {}).filter((k) => draft.answers[Number(k)]).length : 0;

    return (
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div>
          <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8]">
            2014 – 2026 • {papers.length} Papers
          </div>
          <h2 className="font-serif-editorial text-3xl text-[#0F172A] mt-1">
            PYQ Mock Test Area
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Select a year below, then choose a session/set to launch a full 65-question mock test.
          </p>
        </div>

        {/* Resume In-Progress Test Banner */}
        {draft && (
          <div className="bg-[#EEF2FF] border border-[#C7D2FE] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8]">
                In-Progress Test Saved
              </div>
              <div className="text-sm font-semibold text-[#0F172A]">{draft.paperLabel}</div>
              <div className="text-xs text-[#475569] font-mono">
                Answered: {draftAnswered} • {draft.isTimed ? `Time left: ${formatTime(draft.secondsLeft)}` : 'Untimed'}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={resumeDraft}
                className="px-4 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium cursor-pointer"
              >
                Resume Test
              </button>
              <button
                onClick={discardDraft}
                className="px-3.5 py-2 rounded-full bg-white border border-[#E4E2DC] hover:border-[#FECACA] text-[#B91C1C] text-xs font-medium cursor-pointer"
              >
                Discard
              </button>
            </div>
          </div>
        )}

        {/* Year Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {years.map((yr) => {
            const count = papers.filter((p) => p.year === yr).length;
            const active = selectedYear === yr;
            return (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white shadow-sm'
                    : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#334155] hover:border-[#1D4ED8]'
                }`}
              >
                {yr}
                <span className={`text-[10px] ${active ? 'text-blue-200' : 'text-[#94A3B8]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Sessions for Selected Year */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {yearSessions.map((paper) => (
            <div
              key={paper.id}
              className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#C9C6BC] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE]">
                    {paper.year} • {paper.sessionLabel || `Set ${paper.set}`}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {paper.questionCount} Qs
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#0F172A] mt-3">{paper.label}</h3>
                <p className="text-xs text-[#64748B] mt-1">180 Mins • 100 Marks • GA + Core CS</p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => startTest(paper, true)}
                  className="flex-1 px-3 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Start Mock
                </button>
                <button
                  onClick={() => startTest(paper, false)}
                  className="px-3.5 py-2 rounded-full bg-white border border-[#E4E2DC] hover:border-[#C9C6BC] text-[#334155] text-xs font-medium cursor-pointer"
                >
                  Untimed
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const answeredCount = questions.filter((_, i) => Boolean((answers[i] || '').trim())).length;
  const markedCount = questions.filter(
    (_, i) => statuses[i] === 'marked' || statuses[i] === 'answered_marked'
  ).length;
  const firstCsIdx = questions.findIndex((item) => item.section === 'Computer Science');

  const paletteColor = (st?: PaletteStatus) => {
    switch (st) {
      case 'answered':
        return 'bg-[#047857] text-white border-[#047857]';
      case 'not_answered':
        return 'bg-[#B91C1C] text-white border-[#B91C1C]';
      case 'marked':
        return 'bg-[#6D28D9] text-white border-[#6D28D9]';
      case 'answered_marked':
        return 'bg-[#1D4ED8] text-white border-[#1D4ED8] ring-2 ring-[#10B981]';
      default:
        return 'bg-white text-[#64748B] border-[#E4E2DC]';
    }
  };

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Top Exam Bar */}
      <div className="min-h-14 px-3 sm:px-5 py-2 border-b border-[#E4E2DC] bg-[#FAF9F6] flex flex-wrap items-center justify-between shrink-0 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={() => setConfirmModal('exit')}
            className="text-xs text-[#64748B] hover:text-[#0F172A] flex items-center gap-1 cursor-pointer shrink-0"
            title="Exit to year picker"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Exit</span>
          </button>
          <span className="font-semibold text-xs sm:text-sm text-[#0F172A] truncate max-w-[140px] sm:max-w-none">{activePaper.label}</span>
          <span className="hidden md:inline text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-[#E4E2DC] text-[#475569] shrink-0">
            {q.section}
          </span>
          <span className="hidden sm:inline text-[11px] font-mono text-[#1D4ED8] shrink-0">
            +{q.marks} / {q.type === 'MCQ' ? `-${(q.marks / 3).toFixed(2)}` : '0'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => setPaletteOpen(true)}
            className="md:hidden px-2.5 py-1.5 rounded-full border border-[#E4E2DC] bg-white text-[11px] font-mono font-semibold text-[#334155] flex items-center gap-1 cursor-pointer"
            title="Open question palette"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>{answeredCount}/{questions.length}</span>
          </button>
          <button
            onClick={() => setShowCalc((v) => !v)}
            className={`px-2.5 sm:px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors ${
              showCalc
                ? 'bg-[#0F172A] border-[#0F172A] text-white'
                : 'bg-white border-[#E4E2DC] text-[#334155] hover:border-[#1D4ED8]'
            }`}
            title="Toggle GATE Virtual Calculator"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Calc</span>
          </button>

          {isTimed && (
            <div className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-white border border-[#E4E2DC] font-mono text-[11px] sm:text-xs font-semibold text-[#B45309]">
              <Clock className="w-3.5 h-3.5 hidden sm:inline" />
              {formatTime(secondsLeft)}
            </div>
          )}

          <button
            onClick={() => setConfirmModal('submit')}
            className="px-3 sm:px-4 py-1.5 rounded-full bg-[#047857] hover:bg-[#065F46] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Submit</span>
          </button>
        </div>
      </div>

      {/* Main Split: Question + Palette */}
      <div className="flex-1 flex overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-5 sm:space-y-6 bg-white min-w-0">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-serif-editorial text-2xl text-[#0F172A]">
              Question {q.qnum}{' '}
              <span className="text-xs font-mono text-[#64748B] ml-2">({q.type})</span>
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => goToQuestion(0)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono border cursor-pointer ${
                  q.section === 'General Aptitude'
                    ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#1D4ED8] font-semibold'
                    : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#64748B]'
                }`}
              >
                GA
              </button>
              {firstCsIdx >= 0 && (
                <button
                  onClick={() => goToQuestion(firstCsIdx)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono border cursor-pointer ${
                    q.section === 'Computer Science'
                      ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#1D4ED8] font-semibold'
                      : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#64748B]'
                  }`}
                >
                  CS
                </button>
              )}
            </div>
          </div>

          <div className="markdown-body max-w-3xl">
            <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
              {q.stem}
            </ReactMarkdown>
          </div>

          {Object.keys(q.options).length > 0 ? (
            <div className="space-y-2.5 max-w-2xl">
              {Object.entries(q.options).map(([key, val]) => {
                const selected = (answers[currentIdx] || '').split(';').includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => {
                      if (q.type === 'MSQ') {
                        const set = new Set((answers[currentIdx] || '').split(';').filter(Boolean));
                        if (set.has(key)) set.delete(key);
                        else set.add(key);
                        setAnswers((prev) => ({
                          ...prev,
                          [currentIdx]: Array.from(set).sort().join(';'),
                        }));
                      } else {
                        setAnswers((prev) => ({ ...prev, [currentIdx]: key }));
                      }
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-start gap-3 cursor-pointer ${
                      selected
                        ? 'bg-[#EEF2FF] border-[#1D4ED8] text-[#0F172A] font-medium'
                        : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#334155] hover:border-[#C9C6BC]'
                    }`}
                  >
                    <span className="font-mono font-semibold text-[#1D4ED8] shrink-0">({key})</span>
                    <span className="min-w-0">
                      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
                        {val}
                      </ReactMarkdown>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <input
              type="text"
              value={answers[currentIdx] || ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [currentIdx]: e.target.value }))}
              placeholder="Enter numerical answer..."
              className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg px-4 py-2.5 text-sm font-mono text-[#0F172A] w-72 focus:outline-none focus:border-[#1D4ED8]"
            />
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-6 border-t border-[#E4E2DC]">
            <button
              onClick={() => goToQuestion(currentIdx - 1)}
              disabled={currentIdx === 0}
              className="px-3.5 py-2 rounded-full bg-[#FAF9F6] border border-[#E4E2DC] hover:border-[#1D4ED8] disabled:opacity-40 text-[#334155] text-xs font-medium flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              onClick={handleSaveNext}
              className="px-4 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" /> Save &amp; Next
            </button>
            <button
              onClick={handleMarkReviewNext}
              className="px-4 py-2 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] hover:bg-[#EDE9FE] text-[#6D28D9] text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Flag className="w-3.5 h-3.5" /> Mark for Review &amp; Next
            </button>
            <button
              onClick={handleClear}
              className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E4E2DC] hover:border-[#C9C6BC] text-[#475569] text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
        </div>

        {/* Mobile Palette Backdrop */}
        {paletteOpen && (
          <div
            className="fixed inset-0 bg-slate-900/40 z-30 md:hidden"
            onClick={() => setPaletteOpen(false)}
          />
        )}

        {/* Question Palette (slide-over drawer on mobile) */}
        <aside
          className={`fixed md:static inset-y-0 right-0 z-40 w-[82vw] max-w-72 md:w-72 shrink-0 border-l border-[#E4E2DC] bg-[#FAF9F6] p-4 overflow-y-auto space-y-4 transform transition-transform duration-200 ${
            paletteOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full md:translate-x-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
              Question Palette ({questions.length})
            </div>
            <button
              onClick={() => setPaletteOpen(false)}
              className="md:hidden p-1 rounded text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              aria-label="Close palette drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  goToQuestion(idx);
                  setPaletteOpen(false);
                }}
                className={`h-9 rounded-lg border text-xs font-mono font-semibold transition-all cursor-pointer ${paletteColor(
                  statuses[idx]
                )} ${currentIdx === idx ? 'ring-2 ring-[#0F172A]' : ''}`}
              >
                {item.qnum}
              </button>
            ))}
          </div>

          {/* Palette Legend */}
          <div className="pt-3 border-t border-[#E4E2DC] space-y-1.5 text-[11px] text-[#475569]">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#047857] inline-block" /> Answered ({answeredCount})
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#B91C1C] inline-block" /> Not Answered
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#6D28D9] inline-block" /> Marked for Review ({markedCount})
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#1D4ED8] ring-1 ring-[#10B981] inline-block" /> Answered &amp; Marked
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-white border border-[#E4E2DC] inline-block" /> Not Visited
            </div>
          </div>
        </aside>
      </div>

      {/* Scientific Calculator */}
      {showCalc && <ScientificCalculator onClose={() => setShowCalc(false)} />}

      {/* Confirmation Modal */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#E4E2DC] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#0F172A]">
              <AlertTriangle className="w-5 h-5 text-[#B45309]" />
              <h3 className="text-lg font-semibold">
                {confirmModal === 'submit' ? 'Submit Mock Test?' : 'Exit Mock Test?'}
              </h3>
            </div>
            {confirmModal === 'submit' ? (
              <div className="space-y-3 text-sm text-[#475569]">
                <p>Once submitted, your score will be calculated and saved to Results.</p>
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                  <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-2">
                    <div className="text-base font-bold text-[#047857]">{answeredCount}</div>
                    <div className="text-[#047857]">Answered</div>
                  </div>
                  <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-2">
                    <div className="text-base font-bold text-[#B91C1C]">
                      {questions.length - answeredCount}
                    </div>
                    <div className="text-[#B91C1C]">Unanswered</div>
                  </div>
                  <div className="bg-[#F5F3FF] border border-[#DDD6FE] rounded-lg p-2">
                    <div className="text-base font-bold text-[#6D28D9]">{markedCount}</div>
                    <div className="text-[#6D28D9]">Marked</div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#475569]">
                Your progress is auto-saved. You can return anytime and click <strong>Resume Test</strong>, or discard this attempt.
              </p>
            )}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E4E2DC] text-xs font-medium text-[#334155] cursor-pointer"
              >
                Cancel
              </button>
              {confirmModal === 'exit' ? (
                <>
                  <button
                    onClick={() => {
                      discardDraft();
                      setConfirmModal(null);
                      setShowCalc(false);
                      setActivePaper(null);
                    }}
                    className="px-4 py-2 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-xs font-medium cursor-pointer"
                  >
                    Discard &amp; Exit
                  </button>
                  <button
                    onClick={() => {
                      setConfirmModal(null);
                      setShowCalc(false);
                      setActivePaper(null);
                    }}
                    className="px-4 py-2 rounded-full bg-[#1D4ED8] text-white text-xs font-medium cursor-pointer"
                  >
                    Save &amp; Exit
                  </button>
                </>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 rounded-full bg-[#047857] hover:bg-[#065F46] text-white text-xs font-medium cursor-pointer"
                >
                  Confirm Submit
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
