import { ArrowRight, BookOpen, Layers, FileCheck2, BarChart3, Download } from 'lucide-react';
import type { AppView } from '../types';

interface LandingPageProps {
  onNavigate: (view: AppView) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Editorial Topbar */}
      <header className="sticky top-0 z-30 h-[58px] border-b border-[#E4E2DC] bg-[#FAF9F6]/88 backdrop-blur-md">
        <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="GATEkeeper logo"
              className="w-7 h-7 rounded-lg object-cover border border-[#E4E2DC]"
            />
            <span className="font-bold text-sm tracking-tight text-[#0F172A]">GATEkeeper</span>
            <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE]">
              CS PREP
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#475569]">
            <a href="#features" className="hover:text-[#0F172A]">Features</a>
            <a href="#creator" className="hover:text-[#0F172A]">Creator</a>
            <button onClick={() => onNavigate('downloads')} className="hover:text-[#0F172A] cursor-pointer">
              PDF Downloads
            </button>
            <button onClick={() => onNavigate('notes')} className="hover:text-[#0F172A] cursor-pointer">
              Study Guide
            </button>
            <a
              href="https://github.com/DaKaufeeBoii/GATEkeeper"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A]"
            >
              GitHub ↗
            </a>
          </nav>

          <button
            onClick={() => onNavigate('mock')}
            className="px-4 py-1.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
          >
            Launch Workspace <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-6 sm:px-6 sm:py-10 space-y-12 sm:space-y-16">
        {/* Asymmetric Split Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] rounded-2xl border border-[#C9C6BC] overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.06)]">
          {/* Left Warm Paper Panel */}
          <div className="bg-[#F4F2ED] p-6 sm:p-8 md:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="inline-flex items-center divide-x divide-[#C9C6BC] border border-[#C9C6BC] rounded-full bg-white text-[10px] font-mono uppercase tracking-wider">
                <span className="px-3 py-1 text-[#0F172A] font-semibold">GATEKEEPER // 01</span>
                <span className="px-3 py-1 text-[#64748B]">CS &amp; IT • 2014–2026</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.02] text-[#0F172A]">
                Prepare for GATE CS with{' '}
                <span className="font-serif-editorial italic font-normal text-[#1D4ED8]">
                  zero friction.
                </span>
              </h1>

              <p className="text-sm md:text-base text-[#475569] max-w-lg leading-relaxed">
                Structured study notes, 4,303 image-preserved practice questions from Volume 1 &amp; 2 with scannable QR solutions, and 23 full-length PYQ mock tests (2014–2026) with weak-area diagnostics.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('mock')}
                  className="inline-flex items-center divide-x divide-white/20 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-mono uppercase tracking-wider overflow-hidden cursor-pointer"
                >
                  <span className="px-4 py-3 font-semibold">Enter Workspace</span>
                  <span className="px-4 py-3 flex items-center gap-1.5 text-[#93C5FD]">
                    Mock Tests <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  onClick={() => onNavigate('practice')}
                  className="px-4 py-3 rounded-full bg-white border border-[#C9C6BC] hover:border-[#1D4ED8] text-[#0F172A] text-xs font-medium cursor-pointer"
                >
                  Browse Practice Bank
                </button>
              </div>

              <a
                href="#creator"
                className="inline-flex items-center gap-2.5 text-xs text-[#475569] hover:text-[#0F172A]"
              >
                <img
                  src="/creator.jpg"
                  alt="Sai Tarun Reddy Velagala"
                  className="w-7 h-7 rounded-full object-cover border border-[#C9C6BC]"
                />
                <span>
                  Engineered by <strong className="text-[#0F172A] underline underline-offset-2">Sai Tarun Reddy Velagala</strong> • GATE CS &amp; AI Builder
                </span>
              </a>
            </div>
          </div>

          {/* Right Dark Obsidian Telemetry Panel */}
          <div
            className="bg-[#141820] text-[#E2E8F0] p-8 flex flex-col justify-between gap-6"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  CORPUS STATUS: ONLINE
                </span>
                <span>2014 → 2026</span>
              </div>

              <div className="bg-[#1E2430] border border-white/10 rounded-xl p-4 font-mono text-xs text-[#CBD5E1]">
                <span className="text-[#34D399]">$</span> gatekeeper status --summary
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                {[
                  { label: '01 / NOTES VAULT', value: '12 subjects • 64 chapters', badge: 'READY' },
                  { label: '02 / PRACTICE BANK', value: '4,298 Qs (Vol 1 & Vol 2)', badge: 'KEYED' },
                  { label: '03 / MOCK PAPERS', value: '23 sessions (2014–2026)', badge: 'CLEAN MD' },
                  { label: '04 / PDF ARCHIVE', value: '16 downloadable PDFs', badge: 'SEPARATE' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between bg-white/[0.03] border border-white/[0.07] rounded-lg px-3.5 py-2.5"
                  >
                    <div>
                      <div className="text-[10px] text-[#94A3B8]">{row.label}</div>
                      <div className="text-[#F8FAFC] mt-0.5">{row.value}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#047857]/20 text-[#34D399] border border-[#10B981]/30">
                      {row.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Study Guide', view: 'notes' as AppView },
                { label: 'Practice Qs', view: 'practice' as AppView },
                { label: 'Results', view: 'analytics' as AppView },
              ].map((pill) => (
                <button
                  key={pill.label}
                  onClick={() => onNavigate(pill.view)}
                  className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#1D4ED8] border border-white/10 text-[11px] font-mono text-[#E2E8F0] transition-colors cursor-pointer"
                >
                  {pill.label} →
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Column Joined Metrics Ledger */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#C9C6BC] rounded-2xl bg-white overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#E4E2DC]">
          {[
            { k: 'Study Guide', v: '12 Subjects', sub: 'Markdown + KaTeX' },
            { k: 'Practice Bank', v: '4,298 Qs', sub: 'MCQ • MSQ • NAT' },
            { k: 'PYQ Mock Tests', v: '23 Sessions', sub: 'Every year 2014–2026' },
            { k: 'Diagnostics', v: 'Weak Areas', sub: 'Auto mistake log' },
          ].map((m) => (
            <div key={m.k} className="p-6">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">{m.k}</div>
              <div className="font-serif-editorial text-3xl text-[#0F172A] mt-1">{m.v}</div>
              <div className="text-xs text-[#64748B] mt-1">{m.sub}</div>
            </div>
          ))}
        </section>

        {/* 2x2 Architecture Spec Grid */}
        <section id="features" className="space-y-6">
          <div className="border-b border-dashed border-[#C9C6BC] pb-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8]">
              Platform Modules
            </div>
            <h2 className="font-serif-editorial text-4xl text-[#0F172A] mt-1">
              Everything built for focused exam prep.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                num: '01',
                title: 'Study Guide',
                desc: 'Clean Markdown + KaTeX notes with tables, formulas, completion tracking, and one-click topic practice links.',
                icon: <BookOpen className="w-4 h-4 text-[#1D4ED8]" />,
                view: 'notes' as AppView,
              },
              {
                num: '02',
                title: 'Practice Area',
                desc: 'Exact cropped questions from Volume 1 & 2 with zero missing math. QR codes stay hidden until you reveal the answer.',
                icon: <Layers className="w-4 h-4 text-[#1D4ED8]" />,
                view: 'practice' as AppView,
              },
              {
                num: '03',
                title: 'PYQ Mock Tests (2014–2026)',
                desc: 'Pick any year and session with 180-minute timer, negative marking, and no in-exam PDF peeking.',
                icon: <FileCheck2 className="w-4 h-4 text-[#1D4ED8]" />,
                view: 'mock' as AppView,
              },
              {
                num: '04',
                title: 'PDF Downloads & Analytics',
                desc: 'Download official PDFs from a dedicated archive and review weak topics (<60% accuracy) with mistake tracking.',
                icon: <BarChart3 className="w-4 h-4 text-[#1D4ED8]" />,
                view: 'analytics' as AppView,
              },
            ].map((card) => (
              <button
                key={card.num}
                onClick={() => onNavigate(card.view)}
                className="text-left bg-white border border-[#E4E2DC] hover:border-[#1D4ED8] rounded-2xl p-6 space-y-3 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {card.num} / MODULE
                  </span>
                  {card.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#0F172A]">{card.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{card.desc}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Creator Spotlight */}
        <section
          id="creator"
          className="bg-white border border-[#C9C6BC] rounded-2xl p-8 md:p-10 space-y-6 mb-20"
        >
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#64748B] border-b border-[#E4E2DC] pb-4">
            <span>CREATOR // SPOTLIGHT</span>
            <span>BUILT FOR SERIOUS GATE PREP</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 items-center">
            <img
              src="/creator.jpg"
              alt="Sai Tarun Reddy Velagala"
              className="w-full max-w-[260px] mx-auto aspect-square object-cover rounded-2xl border border-[#E4E2DC] shadow-sm"
            />
            <div className="space-y-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A]">
                  Sai Tarun Reddy Velagala
                </h2>
                <div className="text-xs font-mono text-[#1D4ED8] mt-1">
                  @DaKaufeeBoii • Full-Stack &amp; AI Engineer
                </div>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed max-w-2xl">
                Built GATEkeeper to cut out messy PDFs, broken math formatting, and scattered study tabs. One crisp workspace for structured notes, 4,298 image-preserved practice questions, and full-length 2014–2026 PYQ mock tests.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://github.com/DaKaufeeBoii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-medium"
                >
                  GitHub Profile ↗
                </a>
                <a
                  href="https://github.com/DaKaufeeBoii/GATEkeeper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#E4E2DC] hover:border-[#1D4ED8] text-[#0F172A] text-xs font-medium"
                >
                  Source Code ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Bottom Dock */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
        <div className="flex items-center gap-1 bg-[#141820]/94 backdrop-blur-md text-[#E2E8F0] px-2 py-1.5 rounded-full border border-white/10 shadow-xl">
          <button
            onClick={() => onNavigate('notes')}
            className="px-3 py-1.5 rounded-full text-xs hover:bg-white/10 cursor-pointer"
          >
            Notes
          </button>
          <button
            onClick={() => onNavigate('practice')}
            className="px-3 py-1.5 rounded-full text-xs hover:bg-white/10 cursor-pointer"
          >
            Practice
          </button>
          <button
            onClick={() => onNavigate('downloads')}
            className="px-3 py-1.5 rounded-full text-xs hover:bg-white/10 flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3 h-3" /> PDFs
          </button>
          <button
            onClick={() => onNavigate('mock')}
            className="px-4 py-1.5 rounded-full text-xs font-medium bg-[#1D4ED8] hover:bg-[#1E40AF] text-white cursor-pointer"
          >
            Open GATEkeeper →
          </button>
        </div>
      </div>
    </div>
  );
}
