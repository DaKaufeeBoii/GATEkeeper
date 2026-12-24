import { Download, FileText } from 'lucide-react';

interface PdfItem {
  year: number;
  label: string;
  filename: string;
  url: string;
}

const PDF_PAPERS: PdfItem[] = [
  { year: 2025, label: 'GATE CS 2025 — Set 1', filename: 'CS12025.pdf', url: '/papers/CS12025.pdf' },
  { year: 2025, label: 'GATE CS 2025 — Set 2', filename: 'CS22025.pdf', url: '/papers/CS22025.pdf' },
  { year: 2024, label: 'GATE CS 2024 — Set 1', filename: 'CS12024.pdf', url: '/papers/CS12024.pdf' },
  { year: 2024, label: 'GATE CS 2024 — Set 2', filename: 'CS22024.pdf', url: '/papers/CS22024.pdf' },
  { year: 2023, label: 'GATE CS 2023', filename: 'CS2023.pdf', url: '/papers/CS2023.pdf' },
  { year: 2022, label: 'GATE CS 2022', filename: 'CS2022.pdf', url: '/papers/CS2022.pdf' },
  { year: 2021, label: 'GATE CS 2021 — Set 1', filename: 'CS12021.pdf', url: '/papers/CS12021.pdf' },
  { year: 2021, label: 'GATE CS 2021 — Set 2', filename: 'CS22021.pdf', url: '/papers/CS22021.pdf' },
  { year: 2020, label: 'GATE CS 2020', filename: 'CS2020.pdf', url: '/papers/CS2020.pdf' },
  { year: 2019, label: 'GATE CS 2019', filename: 'CS2019.pdf', url: '/papers/CS2019.pdf' },
  { year: 2018, label: 'GATE CS 2018', filename: 'CS2018.pdf', url: '/papers/CS2018.pdf' },
  { year: 2017, label: 'GATE CS 2017 — Set 1', filename: 'CS12017.pdf', url: '/papers/CS12017.pdf' },
  { year: 2017, label: 'GATE CS 2017 — Set 2', filename: 'CS22017.pdf', url: '/papers/CS22017.pdf' },
  { year: 2016, label: 'GATE CS 2016', filename: 'CS2016.pdf', url: '/papers/CS2016.pdf' },
  { year: 2015, label: 'GATE CS 2015', filename: 'CS2015.pdf', url: '/papers/CS2015.pdf' },
  { year: 2014, label: 'GATE CS 2014', filename: 'CS2014.pdf', url: '/papers/CS2014.pdf' },
];

export function DownloadsArea() {
  const byYear = PDF_PAPERS.reduce<Record<number, PdfItem[]>>((acc, item) => {
    (acc[item.year] ||= []).push(item);
    return acc;
  }, {});
  const years = Object.keys(byYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
      <div>
        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D4ED8]">
          Official Archive
        </div>
        <h2 className="font-serif-editorial text-3xl text-[#0F172A] mt-1">
          Question Paper PDF Downloads
        </h2>
        <p className="text-sm text-[#475569] mt-1">
          Download official GATE CS question papers (2014–2025) for offline study. PDFs are kept separate from the mock test simulator.
        </p>
      </div>

      <div className="space-y-4">
        {years.map((year) => (
          <div
            key={year}
            className="bg-[#FAF9F6] border border-[#E4E2DC] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#EEF2FF] text-[#1D4ED8] border border-[#C7D2FE]">
                {year}
              </span>
              <span className="text-sm font-medium text-[#0F172A]">
                {byYear[year].length} {byYear[year].length === 1 ? 'PDF available' : 'PDFs available'}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {byYear[year].map((item) => (
                <a
                  key={item.filename}
                  href={item.url}
                  download={item.filename}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E4E2DC] hover:border-[#1D4ED8] hover:text-[#1D4ED8] text-xs font-medium text-[#334155] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  <Download className="w-3.5 h-3.5 text-[#1D4ED8]" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
