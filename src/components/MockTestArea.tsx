import { useEffect, useState } from 'react';
import { Clock, FileText, Play, Flag, CheckSquare, RotateCcw, Send } from 'lucide-react';
import type { MockTestResult, PaletteStatus, PyqPaperMeta, PyqQuestion, QuestionAttempt } from '../types';
import { saveMockResult } from '../utils/storage';

interface MockTestAreaProps {
  onTestComplete: (result: MockTestResult) => void;
}

export function MockTestArea({ onTestComplete }: MockTestAreaProps) {
  const [papers, setPapers] = useState<PyqPaperMeta[]>([]);
  const [allPapersData, setAllPapersData] = useState<Record<string, PyqQuestion[]>>({});
  const [loading, setLoading] = useState(true);

  const [activePaper, setActivePaper] = useState<PyqPaperMeta | null>(null);
  const [questions, setQuestions] = useState<PyqQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [statuses, setStatuses] = useState<Record<number, PaletteStatus>>({});
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [isTimed, setIsTimed] = useState(true);
  const [showPdf, setShowPdf] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/data/pyq_index.json').then((r) => r.json()),
      fetch('/data/pyq_papers.json').then((r) => r.json()),
    ])
      .then(([idx, data]) => {
        setPapers(idx);
        setAllPapersData(data);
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

  const startTest = (paper: PyqPaperMeta, timed: boolean) => {
    const qs = allPapersData[paper.id] || [];
    const finalQs: PyqQuestion[] =
      qs.length > 0
        ? qs
        : Array.from({ length: 65 }, (_, i) => {
            const qnum = i + 1;
            return {
              id: `${paper.id}_Q${qnum}`,
              qnum,
              section: qnum <= 10 ? 'General Aptitude' : 'Computer Science',
              marks: qnum <= 5 || (11 <= qnum && qnum <= 35) ? 1 : 2,
              type: 'MCQ',
              stem: `Refer to Question ${qnum} in the attached PDF.`,
              options: { A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' },
              answer: null,
            };
          });

    setActivePaper(paper);
    setQuestions(finalQs);
    setCurrentIdx(0);
    setAnswers({});
    setStatuses({ 0: 'not_answered' });
    setSecondsLeft(180 * 60);
    setIsTimed(timed);
    setShowPdf(qs.length < 20);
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
    return <div className="p-12 text-center text-[#64748B] text-sm">Loading 2014–2025 PYQ papers...</div>;
  }

  if (!activePaper) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div>
          <h2 className="font-serif-editorial text-3xl text-[#0F172A]">PYQ Mock Test Area (2014–2025)</h2>
          <p className="text-sm text-[#475569] mt-1">
            Full-length 65-question GATE CS papers with authentic 180-minute timer, negative marking, and side-by-side PDF support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#C9C6BC] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE]">
                    {paper.year}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {paper.questionCount > 0 ? `${paper.questionCount} Qs parsed` : 'PDF Mode'}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#0F172A] mt-2.5">{paper.label}</h3>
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
          <span className="font-semibold text-sm text-[#0F172A]">{activePaper.label}</span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white border border-[#E4E2DC] text-[#475569]">
            {q.section}
          </span>
          <span className="text-[11px] font-mono text-[#1D4ED8]">
            +{q.marks} / {q.type === 'MCQ' ? `-${(q.marks / 3).toFixed(2)}` : '0'} marks
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowPdf((v) => !v)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-1.5 cursor-pointer ${
              showPdf
                ? 'bg-[#EEF2FF] border-[#C7D2FE] text-[#1D4ED8]'
                : 'bg-white border-[#E4E2DC] text-[#475569]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            {showPdf ? 'Hide PDF' : 'View Original PDF'}
          </button>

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

      {/* Main Split */}
      <div className="flex-1 flex overflow-hidden">
        {/* Question Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-white">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-editorial text-2xl text-[#0F172A]">
              Question {q.qnum} <span className="text-xs font-mono text-[#64748B] ml-2">({q.type})</span>
            </h3>
          </div>

          <p className="text-[#0F172A] text-[15px] leading-relaxed whitespace-pre-wrap">{q.stem}</p>

          {Object.keys(q.options).length > 0 ? (
            <div className="space-y-2.5 max-w-2xl">
              {Object.entries(q.options).map(([key, val]) => {
                const selected = answers[currentIdx] === key;
                return (
                  <button
                    key={key}
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: key }))}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-start gap-3 cursor-pointer ${
                      selected
                        ? 'bg-[#EEF2FF] border-[#1D4ED8] text-[#0F172A] font-medium'
                        : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#334155] hover:border-[#C9C6BC]'
                    }`}
                  >
                    <span className="font-mono font-semibold text-[#1D4ED8]">({key})</span>
                    <span>{val}</span>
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
              className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg px-4 py-2.5 text-sm text-[#0F172A] w-72 focus:outline-none focus:border-[#1D4ED8]"
            />
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-6 border-t border-[#E4E2DC]">
            <button
              onClick={handleSaveNext}
              className="px-4 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" /> Save & Next
            </button>
            <button
              onClick={handleMarkReviewNext}
              className="px-4 py-2 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] hover:bg-[#EDE9FE] text-[#6D28D9] text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Flag className="w-3.5 h-3.5" /> Mark for Review & Next
            </button>
            <button
              onClick={handleClear}
              className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E4E2DC] hover:border-[#C9C6BC] text-[#475569] text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
        </div>

        {/* Optional PDF Viewer */}
        {showPdf && (
          <div className="w-[42%] border-l border-[#E4E2DC] bg-[#F4F2ED]">
            <iframe
              src={activePaper.pdfUrl}
              title={activePaper.label}
              className="w-full h-full"
            />
          </div>
        )}

        {/* Question Palette */}
        <aside className="w-72 shrink-0 border-l border-[#E4E2DC] bg-[#FAF9F6] p-4 overflow-y-auto space-y-4">
          <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
            Question Palette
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
