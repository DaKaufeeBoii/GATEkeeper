import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { BookOpen, CheckCircle2, Circle, Search, ArrowRight } from 'lucide-react';
import notesManifest from '../data/notes_manifest.json';
import type { NoteSubject } from '../types';
import { getCompletedChapters, toggleChapterComplete } from '../utils/storage';

interface NotesVaultProps {
  onPracticeSubject: (subjectTitle: string) => void;
}

const subjects = notesManifest as NoteSubject[];

export function NotesVault({ onPracticeSubject }: NotesVaultProps) {
  const [selectedSubject, setSelectedSubject] = useState<NoteSubject>(subjects[0]);
  const [selectedChapter, setSelectedChapter] = useState(subjects[0]?.chapters[0]);
  const [markdown, setMarkdown] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<string>('');
  const [completed, setCompleted] = useState<string[]>(() => getCompletedChapters());

  useEffect(() => {
    if (!selectedChapter) return;
    setLoading(true);
    fetch(selectedChapter.url)
      .then((res) => res.text())
      .then((text) => setMarkdown(text))
      .catch(() => setMarkdown('# Error\nCould not load note content.'))
      .finally(() => setLoading(false));
  }, [selectedChapter]);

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
    <div className="flex flex-1 overflow-hidden">
      {/* Left Sidebar Rail */}
      <aside className="w-72 shrink-0 border-r border-[#E4E2DC] bg-[#FAF9F6] flex flex-col">
        <div className="p-4 border-b border-[#E4E2DC] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B]">
              Syllabus Progress
            </span>
            <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
              {completedCount}/{totalChapters} ({progressPct}%)
            </span>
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
      <main className="flex-1 overflow-y-auto bg-white">
        {selectedChapter ? (
          <div className="max-w-3xl mx-auto px-8 py-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E4E2DC]">
              <div>
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  {selectedSubject?.title}
                </div>
                <h1 className="font-serif-editorial text-3xl text-[#0F172A] mt-1">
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
              <article className="markdown-body">
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
                  {markdown}
                </ReactMarkdown>
              </article>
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
