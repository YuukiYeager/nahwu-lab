import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Library,
  Scale,
  Search,
  Sparkles,
  X,
  ArrowRight,
} from 'lucide-react';
import { ALL_MODULES } from '../data/curriculum';
import { KHILAF_ISSUES } from '../data/khilafIssues';
import { MUGHNI_PARTICLES } from '../data/mughniParticles';
import { SHAMELA_NAHWU_BOOKS } from '../data/shamelaLibrary';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectModule: (moduleId: string) => void;
  onSelectKhilaf: (khilafId: string) => void;
  onSelectParticle: (particleId: string) => void;
  onOpenLibrary: () => void;
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  onSelectModule,
  onSelectKhilaf,
  onSelectParticle,
  onOpenLibrary,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const raw = query.trim();
    const q = raw.toLowerCase();
    if (!q) {
      return {
        modules: ALL_MODULES.slice(0, 5),
        khilaf: KHILAF_ISSUES.slice(0, 4),
        particles: MUGHNI_PARTICLES.slice(0, 4),
        books: SHAMELA_NAHWU_BOOKS.slice(0, 4),
      };
    }

    return {
      modules: ALL_MODULES.filter(
        (m) =>
          m.titleId.toLowerCase().includes(q) ||
          m.titleAr.includes(raw) ||
          m.subtitleId.toLowerCase().includes(q) ||
          m.keyMatanAr.includes(raw) ||
          (m.audahChapterLabel?.toLowerCase().includes(q) ?? false)
      ).slice(0, 8),
      khilaf: KHILAF_ISSUES.filter(
        (k) =>
          k.titleId.toLowerCase().includes(q) ||
          k.titleAr.includes(raw) ||
          k.summaryId.toLowerCase().includes(q) ||
          k.exampleAr.includes(raw)
      ).slice(0, 6),
      particles: MUGHNI_PARTICLES.filter(
        (p) =>
          p.arabic.includes(raw) ||
          p.transliteration.toLowerCase().includes(q) ||
          p.shortSummaryId.toLowerCase().includes(q) ||
          p.types.some(
            (t) =>
              t.nameId.toLowerCase().includes(q) ||
              t.nameAr.includes(raw) ||
              t.exampleAr.includes(raw)
          )
      ).slice(0, 6),
      books: SHAMELA_NAHWU_BOOKS.filter(
        (b) =>
          b.titleId.toLowerCase().includes(q) ||
          b.titleAr.includes(raw) ||
          b.author.toLowerCase().includes(q) ||
          b.topics.some((t) => t.toLowerCase().includes(q))
      ).slice(0, 6),
    };
  }, [query]);

  if (!isOpen) return null;

  const totalHits =
    results.modules.length +
    results.khilaf.length +
    results.particles.length +
    results.books.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-12 backdrop-blur-xs sm:p-6 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian Global Nahwu Lab"
      onClick={onClose}
    >
      <div
        className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3.5 sm:px-5 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari di 36 Bab, 24 Khilaf, 16 Partikel Mughni, & 84 Kitab Syamilah..."
            className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="cursor-pointer rounded-xl p-1.5 text-slate-400 transition-colors hover:bg-stone-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          {totalHits === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Tidak ditemukan hasil untuk «<span className="font-bold">{query}</span>». Coba kata kunci seperti{' '}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                Istitsna, Sibawayh, مَا, Lam Juhud, Tarkhim, atau Tanazu’
              </span>.
            </div>
          ) : (
            <>
              {results.modules.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
                    Bab Kurikulum Audah al-Masalik ({results.modules.length})
                  </div>
                  <div className="space-y-1.5">
                    {results.modules.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          onSelectModule(m.id);
                          onClose();
                        }}
                        className="cursor-pointer flex w-full items-center justify-between gap-3 rounded-2xl border border-stone-200/80 bg-[#FAF9F6] px-3.5 py-2.5 text-left transition-colors hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-700 dark:hover:bg-indigo-950/40"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-indigo-100 px-1.5 py-0.5 text-[10px] font-extrabold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                              Bab {m.level}.{m.order}
                            </span>
                            <span className="truncate text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                              {m.titleId}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {m.subtitleId}
                          </div>
                        </div>
                        <span
                          dir="rtl"
                          className="font-arabic shrink-0 text-base font-bold text-indigo-700 dark:text-indigo-300"
                        >
                          {m.titleAr}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.particles.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                    Kamus Huruf Mughni al-Labib ({results.particles.length})
                  </div>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {results.particles.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onSelectParticle(p.id);
                          onClose();
                        }}
                        className="cursor-pointer flex items-center justify-between gap-2 rounded-2xl border border-stone-200/80 bg-[#FAF9F6] px-3.5 py-2.5 text-left transition-colors hover:border-emerald-400 hover:bg-emerald-50/50 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-emerald-700"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {p.transliteration} ({p.types.length} fungsi)
                          </div>
                          <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {p.shortSummaryId}
                          </div>
                        </div>
                        <span
                          dir="rtl"
                          className="font-arabic shrink-0 text-xl font-bold text-emerald-700 dark:text-emerald-300"
                        >
                          {p.arabic}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.khilaf.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Scale className="h-3.5 w-3.5 text-amber-500" />
                    Arena Khilaf Al-Inshaf ({results.khilaf.length})
                  </div>
                  <div className="space-y-1.5">
                    {results.khilaf.map((k) => (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => {
                          onSelectKhilaf(k.id);
                          onClose();
                        }}
                        className="cursor-pointer flex w-full items-center justify-between gap-3 rounded-2xl border border-stone-200/80 bg-[#FAF9F6] px-3.5 py-2.5 text-left transition-colors hover:border-amber-400 hover:bg-amber-50/50 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-amber-700"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                            {k.masalahNumber} — {k.titleId}
                          </div>
                          <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {k.summaryId}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-amber-600" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.books.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <Library className="h-3.5 w-3.5 text-sky-500" />
                      Pustaka Kitab Syamilah ({results.books.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenLibrary();
                        onClose();
                      }}
                      className="cursor-pointer text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      Lihat semua {SHAMELA_NAHWU_BOOKS.length} kitab
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {results.books.map((b) => (
                      <a
                        key={b.bookId}
                        href={b.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200/80 bg-[#FAF9F6] px-3.5 py-2.5 transition-colors hover:border-sky-400 hover:bg-sky-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-700"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                            {b.titleId}
                          </div>
                          <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {b.author} • Level {b.level}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span
                            dir="rtl"
                            className="font-arabic hidden text-sm font-bold text-slate-700 sm:inline dark:text-slate-300"
                          >
                            {b.titleAr}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-indigo-500" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-stone-200 bg-[#FAF9F6] px-4 py-2.5 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
          <span>Cari cepat dalam Arab maupun Latin</span>
          <span>Tekan ESC untuk menutup</span>
        </div>
      </div>
    </div>
  );
}
