import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, GitBranch, Network, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { ALL_MODULES } from '../data/curriculum';

interface NahwuMindmapViewProps {
  onOpenModule: (moduleId: string) => void;
}

interface BranchDef {
  id: string;
  label: string;
  ar: string;
  color: string;
  bg: string;
  match: (order: number, level: number) => boolean;
}

const BRANCH_DEFS: BranchDef[] = [
  { id: 'pondasi', label: 'Pondasi & I’rab', ar: 'المبادئ والإعراب', color: '#059669', bg: 'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200', match: (o, l) => l === 1 && o <= 4 },
  { id: 'marfu', label: 'Marfu’at & Nawasikh', ar: 'المرفوعات والنواسخ', color: '#4F46E5', bg: 'bg-indigo-50 border-indigo-300 text-indigo-900 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-200', match: (o, l) => (l === 1 && o >= 5 && o <= 9) || (l === 2 && o <= 3) },
  { id: 'manshub', label: 'Manshubat & Maf’ul', ar: 'المنصوبات', color: '#E11D48', bg: 'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200', match: (o, l) => l === 2 && o >= 4 && o <= 9 },
  { id: 'majrur', label: 'Majrurat & Tawabi’', ar: 'المجرورات والتوابع', color: '#0284C7', bg: 'bg-sky-50 border-sky-300 text-sky-900 dark:bg-sky-950/50 dark:border-sky-800 dark:text-sky-200', match: (o, l) => (l === 1 && o >= 10) || (l === 2 && o >= 10) },
  { id: 'fiil', label: 'Fi’il, Syarat & Nida’', ar: 'الأفعال والأساليب', color: '#D97706', bg: 'bg-amber-50 border-amber-300 text-amber-900 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-200', match: (o, l) => l === 3 && o <= 6 },
  { id: 'lanjutan', label: 'Lanjutan & Sharaf', ar: 'التصريف والأصول', color: '#7C3AED', bg: 'bg-violet-50 border-violet-300 text-violet-900 dark:bg-violet-950/50 dark:border-violet-800 dark:text-violet-200', match: (o, l) => l === 3 && o >= 7 },
];

export function NahwuMindmapView({ onOpenModule }: NahwuMindmapViewProps) {
  const [viewMode, setViewMode] = useState<'tree' | 'svg'>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'svg' : 'tree'
  );
  const [zoom, setZoom] = useState(1);
  const [query, setQuery] = useState('');
  const [openBranches, setOpenBranches] = useState<string[]>(['pondasi', 'marfu', 'manshub']);

  const branches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANCH_DEFS.map((b) => {
      const items = ALL_MODULES.filter((m) => b.match(m.order, m.level)).filter((m) =>
        q
          ? m.titleId.toLowerCase().includes(q) ||
            m.titleAr.includes(query.trim())
          : true
      );
      return { ...b, items };
    }).filter((b) => b.items.length > 0);
  }, [query]);

  const toggleBranch = (id: string) => {
    setOpenBranches((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Network className="h-3 w-3" />
              Peta Pikiran Interaktif ({ALL_MODULES.length} Bab)
            </span>
            <h1 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
              Mindmap Cabang Ilmu Nahwu Audah al-Masalik
            </h1>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex gap-1 rounded-xl bg-stone-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('svg')}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold ${
                  viewMode === 'svg'
                    ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Peta SVG
              </button>
              <button
                type="button"
                onClick={() => setViewMode('tree')}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold ${
                  viewMode === 'tree'
                    ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Pohon Ringkas
              </button>
            </div>
            {viewMode === 'svg' && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                  aria-label="Perkecil"
                  className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))}
                  aria-label="Perbesar"
                  className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative mt-3.5 max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Sorot bab di mindmap..."
            aria-label="Cari bab di mindmap"
            className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>
      </div>

      {/* SVG Radial / Two-Column Interactive Mindmap */}
      {viewMode === 'svg' ? (
        <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div
            className="mx-auto origin-top-left transition-transform duration-150"
            style={
              zoom === 1
                ? { width: '100%' }
                : { width: 920 * zoom, minHeight: 580 * zoom }
            }
          >
            <svg viewBox="0 0 920 580" className="h-auto w-full">
              {/* Central Root Node */}
              <g>
                <rect x="370" y="245" width="180" height="90" rx="22" fill="#4F46E5" />
                <text x="460" y="284" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="bold" fontFamily="Amiri, serif">
                  عِلْمُ النَّحْوِ
                </text>
                <text x="460" y="314" textAnchor="middle" fill="#E0E7FF" fontSize="12" fontWeight="700">
                  {ALL_MODULES.length} Bab • Klik cabang
                </text>
              </g>

              {branches.map((b, idx) => {
                const isLeft = idx < 3;
                const row = idx % 3;
                const bx = isLeft ? 18 : 620;
                const by = 40 + row * 180;
                const startX = isLeft ? 370 : 550;
                const startY = 290;
                const endX = isLeft ? bx + 280 : bx;
                const endY = by + 72;
                const cx = (startX + endX) / 2;

                return (
                  <g key={b.id}>
                    <path
                      d={`M ${startX} ${startY} C ${cx} ${startY}, ${cx} ${endY}, ${endX} ${endY}`}
                      fill="none"
                      stroke={b.color}
                      strokeWidth="3"
                      opacity="0.65"
                    />
                    <rect
                      x={bx}
                      y={by}
                      width="280"
                      height="150"
                      rx="18"
                      fill="#FAF9F6"
                      stroke={b.color}
                      strokeWidth="2"
                      className="dark:fill-slate-800"
                    />
                    <text x={bx + 14} y={by + 26} fill={b.color} fontSize="12" fontWeight="800">
                      {b.label} ({b.items.length})
                    </text>
                    <text x={bx + 266} y={by + 26} textAnchor="end" fill={b.color} fontSize="13" fontWeight="700" fontFamily="Amiri, serif">
                      {b.ar}
                    </text>
                    <foreignObject x={bx + 10} y={by + 36} width="260" height="106">
                      <div className="flex h-full flex-wrap content-start gap-1 overflow-y-auto p-1">
                        {b.items.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => onOpenModule(m.id)}
                            className="cursor-pointer rounded-md border border-stone-200 bg-white px-1.5 py-0.5 text-[9px] font-bold text-slate-800 transition-colors hover:border-indigo-500 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                          >
                            L{m.level}.{m.order} {m.titleId.length > 22 ? `${m.titleId.slice(0, 22)}…` : m.titleId}
                          </button>
                        ))}
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      ) : (
        /* Collapsible Mobile Accordion Tree */
        <div className="space-y-2.5">
          {branches.map((b) => {
            const isOpen = openBranches.includes(b.id) || Boolean(query.trim());
            return (
              <div key={b.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => toggleBranch(b.id)}
                  className="cursor-pointer flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
                >
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4 shrink-0" style={{ color: b.color }} />
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {b.label} <span className="text-slate-400">({b.items.length})</span>
                      </div>
                      <div dir="rtl" className="font-arabic text-sm font-bold" style={{ color: b.color }}>
                        {b.ar}
                      </div>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  )}
                </button>
                {isOpen && (
                  <div className="grid grid-cols-1 gap-1.5 border-t border-stone-100 bg-[#FAF9F6] p-3 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950/60">
                    {b.items.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onOpenModule(m.id)}
                        className={`cursor-pointer flex w-full min-w-0 items-center justify-between gap-2 overflow-hidden rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors ${b.bg}`}
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {m.level}.{m.order} {m.titleId}
                        </span>
                        <span dir="rtl" className="font-arabic max-w-[42%] shrink-0 truncate text-sm">
                          {m.titleAr}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
