import { useState } from 'react';
import { BookA, Columns2, ExternalLink, Scale, Volume2 } from 'lucide-react';
import { DUAL_PANE_BOOKS } from '../data/dualPaneTexts';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

interface DualPaneReaderLabProps {
  onLookupWord?: (word: string) => void;
}

export function DualPaneReaderLab({ onLookupWord }: DualPaneReaderLabProps) {
  const [bookIdx, setBookIdx] = useState(0);
  const [secIdx, setSecIdx] = useState(0);
  const [mobilePane, setMobilePane] = useState<'matan' | 'syarah'>('matan');
  const canSpeak = useHasArabicAudio();

  const book = DUAL_PANE_BOOKS[bookIdx] ?? DUAL_PANE_BOOKS[0];
  const section = book.sections[secIdx] ?? book.sections[0];

  const handleBookChange = (idx: number) => {
    setBookIdx(idx);
    setSecIdx(0);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Columns2 className="h-3 w-3" />
              Dual-Pane Reader ala Turath.io
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white">
              {book.matanTitle} ↔ {book.syarahTitle}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{book.author}</p>
          </div>
          <a
            href={book.shamelaUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] font-bold text-indigo-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
          >
            Buka Syamilah <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="mt-3 flex gap-1.5 overflow-x-auto no-scrollbar">
          {DUAL_PANE_BOOKS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleBookChange(i)}
              className={`cursor-pointer shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap ${
                i === bookIdx
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {b.matanTitle}
            </button>
          ))}
        </div>

        {/* Mobile pane switcher */}
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1 lg:hidden dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMobilePane('matan')}
            className={`cursor-pointer rounded-lg py-1.5 text-xs font-bold ${
              mobilePane === 'matan'
                ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Teks Matan
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('syarah')}
            className={`cursor-pointer rounded-lg py-1.5 text-xs font-bold ${
              mobilePane === 'syarah'
                ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Syarah & I’rab
          </button>
        </div>
      </div>

      {/* Synchronized Dual Pane Grid */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left/Right Matan List */}
        <div className={`space-y-2.5 lg:col-span-5 ${mobilePane === 'syarah' ? 'hidden lg:block' : ''}`}>
          {book.sections.map((sec, idx) => {
            const active = idx === secIdx;
            return (
              <div
                key={sec.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setSecIdx(idx);
                  setMobilePane('syarah');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setSecIdx(idx);
                }}
                className={`cursor-pointer rounded-2xl border-2 p-4 transition-all ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/40 shadow-sm dark:border-indigo-500 dark:bg-indigo-950/30'
                    : 'border-stone-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    {sec.label}
                  </span>
                  {canSpeak && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakArabic(sec.matanAr);
                      }}
                      aria-label={`Dengar ${sec.label}`}
                      className="cursor-pointer rounded-lg bg-white/80 p-1 text-slate-600 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <p
                  dir="rtl"
                  className="font-arabic arabic-scalable mt-2.5 text-right text-xl font-bold leading-[2.1] text-slate-900 dark:text-white"
                >
                  {sec.matanAr}
                </p>
                {onLookupWord && (
                  <div dir="rtl" className="mt-2.5 flex flex-wrap gap-1 border-t border-stone-200/70 pt-2 dark:border-slate-700">
                    {sec.matanAr
                      .split(/\s+/)
                      .filter((w) => !/[۞:،.]/.test(w) || w.length > 2)
                      .slice(0, 6)
                      .map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onLookupWord(w);
                          }}
                          className="cursor-pointer inline-flex items-center gap-0.5 rounded-md bg-amber-50 px-1.5 py-0.5 font-arabic text-[11px] font-bold text-amber-900 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300"
                        >
                          <BookA className="h-2.5 w-2.5" />
                          {w.replace(/[.,:؛]/g, '')}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Syarah & I'rab Pane */}
        <div className={`space-y-3 lg:col-span-7 ${mobilePane === 'matan' ? 'hidden lg:block' : ''}`}>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Syarah Sinkron • {section.label}
            </span>
            <h3 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
              {section.syarahTitleId}
            </h3>
            <p className="mt-2 rounded-xl border border-stone-100 bg-[#FAF9F6] p-3 text-xs italic leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              “{section.translationId}”
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
              {section.syarahBodyId}
            </p>

            {/* Quick I'rab Table */}
            <div className="mt-4">
              <div className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Ringkasan I’rab Lafaz Kunci
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {section.irabBreakdown.map((item) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => onLookupWord?.(item.word)}
                    className="cursor-pointer flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-left transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                      {item.role}
                    </span>
                    <span dir="rtl" className="font-arabic shrink-0 text-lg font-bold text-indigo-800 dark:text-indigo-300">
                      {item.word}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {section.khilafNoteId && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <span>
                  <strong>Catatan Khilaf:</strong> {section.khilafNoteId}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
