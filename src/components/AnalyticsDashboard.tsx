import { useMemo, useRef, useState } from 'react';
import {
  Award,
  Target,
  AlertTriangle,
  Trash2,
  ArrowRight,
  BarChart3,
  Clock,
  Download,
  Upload,
  ExternalLink,
  CheckCircle2,
  XCircle,
  MinusCircle,
} from 'lucide-react';
import type { MockTestResult } from '../types';
import {
  exportAllData,
  getMistakeLog,
  getMockResults,
  getPracticeAttempts,
  importAllData,
  removeMistakeEntry,
} from '../utils/storage';

interface AnalyticsDashboardProps {
  latestResult: MockTestResult | null;
  onDrillSubject: (subject: string) => void;
}

export function AnalyticsDashboard({ latestResult, onDrillSubject }: AnalyticsDashboardProps) {
  const [mockResults] = useState<MockTestResult[]>(() => getMockResults());
  const [selectedResult, setSelectedResult] = useState<MockTestResult | null>(
    latestResult || mockResults[0] || null
  );
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect' | 'unattempted'>('all');
  const [mistakes, setMistakes] = useState(() => getMistakeLog());
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const practiceAttempts = useMemo(() => Object.values(getPracticeAttempts()), []);

  const subjectStats = useMemo(() => {
    const map: Record<string, { total: number; correct: number }> = {};
    for (const a of practiceAttempts) {
      if (!map[a.subject]) map[a.subject] = { total: 0, correct: 0 };
      map[a.subject].total++;
      if (a.isCorrect) map[a.subject].correct++;
    }
    return Object.entries(map)
      .map(([subject, s]) => ({
        subject,
        total: s.total,
        correct: s.correct,
        accuracy: Math.round((s.correct / s.total) * 100),
      }))
      .sort((a, b) => a.accuracy - b.accuracy);
  }, [practiceAttempts]);

  const weakSubjects = subjectStats.filter((s) => s.accuracy < 60);

  const filteredAttempts = useMemo(() => {
    if (!selectedResult) return [];
    return selectedResult.attempts.filter((a) => {
      if (reviewFilter === 'correct') return a.isCorrect === true;
      if (reviewFilter === 'incorrect') return a.isCorrect === false;
      if (reviewFilter === 'unattempted') return !a.userAnswer;
      return true;
    });
  }, [selectedResult, reviewFilter]);

  const handleExport = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gatekeeper-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg('Backup downloaded as JSON.');
    setTimeout(() => setBackupMsg(null), 3000);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importAllData(String(reader.result || ''));
      setBackupMsg(res.message);
      if (res.ok) {
        setTimeout(() => window.location.reload(), 900);
      } else {
        setTimeout(() => setBackupMsg(null), 4000);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const trendResults = useMemo(() => [...mockResults].reverse().slice(-10), [mockResults]);

  return (
    <div className="max-w-5xl mx-auto px-3 py-5 sm:px-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Backup / Restore Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl px-5 py-3.5">
        <div className="space-y-0.5">
          <div className="text-xs font-semibold text-[#0F172A]">Progress Backup &amp; Sync</div>
          <div className="text-[11px] text-[#64748B]">
            Export or restore your notes progress, practice history, bookmarks, mistakes, and mock scores.
          </div>
        </div>
        <div className="flex items-center gap-2">
          {backupMsg && (
            <span className="text-[11px] font-mono text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-1 rounded-full">
              {backupMsg}
            </span>
          )}
          <button
            onClick={handleExport}
            className="px-3.5 py-1.5 rounded-full bg-white border border-[#E4E2DC] hover:border-[#1D4ED8] hover:text-[#1D4ED8] text-xs font-medium text-[#334155] flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-1.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" /> Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImportFile}
          />
        </div>
      </div>

      {/* Latest / Selected Mock Test Result Screen */}
      {selectedResult ? (
        <section className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E2DC] pb-4">
            <div>
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Mock Test Result
              </div>
              <h2 className="font-serif-editorial text-3xl text-[#0F172A] mt-1">
                {selectedResult.paperLabel}
              </h2>
            </div>

            {mockResults.length > 1 && (
              <select
                value={selectedResult.id}
                onChange={(e) => {
                  const found = mockResults.find((r) => r.id === e.target.value);
                  if (found) setSelectedResult(found);
                }}
                className="bg-white border border-[#E4E2DC] rounded-lg px-3 py-1.5 text-xs text-[#0F172A]"
              >
                {mockResults.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.paperLabel} ({new Date(r.date).toLocaleDateString()})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E4E2DC] rounded-xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#64748B]">Score</div>
              <div className="text-2xl font-bold font-mono text-[#1D4ED8] mt-1">
                {selectedResult.totalMarks} / {selectedResult.maxMarks}
              </div>
            </div>
            <div className="bg-white border border-[#E4E2DC] rounded-xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#64748B]">Accuracy</div>
              <div className="text-2xl font-bold font-mono text-[#047857] mt-1">
                {selectedResult.accuracy}%
              </div>
            </div>
            <div className="bg-white border border-[#E4E2DC] rounded-xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#64748B]">Attempted / Right / Wrong</div>
              <div className="text-lg font-bold font-mono text-[#0F172A] mt-1">
                {selectedResult.attempted} /{' '}
                <span className="text-[#047857]">{selectedResult.correct}</span> /{' '}
                <span className="text-[#B91C1C]">{selectedResult.incorrect}</span>
              </div>
            </div>
            <div className="bg-white border border-[#E4E2DC] rounded-xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#64748B] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Time Spent
              </div>
              <div className="text-2xl font-bold font-mono text-[#B45309] mt-1">
                {Math.floor(selectedResult.durationSeconds / 60)}m
              </div>
            </div>
          </div>

          {/* Section Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(selectedResult.sectionBreakdown).map(([sec, data]) => (
              <div key={sec} className="bg-white border border-[#E4E2DC] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-[#0F172A]">{sec}</span>
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                    {data.marksAwarded.toFixed(2)} / {data.maxMarks} marks
                  </span>
                </div>
                <div className="text-xs text-[#64748B] font-mono">
                  Attempted: {data.attempted} • Correct: {data.correct} • Incorrect: {data.incorrect}
                </div>
              </div>
            ))}
          </div>

          {/* Score Trend (when 2+ mocks submitted) */}
          {trendResults.length >= 2 && (
            <div className="bg-white border border-[#E4E2DC] rounded-xl p-4 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                Mock Score Trend (Last {trendResults.length})
              </div>
              <div className="flex items-end gap-2 h-24 pt-2">
                {trendResults.map((r) => {
                  const pct = r.maxMarks > 0 ? Math.max(4, Math.round((Math.max(0, r.totalMarks) / r.maxMarks) * 100)) : 4;
                  const isSel = r.id === selectedResult.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setSelectedResult(r)}
                      className="flex-1 flex flex-col items-center gap-1 group cursor-pointer"
                      title={`${r.paperLabel}: ${r.totalMarks}/${r.maxMarks}`}
                    >
                      <span className="text-[10px] font-mono text-[#64748B] group-hover:text-[#1D4ED8]">
                        {r.totalMarks}
                      </span>
                      <div
                        className={`w-full rounded-t-md transition-colors ${
                          isSel ? 'bg-[#1D4ED8]' : 'bg-[#C7D2FE] group-hover:bg-[#60A5FA]'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question-by-Question Review Table */}
          <div className="bg-white border border-[#E4E2DC] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#E4E2DC] bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#0F172A]">
                Question-by-Question Review ({filteredAttempts.length})
              </span>
              <div className="flex items-center gap-1.5 text-[11px] font-mono">
                {(['all', 'correct', 'incorrect', 'unattempted'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setReviewFilter(f)}
                    className={`px-2.5 py-1 rounded-full border capitalize cursor-pointer ${
                      reviewFilter === f
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                        : 'bg-white border-[#E4E2DC] text-[#475569] hover:border-[#1D4ED8]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="max-h-80 overflow-auto">
              <table className="w-full min-w-[520px] text-xs text-left">
                <thead className="sticky top-0 bg-white border-b border-[#E4E2DC] text-[10px] font-mono uppercase text-[#64748B]">
                  <tr>
                    <th className="px-3 py-2">Q#</th>
                    <th className="px-3 py-2">Section</th>
                    <th className="px-3 py-2">Type</th>
                    <th className="px-3 py-2">Yours</th>
                    <th className="px-3 py-2">Key</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2 text-right">Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4F2ED] font-mono">
                  {filteredAttempts.map((a) => (
                    <tr key={a.questionId} className="hover:bg-[#FAF9F6]">
                      <td className="px-3 py-2 font-semibold text-[#0F172A]">{a.qnum}</td>
                      <td className="px-3 py-2 font-sans text-[#475569]">
                        {a.section === 'General Aptitude' ? 'GA' : 'CS'}
                      </td>
                      <td className="px-3 py-2 text-[#64748B]">{a.type}</td>
                      <td className="px-3 py-2 text-[#0F172A]">{a.userAnswer || '—'}</td>
                      <td className="px-3 py-2 text-[#1D4ED8]">{a.correctAnswer || 'N/A'}</td>
                      <td className="px-3 py-2">
                        {a.isCorrect === true && (
                          <span className="inline-flex items-center gap-1 text-[#047857]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </span>
                        )}
                        {a.isCorrect === false && (
                          <span className="inline-flex items-center gap-1 text-[#B91C1C]">
                            <XCircle className="w-3.5 h-3.5" /> Wrong
                          </span>
                        )}
                        {a.isCorrect === null && (
                          <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                            <MinusCircle className="w-3.5 h-3.5" /> {a.userAnswer ? 'No key' : 'Skipped'}
                          </span>
                        )}
                      </td>
                      <td
                        className={`px-3 py-2 text-right font-semibold ${
                          a.marksAwarded > 0
                            ? 'text-[#047857]'
                            : a.marksAwarded < 0
                            ? 'text-[#B91C1C]'
                            : 'text-[#64748B]'
                        }`}
                      >
                        {a.marksAwarded > 0 ? `+${a.marksAwarded}` : a.marksAwarded}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-8 text-center text-[#64748B] text-sm">
          No mock tests submitted yet. Take a PYQ Mock Test to see your Result Screen, Review Table &amp; Score Trend!
        </section>
      )}

      {/* Weak-Area Diagnostics & Subject Accuracy */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#B91C1C]" />
            <h3 className="font-serif-editorial text-2xl text-[#0F172A]">Where You're Weak (&lt;60%)</h3>
          </div>

          {weakSubjects.length === 0 ? (
            <p className="text-sm text-[#64748B]">
              {subjectStats.length === 0
                ? 'Solve questions in the Practice Area to populate your weak-area diagnostics.'
                : 'Great job! No subjects below 60% accuracy right now.'}
            </p>
          ) : (
            <div className="space-y-3">
              {weakSubjects.map((s) => (
                <div
                  key={s.subject}
                  className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-medium text-sm text-[#0F172A]">{s.subject}</div>
                    <div className="text-xs text-[#B91C1C] font-mono">
                      {s.accuracy}% accuracy ({s.correct}/{s.total})
                    </div>
                  </div>
                  <button
                    onClick={() => onDrillSubject(s.subject)}
                    className="px-3 py-1.5 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-medium flex items-center gap-1 cursor-pointer"
                  >
                    Drill Topic <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* All Subject Accuracy */}
        <div className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#1D4ED8]" />
            <h3 className="font-serif-editorial text-2xl text-[#0F172A]">Subject-wise Accuracy</h3>
          </div>
          {subjectStats.length === 0 ? (
            <p className="text-sm text-[#64748B]">No practice attempts recorded yet.</p>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {subjectStats.map((s) => (
                <div key={s.subject} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#0F172A] font-medium">{s.subject}</span>
                    <span className="font-mono text-[#64748B]">
                      {s.accuracy}% ({s.correct}/{s.total})
                    </span>
                  </div>
                  <div className="h-2 bg-[#E4E2DC] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        s.accuracy >= 75
                          ? 'bg-[#047857]'
                          : s.accuracy >= 60
                          ? 'bg-[#B45309]'
                          : 'bg-[#B91C1C]'
                      }`}
                      style={{ width: `${s.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mistake Log */}
      <section className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#B45309]" />
          <h3 className="font-serif-editorial text-2xl text-[#0F172A]">Mistake Log ({mistakes.length})</h3>
        </div>

        {mistakes.length === 0 ? (
          <p className="text-sm text-[#64748B]">Wrong answers from Practice Area are automatically logged here.</p>
        ) : (
          <div className="space-y-3">
            {mistakes.map((m) => (
              <div
                key={m.id}
                className="bg-white border border-[#E4E2DC] rounded-xl p-4 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-[#1D4ED8]">
                    {m.subject} • {m.subtopic}
                  </div>
                  <p className="text-sm text-[#0F172A] line-clamp-2">{m.stem}</p>
                  <div className="text-xs text-[#64748B]">
                    Your Answer: <span className="text-[#B91C1C] font-mono font-semibold">{m.userAnswer}</span> •
                    Correct: <span className="text-[#047857] font-mono font-semibold">{m.correctAnswer}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {m.qrUrl && (
                    <a
                      href={m.qrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE] hover:bg-[#1D4ED8] hover:text-white text-[11px] font-medium flex items-center gap-1 transition-colors"
                      title="Open official solution"
                    >
                      Solution <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    onClick={() => setMistakes(removeMistakeEntry(m.id))}
                    className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C] cursor-pointer"
                    title="Remove from mistake log"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
