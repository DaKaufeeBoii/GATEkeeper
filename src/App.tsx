import { useEffect, useState } from 'react';
import { BookOpen, Layers, FileCheck2, BarChart3, Download } from 'lucide-react';
import type { AppView, MockTestResult } from './types';
import { LandingPage } from './components/LandingPage';
import { NotesVault } from './components/NotesVault';
import { PracticeArea } from './components/PracticeArea';
import { MockTestArea } from './components/MockTestArea';
import { DownloadsArea } from './components/DownloadsArea';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';

const VALID_VIEWS: AppView[] = ['landing', 'notes', 'practice', 'mock', 'downloads', 'analytics'];

function getViewFromUrl(): AppView {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '') as AppView;
  if (VALID_VIEWS.includes(path)) return path;
  const hash = window.location.hash.replace(/^#\/?/, '') as AppView;
  if (VALID_VIEWS.includes(hash)) return hash;
  return 'landing';
}

export function App() {
  const [view, setView] = useState<AppView>(() => getViewFromUrl());
  const [practiceSubject, setPracticeSubject] = useState<string | undefined>(undefined);
  const [latestResult, setLatestResult] = useState<MockTestResult | null>(null);

  const navigate = (next: AppView) => {
    setView(next);
    const url = next === 'landing' ? '/' : `/${next}`;
    window.history.pushState({}, '', url);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const onPopState = () => setView(getViewFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handlePracticeSubject = (subj: string) => {
    setPracticeSubject(subj);
    navigate('practice');
  };

  const handleTestComplete = (result: MockTestResult) => {
    setLatestResult(result);
    navigate('analytics');
  };

  if (view === 'landing') {
    return <LandingPage onNavigate={navigate} />;
  }

  const navItems: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'notes', label: 'Study Guide', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'practice', label: 'Practice Area', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'mock', label: 'Mock Tests', icon: <FileCheck2 className="w-3.5 h-3.5" /> },
    { id: 'downloads', label: 'Downloads', icon: <Download className="w-3.5 h-3.5" /> },
    { id: 'analytics', label: 'Results', icon: <BarChart3 className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="h-dvh flex flex-col max-w-[1380px] mx-auto px-2 py-2 sm:px-4 sm:py-3.5 gap-2 sm:gap-3">
      {/* Deskline-style Full-Width Pill Topbar */}
      <header className="rounded-2xl sm:rounded-full border border-[#E4E2DC] bg-white/95 backdrop-blur-md px-3 py-2 sm:px-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 shadow-[0_4px_20px_rgba(15,23,42,0.04)] shrink-0">
        <button
          onClick={() => navigate('landing')}
          className="flex items-center gap-2.5 cursor-pointer shrink-0"
          title="Back to overview"
        >
          <img
            src="/logo.png"
            alt="GATEkeeper logo"
            className="w-8 h-8 rounded-full object-cover border border-[#E4E2DC]"
          />
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-sm tracking-tight text-[#0F172A]">GATEkeeper</span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              2014–2026 • 23 Papers
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-1 bg-[#F4F2ED] p-1 rounded-full border border-[#E4E2DC] overflow-x-auto max-w-full">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                view === item.id
                  ? 'bg-[#1D4ED8] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
              title={item.label}
            >
              {item.icon}
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Main Workspace Panel */}
      <main className="flex-1 rounded-2xl border border-[#E4E2DC] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] overflow-hidden flex flex-col">
        {view === 'notes' && <NotesVault onPracticeSubject={handlePracticeSubject} />}
        {view === 'practice' && (
          <div className="flex-1 overflow-y-auto">
            <PracticeArea initialSubject={practiceSubject} />
          </div>
        )}
        {view === 'mock' && (
          <div className="flex-1 overflow-y-auto flex flex-col">
            <MockTestArea onTestComplete={handleTestComplete} />
          </div>
        )}
        {view === 'downloads' && (
          <div className="flex-1 overflow-y-auto">
            <DownloadsArea />
          </div>
        )}
        {view === 'analytics' && (
          <div className="flex-1 overflow-y-auto">
            <AnalyticsDashboard
              latestResult={latestResult}
              onDrillSubject={handlePracticeSubject}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
