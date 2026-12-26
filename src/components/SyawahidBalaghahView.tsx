import { useState } from 'react';
import { ArrowRight, Feather, Image as ImageIcon, Sparkles, Volume2 } from 'lucide-react';
import { SYAWAHID_POETRY } from '../data/syawahidPoetry';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';
import type { PosterPayload } from '../utils/posterGenerator';

interface SyawahidBalaghahViewProps {
  onOpenModule: (moduleId: string) => void;
  onOpenPoster?: (payload: PosterPayload) => void;
}

export function SyawahidBalaghahView({
  onOpenModule,
  onOpenPoster,
}: SyawahidBalaghahViewProps) {
  const [expandedId, setExpandedId] = useState<string>(SYAWAHID_POETRY[0].id);
  const canSpeak = useHasArabicAudio();

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
          <Feather className="h-3 w-3" />
          Galeri Syawahid Syi’riyyah • ‘Arudh & Balaghah
        </span>
        <h1 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          10 Bait Syair Dalil Nahwu Klasik
        </h1>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
          Disertai sorotan <span className="font-bold text-amber-700 dark:text-amber-400">Mawdhi’ asy-Syahid</span>, bahar ‘Arudh, taf‘ilah, analisis I’rab, dan faedah Balaghahnya.
        </p>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {SYAWAHID_POETRY.map((sw) => {
          const fullVerse = `${sw.verseBefore}${sw.syahidHighlight}${sw.verseAfter}`;
          const expanded = expandedId === sw.id;
          return (
            <article
              key={sw.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs transition-all hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    {sw.grammarTopic}
                  </span>
                  <div className="flex items-center gap-1">
                    {canSpeak && (
                      <button
                        type="button"
                        onClick={() => speakArabic(fullVerse, 0.8)}
                        className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-1 text-[10px] font-bold text-slate-700 hover:bg-indigo-50 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Volume2 className="h-3 w-3" /> Dengar
                      </button>
                    )}
                    {onOpenPoster && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenPoster({
                            badge: `Syawahid • ${sw.baharAr}`,
                            title: sw.titleId,
                            arabicHero: fullVerse,
                            subtitle: sw.translationId,
                            blocks: [
                              { label: 'Mawdhi’ asy-Syahid', value: sw.syahidHighlight, arabic: true, accent: '#D97706' },
                              { label: 'Analisis I’rab', value: sw.irabNoteId, accent: '#4F46E5' },
                              { label: 'Faedah Balaghah', value: sw.balaghahNoteId, accent: '#059669' },
                            ],
                            footerCitation: `${sw.poet} • ${sw.sourceKitab}`,
                          })
                        }
                        className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800"
                      >
                        <ImageIcon className="h-3 w-3" /> Poster
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  {sw.titleId}
                </h3>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {sw.poet} • <span className="font-arabic font-bold text-indigo-700 dark:text-indigo-300">{sw.baharAr}</span>
                </p>

                <blockquote
                  dir="rtl"
                  className="font-arabic arabic-scalable mt-3 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-3 text-center text-lg font-bold leading-[2.2] text-slate-900 sm:text-xl dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                >
                  {sw.verseBefore}
                  <mark className="rounded-md bg-amber-200/90 px-1.5 py-0.5 text-amber-950 dark:bg-amber-600/40 dark:text-amber-200">
                    {sw.syahidHighlight}
                  </mark>
                  {sw.verseAfter}
                </blockquote>

                <div dir="rtl" className="mt-2 text-center font-arabic text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  التفعيلة: {sw.tafilahAr}
                </div>

                <p className="mt-2 text-xs italic leading-relaxed text-slate-600 dark:text-slate-300">
                  “{sw.translationId}”
                </p>

                <button
                  type="button"
                  onClick={() => setExpandedId(expanded ? '' : sw.id)}
                  className="cursor-pointer mt-2.5 text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {expanded ? 'Sembunyikan Bedah I’rab & Balaghah' : 'Lihat Bedah I’rab & Balaghah'}
                </button>

                {expanded && (
                  <div className="mt-2.5 space-y-2 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3 text-xs dark:border-indigo-900/50 dark:bg-indigo-950/30">
                    <div>
                      <span className="font-extrabold text-indigo-800 dark:text-indigo-300">I’rab Syahid: </span>
                      <span className="text-slate-700 dark:text-slate-200">{sw.irabNoteId}</span>
                    </div>
                    <div className="flex items-start gap-1.5 border-t border-indigo-100 pt-2 dark:border-indigo-900/50">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span className="text-slate-700 dark:text-slate-200">
                        <strong className="text-emerald-800 dark:text-emerald-400">Balaghah: </strong>
                        {sw.balaghahNoteId}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 dark:border-slate-800">
                <span className="text-[10px] font-medium text-slate-400">{sw.sourceKitab}</span>
                <button
                  type="button"
                  onClick={() => onOpenModule(sw.moduleId)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-indigo-700"
                >
                  Bab Terkait <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
