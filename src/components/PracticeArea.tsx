import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowLeft,
  BookOpen,
  Search,
  ExternalLink,
  Shuffle,
  X,
  ZoomIn,
} from 'lucide-react';
import type { PracticeQuestion } from '../types';
import {
  addMistakeEntry,
  getBookmarks,
  getPracticeAttempts,
  savePracticeAttempt,
  toggleBookmark,
} from '../utils/storage';
import { checkIsCorrect } from '../utils/grading';

interface PracticeAreaProps {
  initialSubject?: string;
}

const PAGE_SIZE = 15;
const CHOICES = ['A', 'B', 'C', 'D'] as const;

export function PracticeArea({ initialSubject }: PracticeAreaProps) {
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVolume, setSelectedVolume] = useState<string | null>(() => {
    if (initialSubject) return 'All';
    return sessionStorage.getItem('gk_practice_vol');
  });
  const [subject, setSubject] = useState<string>(initialSubject || 'All');
  const [subtopic, setSubtopic] = useState<string>('All');
  const [qType, setQType] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(() => {
    const saved = Number(sessionStorage.getItem('gk_practice_page') || '1');
    return Number.isFinite(saved) && saved >= 1 ? saved : 1;
  });
  const [pageInput, setPageInput] = useState<string>(() => String(page));

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [attempts, setAttempts] = useState(() => getPracticeAttempts());
  const [bookmarks, setBookmarks] = useState(() => getBookmarks());
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [zoomImg, setZoomImg] = useState<{ url: string; alt: string } | null>(null);

  useEffect(() => {
    setPageInput(String(page));
    sessionStorage.setItem('gk_practice_page', String(page));
  }, [page]);

  useEffect(() => {
    if (selectedVolume) sessionStorage.setItem('gk_practice_vol', selectedVolume);
    else sessionStorage.removeItem('gk_practice_vol');
  }, [selectedVolume]);

  const goToPage = (target: number, maxP: number) => {
    const clamped = Math.max(1, Math.min(maxP, Math.floor(target) || 1));
    setPage(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    fetch('/data/practice_bank.json')
      .then((res) => res.json())
      .then((data: PracticeQuestion[]) => setQuestions(data))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
      setSubtopic('All');
      setPage(1);
    }
  }, [initialSubject]);

  const volumeQuestions = useMemo(() => {
    if (!selectedVolume || selectedVolume === 'All') return questions;
    return questions.filter((q) => q.volume === selectedVolume);
  }, [questions, selectedVolume]);

  const subjects = useMemo(() => {
    const set = new Set(volumeQuestions.map((q) => q.subject));
    return ['All', ...Array.from(set).sort()];
  }, [volumeQuestions]);

  const subtopics = useMemo(() => {
    const filtered = subject === 'All' ? volumeQuestions : volumeQuestions.filter((q) => q.subject === subject);
    const set = new Set(filtered.map((q) => q.subtopic));
    return ['All', ...Array.from(set).sort()];
  }, [volumeQuestions, subject]);

  const filteredQuestions = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    return volumeQuestions.filter((q) => {
      if (
        subject !== 'All' &&
        q.subject !== subject &&
        !q.subject.toLowerCase().includes(subject.toLowerCase())
      ) {
        return false;
      }
      if (subtopic !== 'All' && q.subtopic !== subtopic) return false;
      if (qType === 'Gradable' && q.type === 'DESCRIPTIVE') return false;
      if (qType !== 'All' && qType !== 'Gradable' && q.type !== qType) return false;
      if (statusFilter === 'Unattempted' && attempts[q.id]) return false;
      if (statusFilter === 'Correct' && (!attempts[q.id] || !attempts[q.id].isCorrect)) return false;
      if (statusFilter === 'Wrong' && (!attempts[q.id] || attempts[q.id].isCorrect)) return false;
      if (statusFilter === 'Bookmarked' && !bookmarks.includes(q.id)) return false;
      if (needle) {
        const hay = `${q.qnum} ${q.subject} ${q.subtopic} ${q.source || ''}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [volumeQuestions, subject, subtopic, qType, statusFilter, searchQuery, attempts, bookmarks]);

  const displayedQuestions = useMemo(() => {
    if (shuffleSeed === 0) return filteredQuestions;
    const copy = [...filteredQuestions];
    let s = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [filteredQuestions, shuffleSeed]);

  const totalPages = Math.max(1, Math.ceil(displayedQuestions.length / PAGE_SIZE));
  const pagedQuestions = displayedQuestions.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const filteredAttemptedCount = filteredQuestions.filter((q) => Boolean(attempts[q.id])).length;
  const filteredCorrectCount = filteredQuestions.filter((q) => attempts[q.id]?.isCorrect).length;

  const toggleMsqChoice = (qId: string, letter: string) => {
    setSelectedAnswers((prev) => {
      const current = (prev[qId] || '')
        .split(';')
        .filter(Boolean);
      const set = new Set(current);
      if (set.has(letter)) set.delete(letter);
      else set.add(letter);
      return { ...prev, [qId]: Array.from(set).sort().join(';') };
    });
    setChecked((prev) => ({ ...prev, [qId]: false }));
  };

  const handleCheck = (q: PracticeQuestion) => {
    const userAns = (selectedAnswers[q.id] || '').trim();
    if (!userAns) return;
    setChecked((prev) => ({ ...prev, [q.id]: true }));

    if (q.answer) {
      const isCorrect = checkIsCorrect(userAns, q.answer, q.type);
      const nextAttempts = savePracticeAttempt({
        questionId: q.id,
        subject: q.subject,
        subtopic: q.subtopic,
        isCorrect,
        timestamp: new Date().toISOString(),
      });
      setAttempts(nextAttempts);

      if (!isCorrect) {
        addMistakeEntry({
          id: `mistake_${q.id}`,
          questionId: q.id,
          subject: q.subject,
          subtopic: q.subtopic,
          stem: q.source || `${q.volume} — Question ${q.qnum}`,
          userAnswer: userAns.toUpperCase(),
          correctAnswer: q.answer.toUpperCase(),
          reason: 'Practice mistake',
          timestamp: new Date().toISOString(),
          qrUrl: q.qrUrl,
        });
      }
    }
  };

  const handleSelfMark = (q: PracticeQuestion, isCorrect: boolean) => {
    const nextAttempts = savePracticeAttempt({
      questionId: q.id,
      subject: q.subject,
      subtopic: q.subtopic,
      isCorrect,
      timestamp: new Date().toISOString(),
    });
    setAttempts(nextAttempts);
    if (!isCorrect) {
      addMistakeEntry({
        id: `mistake_${q.id}`,
        questionId: q.id,
        subject: q.subject,
        subtopic: q.subtopic,
        stem: q.source || `${q.volume} — Question ${q.qnum}`,
        userAnswer: 'Self-marked for review',
        correctAnswer: q.answer || 'See solution link',
        reason: 'Self-marked for review',
        timestamp: new Date().toISOString(),
        qrUrl: q.qrUrl,
      });
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-[#64748B] text-sm">
        Loading practice question bank...
      </div>
    );
  }

  if (!selectedVolume) {
    const v1Count = questions.filter((q) => q.volume === 'Volume 1').length;
    const v2Count = questions.filter((q) => q.volume === 'Volume 2').length;
    const volCards = [
      {
        id: 'Volume 1',
        title: 'Volume 1 — Math & General Aptitude',
        desc: 'Discrete Mathematics, Combinatory, Graph Theory, Mathematical Logic, Set Theory, Calculus, Linear Algebra, Probability & GA.',
        count: v1Count,
        badge: 'VOL 01',
      },
      {
        id: 'Volume 2',
        title: 'Volume 2 — Core CS Subjects',
        desc: 'Algorithms, CO & Architecture, Compiler Design, Computer Networks, DBMS, Digital Logic, OS, Programming & DS, TOC.',
        count: v2Count,
        badge: 'VOL 02',
      },
    ];

    return (
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div>
          <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8]">
            GATE Overflow Practice Bank • {questions.length} Questions
          </div>
          <h2 className="font-serif-editorial text-3xl text-[#0F172A] mt-1">
            Choose a Volume to Practice
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Volumes 1 and 2 are separated so you can drill Math/GA or Core CS without wading through hundreds of pages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {volCards.map((v) => {
            const done = questions.filter((q) => q.volume === v.id && attempts[q.id]).length;
            const pct = v.count ? Math.round((done / v.count) * 100) : 0;
            return (
              <button
                key={v.id}
                onClick={() => {
                  setSelectedVolume(v.id);
                  setSubject('All');
                  setSubtopic('All');
                  setPage(1);
                }}
                className="text-left bg-[#FAF9F6] border border-[#E4E2DC] hover:border-[#1D4ED8] rounded-2xl p-6 space-y-4 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE]">
                    {v.badge}
                  </span>
                  <span className="text-xs font-mono text-[#64748B]">{v.count} Qs</span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#1D4ED8]" />
                    {v.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{v.desc}</p>
                </div>
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-[11px] font-mono text-[#64748B]">
                    <span>Attempted: {done}/{v.count}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-[#E4E2DC] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1D4ED8]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => {
            setSelectedVolume('All');
            setSubject('All');
            setSubtopic('All');
            setPage(1);
          }}
          className="px-4 py-2 rounded-full bg-white border border-[#E4E2DC] hover:border-[#1D4ED8] text-xs font-medium text-[#334155] cursor-pointer"
        >
          Browse All {questions.length} Questions Together →
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-3 py-4 sm:px-6 sm:py-6 space-y-5 sm:space-y-6">
      {/* Header & Filters */}
      <div className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSelectedVolume(null);
                setSubject('All');
                setSubtopic('All');
                setSearchQuery('');
              }}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E4E2DC] hover:border-[#1D4ED8] text-xs text-[#475569] hover:text-[#1D4ED8] flex items-center gap-1 cursor-pointer"
              title="Back to Volume Picker"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Volumes
            </button>
            <Filter className="w-4 h-4 text-[#1D4ED8]" />
            <h2 className="font-serif-editorial text-2xl text-[#0F172A]">
              {selectedVolume === 'All' ? 'All Volumes' : selectedVolume}
            </h2>
            <span className="text-xs font-mono bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE] px-2.5 py-0.5 rounded-full">
              {filteredQuestions.length} questions
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                setShuffleSeed((s) => (s === 0 ? Date.now() % 100000 : 0));
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 ${
                shuffleSeed !== 0
                  ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                  : 'bg-white border-[#E4E2DC] text-[#475569] hover:border-[#1D4ED8]'
              }`}
              title="Toggle randomized question order"
            >
              <Shuffle className="w-3.5 h-3.5" />
              {shuffleSeed !== 0 ? 'Shuffled' : 'Shuffle'}
            </button>
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Jump by # (e.g. 1.3.3) or topic..."
                className="bg-white border border-[#E4E2DC] rounded-full pl-8 pr-3 py-1.5 text-xs text-[#0F172A] w-full sm:w-56 focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <select
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setSubtopic('All');
              setPage(1);
            }}
            className="bg-white border border-[#E4E2DC] rounded-lg px-3 py-2 text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                Subject: {s}
              </option>
            ))}
          </select>

          <select
            value={subtopic}
            onChange={(e) => {
              setSubtopic(e.target.value);
              setPage(1);
            }}
            className="bg-white border border-[#E4E2DC] rounded-lg px-3 py-2 text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
          >
            {subtopics.map((st) => (
              <option key={st} value={st}>
                Subtopic: {st}
              </option>
            ))}
          </select>

          <select
            value={qType}
            onChange={(e) => {
              setQType(e.target.value);
              setPage(1);
            }}
            className="bg-white border border-[#E4E2DC] rounded-lg px-3 py-2 text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
          >
            <option value="Gradable">Type: MCQ / MSQ / NAT</option>
            <option value="MCQ">MCQ Only</option>
            <option value="MSQ">MSQ Only</option>
            <option value="NAT">NAT Only</option>
            <option value="DESCRIPTIVE">Descriptive / Proof</option>
            <option value="All">All (incl. Descriptive)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="bg-white border border-[#E4E2DC] rounded-lg px-3 py-2 text-xs text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
          >
            <option value="All">Status: All</option>
            <option value="Unattempted">Unattempted</option>
            <option value="Correct">Correct Only</option>
            <option value="Wrong">Wrong Only</option>
            <option value="Bookmarked">Bookmarked</option>
          </select>
        </div>

        {/* Filtered Progress Strip */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#64748B] pt-1 border-t border-[#E4E2DC]">
          <span>
            Attempted: <strong className="text-[#0F172A]">{filteredAttemptedCount}</strong> / {filteredQuestions.length}
          </span>
          <span>
            Correct: <strong className="text-[#047857]">{filteredCorrectCount}</strong>
          </span>
          <span>
            Remaining: <strong className="text-[#B45309]">{filteredQuestions.length - filteredAttemptedCount}</strong>
          </span>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-5">
        {pagedQuestions.map((q) => {
          const isBookmarked = bookmarks.includes(q.id);
          const isChecked = checked[q.id];
          const userAns = selectedAnswers[q.id] || '';
          const msqSelected = new Set(userAns.split(';').filter(Boolean));
          const isCorrect =
            isChecked && q.answer ? checkIsCorrect(userAns, q.answer, q.type) : null;

          const typeBadgeStyle =
            q.type === 'MCQ'
              ? 'bg-[#EEF2FF] text-[#1D4ED8] border-[#C7D2FE]'
              : q.type === 'MSQ'
              ? 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]'
              : q.type === 'NAT'
              ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
              : 'bg-[#F4F2ED] text-[#64748B] border-[#E4E2DC]';

          return (
            <div
              key={q.id}
              className="bg-white border border-[#E4E2DC] rounded-xl p-5 space-y-4 hover:border-[#C9C6BC] transition-colors"
            >
              {/* Meta header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="font-semibold text-[#1D4ED8]">#{q.qnum}</span>
                  <span className={`px-2 py-0.5 rounded-full border font-semibold ${typeBadgeStyle}`}>
                    {q.type}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F2ED] text-[#475569] border border-[#E4E2DC]">
                    {q.subject}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FAF9F6] text-[#64748B] border border-[#E4E2DC]">
                    {q.subtopic}
                  </span>
                  <span className="text-[#94A3B8]">
                    {q.volume} • p.{q.page}
                  </span>
                </div>

                <button
                  onClick={() => setBookmarks(toggleBookmark(q.id))}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'text-[#B45309] bg-[#FFFBEB]'
                      : 'text-[#94A3B8] hover:text-[#0F172A]'
                  }`}
                  title="Bookmark question"
                >
                  <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Exact cropped PDF question image(s) with QR hidden until revealed */}
              <div className="rounded-lg border border-[#E4E2DC] bg-white overflow-hidden relative group">
                {q.imageUrls.map((url, idx) => (
                  <div key={url} className="relative">
                    <img
                      src={url}
                      alt={`${q.subject} ${q.qnum}${idx > 0 ? ' (continued)' : ''}`}
                      loading="lazy"
                      onClick={() => setZoomImg({ url, alt: `${q.subject} ${q.qnum}` })}
                      className="w-full h-auto block cursor-zoom-in"
                      title="Click to zoom diagram/question"
                    />
                    {idx === 0 && (
                      <button
                        onClick={() => setZoomImg({ url, alt: `${q.subject} ${q.qnum}` })}
                        className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/70 text-white cursor-pointer"
                        title="Zoom image"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {idx === 0 && !revealed[q.id] && !isChecked && (
                      <div
                        className="absolute top-0 right-0 w-[10%] min-w-[68px] h-[72px] bg-[#FAF9F6] border-l border-b border-[#E4E2DC] flex items-center justify-center"
                        title="Click 'Reveal Answer' to show QR code"
                      >
                        <span className="text-[9px] font-mono uppercase tracking-wider text-[#94A3B8] text-center leading-tight px-1">
                          QR<br />Hidden
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Interactive answer controls matched to question type */}
              {q.type === 'MCQ' && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] mr-1">
                    Select one:
                  </span>
                  {CHOICES.map((letter) => {
                    const active = userAns === letter;
                    return (
                      <button
                        key={letter}
                        onClick={() => {
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: letter }));
                          setChecked((prev) => ({ ...prev, [q.id]: false }));
                        }}
                        className={`w-12 h-9 rounded-full border text-sm font-mono font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white shadow-sm'
                            : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#334155] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'MSQ' && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#6D28D9] mr-1">
                    Select all that apply:
                  </span>
                  {CHOICES.map((letter) => {
                    const active = msqSelected.has(letter);
                    return (
                      <button
                        key={letter}
                        onClick={() => toggleMsqChoice(q.id, letter)}
                        className={`w-12 h-9 rounded-lg border text-sm font-mono font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#6D28D9] border-[#6D28D9] text-white shadow-sm'
                            : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#334155] hover:border-[#6D28D9] hover:text-[#6D28D9]'
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'NAT' && (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#047857]">
                    Numerical Answer:
                  </span>
                  <input
                    type="text"
                    value={userAns}
                    onChange={(e) => {
                      setSelectedAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                      setChecked((prev) => ({ ...prev, [q.id]: false }));
                    }}
                    placeholder="e.g. 42 or 0.75"
                    className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg px-3.5 py-2 text-sm font-mono text-[#0F172A] w-56 focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              )}

              {/* Footer: Check & Reveal Answer buttons + Feedback */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4E2DC]">
                <div className="flex flex-wrap items-center gap-2">
                  {q.type !== 'DESCRIPTIVE' && (
                    <button
                      onClick={() => handleCheck(q)}
                      disabled={!userAns}
                      className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-40 text-white transition-colors cursor-pointer"
                    >
                      Check Answer
                    </button>
                  )}
                  <button
                    onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#FAF9F6] border border-[#E4E2DC] hover:border-[#1D4ED8] text-[#334155] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    {revealed[q.id] ? 'Hide Answer & QR' : 'Reveal Answer'}
                  </button>
                  {(q.type === 'DESCRIPTIVE' || !q.answer) && (
                    <>
                      <button
                        onClick={() => handleSelfMark(q, true)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          attempts[q.id]?.isCorrect === true
                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                            : 'bg-white border-[#E4E2DC] text-[#475569] hover:border-[#047857] hover:text-[#047857]'
                        }`}
                      >
                        Got it
                      </button>
                      <button
                        onClick={() => handleSelfMark(q, false)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          attempts[q.id]?.isCorrect === false
                            ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                            : 'bg-white border-[#E4E2DC] text-[#475569] hover:border-[#B91C1C] hover:text-[#B91C1C]'
                        }`}
                      >
                        Need Review
                      </button>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs font-medium">
                  {isChecked && isCorrect === true && (
                    <span className="flex items-center gap-1.5 text-[#047857] bg-[#ECFDF5] px-2.5 py-1 rounded-full border border-[#A7F3D0]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Correct! (Key: {q.answer})
                    </span>
                  )}
                  {isChecked && isCorrect === false && (
                    <span className="flex items-center gap-1.5 text-[#B91C1C] bg-[#FEF2F2] px-2.5 py-1 rounded-full border border-[#FECACA]">
                      <XCircle className="w-3.5 h-3.5" /> Incorrect (Key: {q.answer})
                    </span>
                  )}
                  {isChecked && isCorrect === null && (
                    <span className="flex items-center gap-1.5 text-[#B45309] bg-[#FFFBEB] px-2.5 py-1 rounded-full border border-[#FDE68A]">
                      <AlertTriangle className="w-3.5 h-3.5" /> Answer key unavailable in PDF
                    </span>
                  )}
                  {!isChecked && revealed[q.id] && (
                    <span className="flex items-center gap-1.5 text-[#1D4ED8] bg-[#EEF2FF] px-2.5 py-1 rounded-full border border-[#C7D2FE]">
                      Key: {q.answer || 'See solution link'}
                    </span>
                  )}
                  {(isChecked || revealed[q.id]) && q.qrUrl && (
                    <a
                      href={q.qrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#0F172A] bg-[#FAF9F6] hover:bg-[#EEF2FF] hover:text-[#1D4ED8] hover:border-[#C7D2FE] px-2.5 py-1 rounded-full border border-[#E4E2DC] transition-colors"
                      title={`Open on GATE Overflow: ${q.qrUrl}`}
                    >
                      <span>Solution</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Standalone lossless QR code revealed with answer */}
              {(isChecked || revealed[q.id]) && q.qrImageUrl && (
                <div className="flex items-center gap-3 pt-2.5 border-t border-dashed border-[#E4E2DC]">
                  <img
                    src={q.qrImageUrl}
                    alt={`QR code for ${q.qnum}`}
                    className="w-16 h-16 rounded border border-[#E4E2DC] bg-white p-0.5 [image-rendering:pixelated]"
                  />
                  <div className="text-[11px] text-[#64748B] space-y-0.5">
                    <div className="font-semibold text-[#334155]">Scan or open official solution</div>
                    {q.qrUrl && (
                      <a
                        href={q.qrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#1D4ED8] hover:underline break-all"
                      >
                        {q.qrUrl}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Smart Jump-to-Page Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => goToPage(1, totalPages)}
            disabled={page === 1}
            className="p-2 rounded-full bg-white border border-[#E4E2DC] text-[#475569] disabled:opacity-40 hover:border-[#1D4ED8] cursor-pointer"
            title="First page"
          >
            <ChevronsLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => goToPage(page - 1, totalPages)}
            disabled={page === 1}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[#E4E2DC] text-xs font-medium text-[#475569] disabled:opacity-40 flex items-center gap-1 hover:border-[#1D4ED8] cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            goToPage(Number(pageInput), totalPages);
          }}
          className="flex items-center gap-2 text-xs text-[#64748B] font-mono"
        >
          <span>Page</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            className="w-16 text-center bg-white border border-[#E4E2DC] rounded-lg px-2 py-1 text-xs font-mono text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
          />
          <span>of {totalPages}</span>
          <button
            type="submit"
            className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE] hover:bg-[#1D4ED8] hover:text-white text-[11px] font-medium cursor-pointer"
          >
            Go
          </button>
        </form>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => goToPage(page + 1, totalPages)}
            disabled={page === totalPages}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[#E4E2DC] text-xs font-medium text-[#475569] disabled:opacity-40 flex items-center gap-1 hover:border-[#1D4ED8] cursor-pointer"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => goToPage(totalPages, totalPages)}
            disabled={page === totalPages}
            className="p-2 rounded-full bg-white border border-[#E4E2DC] text-[#475569] disabled:opacity-40 hover:border-[#1D4ED8] cursor-pointer"
            title="Last page"
          >
            <ChevronsRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Image Zoom Lightbox */}
      {zoomImg && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomImg(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] bg-white rounded-2xl p-3 overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setZoomImg(null)}
              className="sticky top-0 float-right p-2 rounded-full bg-slate-900 text-white hover:bg-slate-700 cursor-pointer"
              title="Close zoom"
            >
              <X className="w-4 h-4" />
            </button>
            <img src={zoomImg.url} alt={zoomImg.alt} className="w-full h-auto block" />
          </div>
        </div>
      )}
    </div>
  );
}
