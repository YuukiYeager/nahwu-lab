import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search, Volume2, ArrowRight } from 'lucide-react';
import { ALFIYYAH_VERSES } from '../data/alfiyyahVerses';
import type { LevelId } from '../types/nahwu';
import { speakArabic } from '../utils/arabic';

interface AlfiyyahIndexViewProps {
  onOpenModule: (moduleId: string) => void;
}

export function AlfiyyahIndexView({ onOpenModule }: AlfiyyahIndexViewProps) {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<LevelId | 'all'>('all');

  const filtered = useMemo(() => {
    const raw = query.trim();
    const q = raw.toLowerCase();
    return ALFIYYAH_VERSES.filter((v) => {
      if (level !== 'all' && v.level !== level) return false;
      if (!q) return true;
      return (
        v.arabicVerse.includes(raw) ||
        v.chapterTitleId.toLowerCase().includes(q) ||
        v.translationId.toLowerCase().includes(q) ||
        v.syarahId.toLowerCase().includes(q) ||
        v.baitNumber.toLowerCase().includes(q)
      );
    });
  }, [query, level]);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          <BookOpen className="h-3 w-3" />
          Pohon Nadhom Alfiyyah Ibn Malik & Matan Kunci
        </span>
        <h1 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          36 Bait Emas Tersambung Langsung ke Bab
        </h1>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
          Setiap bait kunci disertai audio pelafalan, terjemah, syarah ringkas, tautan Syamilah, dan tombol lompat langsung ke bab interaktifnya.
        </p>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari bait (misal: kalam, fa’il, istitsna, amma, tashghir)..."
              aria-label="Cari bait Alfiyyah"
              className="w-full rounded-xl border border-stone-200 bg-[#FAF9F6] py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <div className="flex gap-1">
            {(['all', 1, 2, 3] as const).map((lv) => (
              <button
                key={String(lv)}
                type="button"
                onClick={() => setLevel(lv)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  level === lv
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {lv === 'all' ? 'Semua' : `L${lv}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {filtered.map((v) => (
          <article
            key={v.id}
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs transition-all hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                  L{v.level} • {v.sourceBook} ({v.baitNumber})
                </span>
                <button
                  type="button"
                  onClick={() => speakArabic(v.arabicVerse, 0.8)}
                  aria-label={`Dengar ${v.chapterTitleId}`}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-1 text-[10px] font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <Volume2 className="h-3 w-3" /> Dengar
                </button>
              </div>
              <div className="mt-2 text-xs font-extrabold text-slate-900 dark:text-white">
                {v.chapterTitleId}
              </div>
              <blockquote
                dir="rtl"
                className="font-arabic arabic-scalable mt-2.5 rounded-xl border border-indigo-100 bg-indigo-50/40 px-3.5 py-3 text-center text-lg font-bold leading-[2.1] text-indigo-950 sm:text-xl dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-100"
              >
                {v.arabicVerse}
              </blockquote>
              <p className="mt-2.5 text-xs italic leading-relaxed text-slate-700 dark:text-slate-300">
                “{v.translationId}”
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {v.syarahId}
              </p>
            </div>

            <div className="mt-3.5 flex items-center justify-between border-t border-stone-100 pt-3 dark:border-slate-800">
              <a
                href={v.shamelaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                Syamilah <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => onOpenModule(v.moduleId)}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-indigo-700"
              >
                Buka Bab <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
