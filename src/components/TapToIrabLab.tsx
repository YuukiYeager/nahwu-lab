import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  Headphones,
  BookA,
  Image as ImageIcon,
} from 'lucide-react';
import type { IrabSentence, IrabWord } from '../types/nahwu';
import type { PosterPayload } from '../utils/posterGenerator';
import {
  IRAB_STYLES,
  parseQuranRef,
  playQuranOrSpeak,
  speakArabic,
  stripTashkeel,
  useHasArabicAudio,
} from '../utils/arabic';

interface TapToIrabLabProps {
  sentences: IrabSentence[];
  onInteract?: () => void;
  onLookupWord?: (word: string) => void;
  onOpenPoster?: (payload: PosterPayload) => void;
}

interface ArrowCoords {
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
}

export function TapToIrabLab({ sentences, onInteract, onLookupWord, onOpenPoster }: TapToIrabLabProps) {
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const currentSentence = sentences[sentenceIdx] ?? sentences[0];
  const [selectedWordId, setSelectedWordId] = useState<string>(
    currentSentence?.words[0]?.id ?? ''
  );
  const [gundulMode, setGundulMode] = useState(false);
  const [audioBadge, setAudioBadge] = useState<'qari' | 'tts' | null>(null);
  const [arrow, setArrow] = useState<ArrowCoords | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Reset if sentence collection changes
  const firstSentenceId = sentences[0]?.id;
  useEffect(() => {
    setSentenceIdx(0);
    setSelectedWordId(sentences[0]?.words[0]?.id ?? '');
    setAudioBadge(null);
  }, [firstSentenceId]);

  const selectedWord: IrabWord | undefined =
    currentSentence?.words.find((w) => w.id === selectedWordId) ??
    currentSentence?.words[0];

  const amilWord =
    selectedWord?.amilId && selectedWord.amilId !== selectedWord.id
      ? currentSentence?.words.find((w) => w.id === selectedWord.amilId)
      : undefined;

  const hasQuranAudio = Boolean(parseQuranRef(currentSentence?.sourceLabel));
  const canPlaySentence = useHasArabicAudio(currentSentence?.sourceLabel);
  const canPlayTts = useHasArabicAudio();

  const recomputeArrow = useCallback(() => {
    if (!stageRef.current || !selectedWord || !amilWord) {
      setArrow(null);
      return;
    }
    const stageRect = stageRef.current.getBoundingClientRect();
    const fromEl = chipRefs.current[amilWord.id];
    const toEl = chipRefs.current[selectedWord.id];
    if (!fromEl || !toEl) {
      setArrow(null);
      return;
    }
    const fRect = fromEl.getBoundingClientRect();
    const tRect = toEl.getBoundingClientRect();

    const x1 = fRect.left - stageRect.left + fRect.width / 2;
    const y1 = fRect.top - stageRect.top + 4;
    const x2 = tRect.left - stageRect.left + tRect.width / 2;
    const y2 = tRect.top - stageRect.top + 2;

    const dist = Math.hypot(x2 - x1, y2 - y1);
    const sameRow = Math.abs(fRect.top - tRect.top) < 28;
    const arcLift = sameRow ? Math.min(46, Math.max(26, dist * 0.22)) : 28;
    const cx = (x1 + x2) / 2;
    const cy = Math.min(y1, y2) - arcLift;

    // Quadratic bezier midpoint
    const labelX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
    const labelY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;

    setArrow({
      d: `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`,
      x1,
      y1,
      x2,
      y2,
      labelX,
      labelY,
    });
  }, [selectedWord, amilWord]);

  useLayoutEffect(() => {
    recomputeArrow();
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => recomputeArrow());
    ro.observe(el);
    window.addEventListener('resize', recomputeArrow);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeArrow);
    };
  }, [recomputeArrow, gundulMode, sentenceIdx]);

  // Keyboard navigation (RTL: ArrowLeft = next word, ArrowRight = previous word)
  useEffect(() => {
    if (!currentSentence) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const idx = currentSentence.words.findIndex((w) => w.id === selectedWord?.id);
      if (idx === -1) return;
      const delta = e.key === 'ArrowLeft' ? 1 : -1;
      const next = currentSentence.words[idx + delta];
      if (next) {
        e.preventDefault();
        setSelectedWordId(next.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentSentence, selectedWord?.id]);

  if (!currentSentence || !selectedWord) return null;

  const handleSelectSentence = (idx: number) => {
    setSentenceIdx(idx);
    setSelectedWordId(sentences[idx]?.words[0]?.id ?? '');
    setAudioBadge(null);
  };

  const handleSelectWord = (word: IrabWord) => {
    setSelectedWordId(word.id);
    onInteract?.();
  };

  const handlePlaySentence = async () => {
    const mode = await playQuranOrSpeak(
      currentSentence.fullArabic,
      currentSentence.sourceLabel
    );
    setAudioBadge(mode);
  };

  const wordTypeLabels = {
    isim: { ar: 'اسم', id: 'Isim (Kata Benda)' },
    fiil: { ar: 'فعل', id: 'Fi’il (Kata Kerja)' },
    harf: { ar: 'حرف', id: 'Harf (Partikel)' },
  };

  return (
    <div className="space-y-4">
      {/* Sentence switcher if multiple examples */}
      {sentences.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
          {sentences.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSentence(idx)}
              className={`cursor-pointer shrink-0 rounded-xl border px-3 py-1.5 text-left text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                idx === sentenceIdx
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-700'
              }`}
            >
              {idx + 1}. {s.titleId.length > 36 ? `${s.titleId.slice(0, 36)}…` : s.titleId}
            </button>
          ))}
        </div>
      )}

      {/* Interactive Sentence Stage */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3.5 flex flex-wrap items-start justify-between gap-2.5 border-b border-stone-100 pb-3.5 dark:border-slate-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                <BookOpen className="h-3 w-3" />
                {currentSentence.sourceLabel}
              </span>
              {currentSentence.sourceUrl && (
                <a
                  href={currentSentence.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  Syamilah
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {hasQuranAudio && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <Headphones className="h-3 w-3" />
                  Audio Qari
                </span>
              )}
            </div>
            <h3 className="mt-1.5 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {currentSentence.titleId}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Pola: {currentSentence.structureType}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setGundulMode((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-1 whitespace-nowrap rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                gundulMode
                  ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
              title="Sembunyikan harakat seperti kitab kuning / gundul"
            >
              {gundulMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {gundulMode ? 'Gundul Aktif' : 'Kitab Gundul'}
            </button>

            {canPlaySentence && (
              <button
                type="button"
                onClick={handlePlaySentence}
                className="cursor-pointer inline-flex items-center gap-1 whitespace-nowrap rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-[11px] font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
                title="Dengarkan pelafalan kalimat (Qari asli untuk ayat Al-Qur’an)"
              >
                <Volume2 className="h-3.5 w-3.5" />
                {audioBadge === 'qari'
                  ? 'Memutar Qari…'
                  : hasQuranAudio
                    ? 'Putar Qari'
                    : 'Dengar'}
              </button>
            )}

            {onOpenPoster && (
              <button
                type="button"
                onClick={() =>
                  onOpenPoster({
                    badge: currentSentence.sourceLabel,
                    title: currentSentence.titleId,
                    arabicHero: currentSentence.fullArabic,
                    subtitle: currentSentence.translationId,
                    blocks: currentSentence.words.slice(0, 4).map((w) => ({
                      label: w.roleId.split('(')[0].trim(),
                      value: `${w.arabic} — ${w.signId}`,
                      arabic: false,
                    })),
                    footerCitation: `Pola: ${currentSentence.structureType}`,
                  })
                }
                className="cursor-pointer inline-flex items-center gap-1 whitespace-nowrap rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                title="Buat poster infografis PNG"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Poster
              </button>
            )}
          </div>
        </div>

        {/* Instruction hint */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
            Klik kata (atau tombol ←/→) untuk melihat panah relasi ‘Āmil → Ma‘mūl:
          </span>
        </div>

        {/* Clickable RTL Arabic Word Chips with SVG Curved Arrow Overlay */}
        <div
          ref={stageRef}
          dir="rtl"
          className="relative flex flex-wrap items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-stone-200/80 bg-[#FAF9F6] px-3 pt-12 pb-6 sm:gap-3.5 sm:px-6 dark:border-slate-800 dark:bg-slate-950"
        >
          {/* SVG 'Amil -> Ma'mul curved connector */}
          {arrow && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
            >
              <defs>
                <marker
                  id="amil-arrowhead"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,1 L7,4 L0,7 Z" fill="#f59e0b" />
                </marker>
              </defs>
              <path
                d={arrow.d}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.2"
                strokeDasharray="5 3"
                markerEnd="url(#amil-arrowhead)"
                className="transition-all duration-200"
              />
              <circle cx={arrow.x1} cy={arrow.y1} r="3.5" fill="#f59e0b" />
              <g transform={`translate(${arrow.labelX}, ${arrow.labelY})`}>
                <rect
                  x="-32"
                  y="-10"
                  width="64"
                  height="18"
                  rx="9"
                  fill="#f59e0b"
                />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  ‘Āmil →
                </text>
              </g>
            </svg>
          )}

          {currentSentence.words.map((word) => {
            const style = IRAB_STYLES[word.irabCase];
            const isSelected = word.id === selectedWord.id;
            const isAmilTarget = amilWord?.id === word.id;
            const displayedArabic = gundulMode
              ? word.gundul ?? stripTashkeel(word.arabic)
              : word.arabic;

            return (
              <button
                key={word.id}
                ref={(el) => {
                  chipRefs.current[word.id] = el;
                }}
                type="button"
                onClick={() => handleSelectWord(word)}
                className={`group relative cursor-pointer rounded-2xl border-2 px-3 py-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:px-4 sm:py-2.5 dark:focus:ring-offset-slate-950 ${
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
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-500 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm"
                  >
                    ‘Āmil
                  </span>
                )}
                <span className="font-arabic arabic-scalable block text-xl font-bold leading-relaxed sm:text-3xl">
                  {displayedArabic}
                </span>
                <span
                  dir="ltr"
                  className={`mt-0.5 block text-[10px] font-semibold sm:text-[11px] ${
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
        <p className="mt-3.5 text-center text-xs italic text-slate-600 sm:text-sm dark:text-slate-300">
          “{currentSentence.translationId}”
        </p>

        {/* Color Legend */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-t border-stone-100 pt-3 text-[10px] font-semibold text-slate-600 sm:text-[11px] dark:border-slate-800 dark:text-slate-400">
          {(['rafa', 'nashab', 'jar', 'jazm', 'mabni'] as const).map((k) => (
            <span key={k} className="inline-flex items-center gap-1">
              <span className={`h-2 w-2 rounded-full ${IRAB_STYLES[k].dot}`} />
              {IRAB_STYLES[k].labelId}
            </span>
          ))}
        </div>
      </div>

      {/* Selected Word Inspector Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedWord.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="rounded-2xl border border-indigo-200/80 bg-white p-4 shadow-sm sm:p-6 dark:border-indigo-900/60 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-3.5 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-13 min-w-13 items-center justify-center rounded-2xl border px-2.5 sm:h-16 sm:min-w-16 sm:px-3 ${
                  IRAB_STYLES[selectedWord.irabCase].chipBg
                } ${IRAB_STYLES[selectedWord.irabCase].chipBorder}`}
              >
                <span
                  dir="rtl"
                  className={`font-arabic text-2xl font-bold sm:text-3xl ${
                    IRAB_STYLES[selectedWord.irabCase].chipText
                  }`}
                >
                  {selectedWord.arabic}
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      IRAB_STYLES[selectedWord.irabCase].activeBg
                    }`}
                  >
                    {IRAB_STYLES[selectedWord.irabCase].labelId} •{' '}
                    <span className="font-arabic">{IRAB_STYLES[selectedWord.irabCase].labelAr}</span>
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {wordTypeLabels[selectedWord.wordType].id}
                  </span>
                  {selectedWord.rootAr && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Akar: <span className="font-arabic">{selectedWord.rootAr}</span>
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                  {selectedWord.transliteration} — “{selectedWord.meaningId}”
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {onLookupWord && (
                <button
                  type="button"
                  onClick={() => onLookupWord(selectedWord.arabic)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  <BookA className="h-3.5 w-3.5" />
                  Akar Kata
                </button>
              )}
              {canPlayTts && (
                <button
                  type="button"
                  onClick={() => speakArabic(selectedWord.arabic)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Volume2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                  Lafalkan
                </button>
              )}
            </div>
          </div>

          <div className="mt-3.5 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Kedudukan (Jabatan Nahwu)
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                {selectedWord.roleId}
              </div>
              <div dir="rtl" className="font-arabic mt-0.5 text-base text-indigo-700 sm:text-lg dark:text-indigo-300">
                {selectedWord.roleAr}
              </div>
            </div>

            <div className="rounded-xl border border-stone-200/80 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tanda I’rab (‘Alamah)
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                {selectedWord.signId}
              </div>
              <div dir="rtl" className="font-arabic mt-0.5 text-base text-emerald-700 sm:text-lg dark:text-emerald-400">
                {selectedWord.signAr}
              </div>
            </div>
          </div>

          {selectedWord.amilExplanation && (
            <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/70 dark:bg-amber-950/30">
              <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <div className="text-xs text-amber-950 sm:text-sm dark:text-amber-200">
                <span className="font-bold">
                  Relasi ‘Āmil{amilWord ? ` (${amilWord.arabic})` : ''}:{' '}
                </span>
                {selectedWord.amilExplanation}
              </div>
            </div>
          )}

          {/* Classical Arabic I'rab string */}
          <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3 w-3" />
              Redaksi I’rab Klasik
            </div>
            <p
              dir="rtl"
              className="font-arabic text-lg leading-loose text-slate-900 sm:text-xl dark:text-white"
            >
              {selectedWord.irabFullAr}
            </p>
            <p className="mt-2 border-t border-indigo-100 pt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:border-indigo-900/60 dark:text-slate-300">
              {selectedWord.explanationId}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
