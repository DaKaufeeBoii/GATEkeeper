import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Clock, Play, Flag, CheckSquare, RotateCcw, Send, ArrowLeft } from 'lucide-react';
import type { MockTestResult, PaletteStatus, PyqPaperMeta, PyqQuestion, QuestionAttempt } from '../types';
import { saveMockResult } from '../utils/storage';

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

  const years = useMemo(() => {
    const s = new Set(papers.map((p) => p.year));
    return Array.from(s).sort((a, b) => b - a);
  }, [papers]);

  const yearSessions = useMemo(
    () => papers.filter((p) => p.year === selectedYear),
    [papers, selectedYear]
  );

  const startTest = (paper: PyqPaperMeta, timed: boolean) => {
    const qs = allPapersData[paper.id] || [];
    setActivePaper(paper);
    setQuestions(qs);
    setCurrentIdx(0);
    setAnswers({});
    setStatuses({ 0: 'not_answered' });
    setSecondsLeft(180 * 60);
    setIsTimed(timed);
  };

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const goToQuestion = (idx: number) => {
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
          isCorrect = userAns === q.answer.trim().toUpperCase();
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
    setActivePaper(null);
    onTestComplete(result);
  };

  if (loading) {
    return <div className="p-12 text-center text-[#64748B] text-sm">Loading 2014–2026 mock papers...</div>;
  }

  // Year -> Session Picker
  if (!activePaper) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div>
          <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8]">
            2014 – 2026 • 23 Papers
          </div>
          <h2 className="font-serif-editorial text-3xl text-[#0F172A] mt-1">
            PYQ Mock Test Area
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Select a year below, then choose a session/set to launch a full 65-question mock test.
          </p>
        </div>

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
      <div className="h-14 px-6 border-b border-[#E4E2DC] bg-[#FAF9F6] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActivePaper(null)}
            className="text-xs text-[#64748B] hover:text-[#0F172A] flex items-center gap-1 cursor-pointer"
            title="Exit to year picker"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Exit
          </button>
          <span className="font-semibold text-sm text-[#0F172A]">{activePaper.label}</span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-[#E4E2DC] text-[#475569]">
            {q.section}
          </span>
          <span className="text-[11px] font-mono text-[#1D4ED8]">
            +{q.marks} / {q.type === 'MCQ' ? `-${(q.marks / 3).toFixed(2)}` : '0'} marks
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {isTimed && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E4E2DC] font-mono text-xs font-semibold text-[#B45309]">
              <Clock className="w-3.5 h-3.5" />
              {formatTime(secondsLeft)}
            </div>
          )}

          <button
            onClick={handleSubmit}
            className="px-4 py-1.5 rounded-full bg-[#047857] hover:bg-[#065F46] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Submit Test
          </button>
        </div>
      </div>

      {/* Main Split: Question + Palette (NO PDF Viewer) */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-white">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-editorial text-2xl text-[#0F172A]">
              Question {q.qnum}{' '}
              <span className="text-xs font-mono text-[#64748B] ml-2">({q.type})</span>
            </h3>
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

        {/* Question Palette */}
        <aside className="w-72 shrink-0 border-l border-[#E4E2DC] bg-[#FAF9F6] p-4 overflow-y-auto space-y-4">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
            Question Palette ({questions.length})
          </div>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => goToQuestion(idx)}
                className={`h-9 rounded-lg border text-xs font-mono font-semibold transition-all cursor-pointer ${paletteColor(
                  statuses[idx]
                )} ${currentIdx === idx ? 'ring-2 ring-[#0F172A]' : ''}`}
              >
                {item.qnum}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
