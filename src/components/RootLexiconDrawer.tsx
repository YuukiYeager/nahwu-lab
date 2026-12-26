import { useEffect, useMemo, useState } from 'react';
import { BookA, ExternalLink, Search, Volume2, X, Sparkles } from 'lucide-react';
import { ARABIC_ROOTS_LEXICON, lookupArabicWord } from '../data/arabicRootsLexicon';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

interface RootLexiconDrawerProps {
  isOpen: boolean;
  initialWord: string;
  onClose: () => void;
}

const QUICK_ROOTS = ['الْعِلْمُ', 'كَتَبَ', 'يَكْتُبُونَ', 'مُعْرَبٌ', 'اسْتَغْفَرَ', 'مَسْأَلَةٌ'];

export function RootLexiconDrawer({
  isOpen,
  initialWord,
  onClose,
}: RootLexiconDrawerProps) {
  const [query, setQuery] = useState(initialWord || 'الْعِلْمُ');
  const canSpeak = useHasArabicAudio();

  useEffect(() => {
    if (isOpen && initialWord.trim()) {
      setQuery(initialWord.trim());
    }
  }, [isOpen, initialWord]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const result = useMemo(() => lookupArabicWord(query || 'علم'), [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-slate-950/45 backdrop-blur-xs sm:items-stretch"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Kamus Akar Kata Arab"
    >
      <div
        className="flex max-h-[84vh] w-full flex-col overflow-hidden rounded-t-3xl border border-stone-200 bg-white shadow-2xl sm:h-full sm:max-h-full sm:max-w-md sm:rounded-none sm:rounded-l-3xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              <BookA className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Mu’jam Akar Kata ({ARABIC_ROOTS_LEXICON.length}+)
              </h2>
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Ketuk kata Arab atau ketik akar 3 huruf
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Kamus Akar Kata"
            className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-600 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Input */}
        <div className="border-b border-stone-100 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              dir="rtl"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب كلمة أو جذر..."
              aria-label="Cari kata atau akar kata Arab"
              className="font-arabic w-full rounded-xl border border-stone-300 bg-white py-2 pr-3 pl-9 text-right text-lg font-bold text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          <div className="mt-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_ROOTS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setQuery(w)}
                className="cursor-pointer shrink-0 rounded-lg border border-stone-200 bg-white px-2 py-0.5 font-arabic text-xs font-bold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {/* Root Breakdown Card */}
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  Kata Dicari
                </div>
                <div dir="rtl" className="font-arabic mt-2 text-3xl font-bold leading-[1.6] text-slate-900 dark:text-white">
                  {result.query || '—'}
                </div>
              </div>
              {canSpeak && (
                <button
                  type="button"
                  onClick={() => speakArabic(result.query)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-indigo-700 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Dengar
                </button>
              )}
            </div>

            {result.peeledNote && (
              <p className="mt-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                {result.peeledNote}
              </p>
            )}

            <div className="mt-3">
              <div className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {result.entry ? 'Akar Kata Terverifikasi (جِذْرُ الْكَلِمَةِ)' : 'Perkiraan Akar Kata'}
              </div>
              <div dir="rtl" className="flex items-center gap-2">
                {(result.entry ? result.entry.letters : result.estimatedRoot.split(' - ')).map(
                  (ch, idx) => (
                    <span
                      key={`${ch}-${idx}`}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-amber-300 bg-white font-arabic text-2xl font-bold text-amber-900 shadow-xs dark:border-amber-700 dark:bg-slate-900 dark:text-amber-300"
                    >
                      {ch}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-indigo-100 dark:bg-slate-900/80 dark:text-slate-200 dark:ring-indigo-900/50">
              {result.detectedWazan}
            </div>
          </div>

          {result.entry ? (
            <>
              <div className="rounded-2xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Makna Inti Akar
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {result.entry.meaningId}
                </p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="mb-2 flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Sparkles className="h-3 w-3 text-indigo-500" />
                  Keluarga Kata (المشتقات)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {result.entry.derivatives.map((d) => (
                    <button
                      key={d.ar}
                      type="button"
                      onClick={() => speakArabic(d.ar)}
                      className="cursor-pointer rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-2 text-center transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div dir="rtl" className="font-arabic text-lg font-bold text-slate-900 dark:text-white">
                        {d.ar}
                      </div>
                      <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        {d.gloss}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {result.entry.quranExample && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Contoh Ayat / Matan
                  </div>
                  <div dir="rtl" className="font-arabic mt-1.5 text-xl font-bold text-emerald-950 dark:text-emerald-200">
                    {result.entry.quranExample}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-[#FAF9F6] p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-950/50 dark:text-slate-300">
              Akar kata ini belum ada di kamus offline ringan kita. Gunakan tautan langsung di bawah untuk membuka kamus lengkap <span className="font-bold">Almaany (Arab–Indonesia)</span> atau <span className="font-bold">Arabic Almanac (Hans Wehr, Lane’s Lexicon & Lisan al-‘Arab)</span>.
            </div>
          )}

          {/* External Classic Dictionaries */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={result.almaanyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              Almaany <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={result.almanacUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              Arabic Almanac <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
