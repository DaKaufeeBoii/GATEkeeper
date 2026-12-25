import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { BookOpen, CheckCircle2, Circle, Search, ArrowRight, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import notesManifest from '../data/notes_manifest.json';
import type { NoteSubject } from '../types';
import { getCompletedChapters, getLastNoteChapter, saveLastNoteChapter, toggleChapterComplete } from '../utils/storage';

interface NotesVaultProps {
  onPracticeSubject: (subjectTitle: string) => void;
}

const subjects = notesManifest as NoteSubject[];
const flatChapters = subjects.flatMap((subject) =>
  subject.chapters.map((chapter) => ({ subject, chapter }))
);

export function NotesVault({ onPracticeSubject }: NotesVaultProps) {
  const initialEntry = (() => {
    const savedId = getLastNoteChapter();
    if (savedId) {
      const found = flatChapters.find((item) => item.chapter.id === savedId);
      if (found) return found;
    }
    return flatChapters[0];
  })();

  const [selectedSubject, setSelectedSubject] = useState<NoteSubject>(initialEntry?.subject ?? subjects[0]);
  const [selectedChapter, setSelectedChapter] = useState(initialEntry?.chapter ?? subjects[0]?.chapters[0]);
  const [markdown, setMarkdown] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<string>('');
  const [completed, setCompleted] = useState<string[]>(() => getCompletedChapters());
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!selectedChapter) return;
    saveLastNoteChapter(selectedChapter.id);
    setLoading(true);
    fetch(selectedChapter.url)
      .then((res) => res.text())
      .then((text) => setMarkdown(text))
      .catch(() => setMarkdown('# Error\nCould not load note content.'))
      .finally(() => setLoading(false));
  }, [selectedChapter]);

  const currentFlatIdx = flatChapters.findIndex((item) => item.chapter.id === selectedChapter?.id);
  const prevEntry = currentFlatIdx > 0 ? flatChapters[currentFlatIdx - 1] : null;
  const nextEntry = currentFlatIdx >= 0 && currentFlatIdx < flatChapters.length - 1 ? flatChapters[currentFlatIdx + 1] : null;

  const totalChapters = subjects.reduce((acc, s) => acc + s.chapters.length, 0);
  const completedCount = completed.length;
  const progressPct = totalChapters ? Math.round((completedCount / totalChapters) * 100) : 0;

  const filteredSubjects = subjects
    .map((s) => ({
      ...s,
      chapters: s.chapters.filter(
        (c) =>
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          s.title.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((s) => s.chapters.length > 0);

  const handleToggleComplete = (id: string) => {
    setCompleted(toggleChapterComplete(id));
  };

  return (
    <div className="flex flex-1 overflow-hidden relative">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar Rail (slide-over drawer on mobile) */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-[82vw] max-w-72 md:w-72 shrink-0 border-r border-[#E4E2DC] bg-[#FAF9F6] flex flex-col transform transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-[#E4E2DC] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
              Syllabus Progress
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                {completedCount}/{totalChapters} ({progressPct}%)
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="md:hidden p-1 rounded text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                aria-label="Close chapters drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="h-1.5 w-full bg-[#E4E2DC] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1D4ED8] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter subjects or chapters..."
              className="w-full bg-white border border-[#E4E2DC] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 space-y-3">
          {filteredSubjects.map((subj) => (
            <div key={subj.id} className="space-y-1">
              <button
                onClick={() => setSelectedSubject(subj)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold uppercase tracking-wider flex items-center justify-between cursor-pointer ${
                  selectedSubject?.id === subj.id
                    ? 'text-[#1D4ED8]'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <span className="truncate">{subj.title}</span>
                <span className="text-[10px]">
                  {subj.chapters.filter((c) => completed.includes(c.id)).length}/{subj.chapters.length}
                </span>
              </button>

              <div className="space-y-0.5">
                {subj.chapters.map((chap) => {
                  const isDone = completed.includes(chap.id);
                  const isActive = selectedChapter?.id === chap.id;
                  return (
                    <div
                      key={chap.id}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#EEF2FF] text-[#1D4ED8] font-medium border border-[#C7D2FE]'
                          : 'text-[#475569] hover:bg-[#F4F2ED] hover:text-[#0F172A]'
                      }`}
                      onClick={() => {
                        setSelectedSubject(subj);
                        setSelectedChapter(chap);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleComplete(chap.id);
                        }}
                        className="shrink-0 text-[#94A3B8] hover:text-[#047857]"
                        title={isDone ? 'Mark incomplete' : 'Mark complete'}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#047857]" />
                        ) : (
                          <Circle className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <span className={`truncate ${isDone ? 'line-through text-[#94A3B8]' : ''}`}>
                        {chap.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-white min-w-0">
        {selectedChapter ? (
          <div className="max-w-3xl mx-auto px-4 py-5 sm:px-8 sm:py-8">
            <div className="md:hidden mb-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF9F6] border border-[#E4E2DC] text-xs font-medium text-[#0F172A] cursor-pointer"
              >
                <Menu className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Chapters ({completedCount}/{totalChapters})</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E4E2DC]">
              <div>
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  {selectedSubject?.title}
                </div>
                <h1 className="font-serif-editorial text-2xl sm:text-3xl text-[#0F172A] mt-1">
                  {selectedChapter.title}
                </h1>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => handleToggleComplete(selectedChapter.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors flex items-center gap-1.5 cursor-pointer ${
                    completed.includes(selectedChapter.id)
                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                      : 'bg-[#FAF9F6] border-[#E4E2DC] text-[#475569] hover:border-[#C9C6BC]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {completed.includes(selectedChapter.id) ? 'Completed' : 'Mark Complete'}
                </button>

                <button
                  onClick={() => onPracticeSubject(selectedSubject.title)}
                  className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  Practice this Topic
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {loading ? (
              <div className="text-[#64748B] py-12 text-center text-sm">Loading notes...</div>
            ) : (
              <>
                <article className="markdown-body">
                  <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
                    {markdown}
                  </ReactMarkdown>
                </article>

                <div className="flex items-center justify-between gap-4 pt-8 mt-10 border-t border-[#E4E2DC]">
                  {prevEntry ? (
                    <button
                      onClick={() => {
                        setSelectedSubject(prevEntry.subject);
                        setSelectedChapter(prevEntry.chapter);
                      }}
                      className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E4E2DC] hover:border-[#1D4ED8] text-xs font-medium text-[#334155] flex items-center gap-1.5 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span className="truncate max-w-[180px]">{prevEntry.chapter.title}</span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextEntry && (
                    <button
                      onClick={() => {
                        setSelectedSubject(nextEntry.subject);
                        setSelectedChapter(nextEntry.chapter);
                      }}
                      className="px-4 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="truncate max-w-[180px]">{nextEntry.chapter.title}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-[#64748B] text-sm">
            Select a chapter from the sidebar to start studying.
          </div>
        )}
      </main>
    </div>
  );
}
