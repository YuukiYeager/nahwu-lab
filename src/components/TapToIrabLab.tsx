import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  Eye,
  EyeOff,
  ExternalLink,
  Sparkles,
  Link2,
  BookOpen,
  MousePointerClick,
} from 'lucide-react';
import type { IrabSentence, IrabWord } from '../types/nahwu';
import { IRAB_STYLES, speakArabic, stripTashkeel } from '../utils/arabic';

interface TapToIrabLabProps {
  sentences: IrabSentence[];
  onInteract?: () => void;
}

export function TapToIrabLab({ sentences, onInteract }: TapToIrabLabProps) {
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const currentSentence = sentences[sentenceIdx] ?? sentences[0];
  const [selectedWordId, setSelectedWordId] = useState<string>(
    currentSentence?.words[0]?.id ?? ''
  );
  const [gundulMode, setGundulMode] = useState(false);

  if (!currentSentence) return null;

  const selectedWord: IrabWord =
    currentSentence.words.find((w) => w.id === selectedWordId) ??
    currentSentence.words[0];

  const amilWord = selectedWord?.amilId
    ? currentSentence.words.find((w) => w.id === selectedWord.amilId)
    : undefined;

  const handleSelectSentence = (idx: number) => {
    setSentenceIdx(idx);
    const nextFirst = sentences[idx]?.words[0]?.id ?? '';
    setSelectedWordId(nextFirst);
  };

  const handleSelectWord = (word: IrabWord) => {
    setSelectedWordId(word.id);
    onInteract?.();
  };

  const wordTypeLabels = {
    isim: { ar: 'اسم', id: 'Isim (Kata Benda)' },
    fiil: { ar: 'فعل', id: 'Fi’il (Kata Kerja)' },
    harf: { ar: 'حرف', id: 'Harf (Partikel)' },
  };

  return (
    <div className="space-y-5">
      {/* Sentence switcher if multiple examples */}
      {sentences.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {sentences.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSentence(idx)}
              className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all duration-200 ${
                idx === sentenceIdx
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-700'
              }`}
            >
              Contoh {idx + 1}: {s.titleId}
            </button>
          ))}
        </div>
      )}

      {/* Interactive Sentence Stage */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                <BookOpen className="h-3.5 w-3.5" />
                {currentSentence.sourceLabel}
              </span>
              {currentSentence.sourceUrl && (
                <a
                  href={currentSentence.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Buka di Syamilah
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
            <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
              {currentSentence.titleId}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pola: {currentSentence.structureType}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setGundulMode((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors duration-200 ${
                gundulMode
                  ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
              title="Sembunyikan harakat seperti kitab kuning / gundul"
            >
              {gundulMode ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              {gundulMode ? 'Mode Gundul Aktif' : 'Uji Kitab Gundul'}
            </button>

            <button
              type="button"
              onClick={() => speakArabic(currentSentence.fullArabic)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition-colors duration-200 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
              title="Dengarkan pelafalan kalimat Arab"
            >
              <Volume2 className="h-3.5 w-3.5" />
              Dengar Kalimat
            </button>
          </div>
        </div>

        {/* Instruction hint */}
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <MousePointerClick className="h-4 w-4 shrink-0 text-indigo-500" />
          Klik kata Arab mana saja di bawah untuk membedah kedudukan, tanda I’rab, dan ‘Amil-nya:
        </div>

        {/* Clickable RTL Arabic Word Chips */}
        <div
          dir="rtl"
          className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-stone-200/80 bg-[#FAF9F6] px-4 py-7 sm:gap-4 sm:px-6 dark:border-slate-800 dark:bg-slate-950"
        >
          {currentSentence.words.map((word) => {
            const style = IRAB_STYLES[word.irabCase];
            const isSelected = word.id === selectedWord.id;
            const isAmilTarget = selectedWord.amilId === word.id;
            const displayedArabic = gundulMode
              ? word.gundul ?? stripTashkeel(word.arabic)
              : word.arabic;

            return (
              <button
                key={word.id}
                type="button"
                onClick={() => handleSelectWord(word)}
                className={`group relative cursor-pointer rounded-2xl border-2 px-4 py-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-950 ${
                  style.ring
                } ${
                  isSelected
                    ? `${style.activeBg} -translate-y-0.5`
                    : isAmilTarget
                      ? `${style.chipBg} ${style.chipText} border-amber-500 ring-2 ring-amber-300/80`
                      : `${style.chipBg} ${style.chipText} ${style.chipBorder}`
                }`}
              >
                {isAmilTarget && !isSelected && (
                  <span
                    dir="ltr"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm"
                  >
                    ‘Amil / Rujukan
                  </span>
                )}
                <span className="font-arabic arabic-scalable block text-2xl font-bold leading-relaxed sm:text-3xl">
                  {displayedArabic}
                </span>
                <span
                  dir="ltr"
                  className={`mt-1 block text-[11px] font-semibold ${
                    isSelected ? 'text-white/90' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {word.roleId.split('(')[0].trim()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Translation */}
        <p className="mt-4 text-center text-sm italic text-slate-600 dark:text-slate-300">
          “{currentSentence.translationId}”
        </p>

        {/* Color Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-stone-100 pt-3.5 text-[11px] font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-400">
          {(['rafa', 'nashab', 'jar', 'jazm', 'mabni'] as const).map((k) => (
            <span key={k} className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${IRAB_STYLES[k].dot}`} />
              {IRAB_STYLES[k].labelId}
            </span>
          ))}
        </div>
      </div>

      {/* Selected Word Inspector Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedWord.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-sm sm:p-6 dark:border-indigo-900/60 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-16 min-w-16 items-center justify-center rounded-2xl border px-3 ${
                  IRAB_STYLES[selectedWord.irabCase].chipBg
                } ${IRAB_STYLES[selectedWord.irabCase].chipBorder}`}
              >
                <span
                  dir="rtl"
                  className={`font-arabic text-3xl font-bold ${
                    IRAB_STYLES[selectedWord.irabCase].chipText
                  }`}
                >
                  {selectedWord.arabic}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      IRAB_STYLES[selectedWord.irabCase].activeBg
                    }`}
                  >
                    {IRAB_STYLES[selectedWord.irabCase].labelId} •{' '}
                    <span className="font-arabic">{IRAB_STYLES[selectedWord.irabCase].labelAr}</span>
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {wordTypeLabels[selectedWord.wordType].id}
                  </span>
                  {selectedWord.rootAr && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Akar: <span className="font-arabic">{selectedWord.rootAr}</span>
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  {selectedWord.transliteration} — “{selectedWord.meaningId}”
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => speakArabic(selectedWord.arabic, 0.8)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Volume2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              Lafalkan Kata
            </button>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Kedudukan (Jabatan Nahwu)
              </div>
              <div className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {selectedWord.roleId}
              </div>
              <div dir="rtl" className="font-arabic mt-0.5 text-lg text-indigo-700 dark:text-indigo-300">
                {selectedWord.roleAr}
              </div>
            </div>

            <div className="rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tanda I’rab (‘Alamah)
              </div>
              <div className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {selectedWord.signId}
              </div>
              <div dir="rtl" className="font-arabic mt-0.5 text-lg text-emerald-700 dark:text-emerald-400">
                {selectedWord.signAr}
              </div>
            </div>
          </div>

          {selectedWord.amilExplanation && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/70 dark:bg-amber-950/30">
              <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <div className="text-sm text-amber-950 dark:text-amber-200">
                <span className="font-bold">
                  Hubungan ‘Amil{amilWord ? ` (${amilWord.arabic})` : ''}:{' '}
                </span>
                {selectedWord.amilExplanation}
              </div>
            </div>
          )}

          {/* Classical Arabic I'rab string */}
          <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Redaksi I’rab Klasik
            </div>
            <p
              dir="rtl"
              className="font-arabic text-xl leading-loose text-slate-900 dark:text-white"
            >
              {selectedWord.irabFullAr}
            </p>
            <p className="mt-2 border-t border-indigo-100 pt-2 text-sm leading-relaxed text-slate-700 dark:border-indigo-900/60 dark:text-slate-300">
              {selectedWord.explanationId}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
