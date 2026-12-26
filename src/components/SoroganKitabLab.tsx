import { useMemo, useState } from 'react';
import {
  BookOpenText,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Volume2,
  ScrollText,
  RotateCcw,
  BookA,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import { SOROGAN_TEXTS, type SoroganWord } from '../data/soroganTexts';
import { ARBAIN_NAWAWI, buildArbainSoroganPassage } from '../data/arbainNawawi';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

interface SoroganKitabLabProps {
  onEarnXp: (key: string, amount: number) => void;
  onLookupWord?: (word: string) => void;
}

export function SoroganKitabLab({ onEarnXp, onLookupWord }: SoroganKitabLabProps) {
  const [collection, setCollection] = useState<'kitab' | 'arbain'>('kitab');
  const [passageIdx, setPassageIdx] = useState(0);
  const [arbainIdx, setArbainIdx] = useState(0);
  const [arbainQuery, setArbainQuery] = useState('');
  const [showPegon, setShowPegon] = useState(true);
  const [quizMode, setQuizMode] = useState(true);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [solvedWords, setSolvedWords] = useState<Record<string, string>>({});
  const [wrongAttempt, setWrongAttempt] = useState<string | null>(null);
  const canSpeak = useHasArabicAudio();

  const filteredArbain = useMemo(() => {
    const raw = arbainQuery.trim();
    const q = raw.toLowerCase();
    if (!q) return ARBAIN_NAWAWI;
    return ARBAIN_NAWAWI.filter(
      (h) =>
        String(h.number) === q ||
        h.titleId.toLowerCase().includes(q) ||
        h.titleAr.includes(raw) ||
        h.arabicFull.includes(raw)
    );
  }, [arbainQuery]);

  const activeArbain =
    filteredArbain[arbainIdx] ?? filteredArbain[0] ?? ARBAIN_NAWAWI[0];

  const passage = useMemo(() => {
    if (collection === 'arbain') return buildArbainSoroganPassage(activeArbain);
    return SOROGAN_TEXTS[passageIdx] ?? SOROGAN_TEXTS[0];
  }, [collection, activeArbain, passageIdx]);

  const targetWords = passage.words.filter((w) => w.harakatChoices && w.harakatChoices.length > 0);
  const solvedCount = targetWords.filter((w) => solvedWords[w.id]).length;
  const selectedWord: SoroganWord | null =
    passage.words.find((w) => w.id === selectedWordId) ?? targetWords[0] ?? passage.words[0];

  const handleSelectPassage = (i: number) => {
    setPassageIdx(i);
    setSelectedWordId(null);
    setWrongAttempt(null);
  };

  const handlePickHarakat = (word: SoroganWord, fullWord: string, isCorrect: boolean) => {
    if (isCorrect) {
      setWrongAttempt(null);
      setSolvedWords((prev) => ({ ...prev, [word.id]: fullWord }));
      onEarnXp(`sorogan-${passage.id}-${word.id}`, 10);
      if (canSpeak) speakArabic(word.vocalized);
    } else {
      setWrongAttempt(word.id + ':' + fullWord);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
              <ScrollText className="h-3 w-3" />
              Studio Sorogan — Kitab Kuning &amp; 42 Hadits Arba’in
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              Latihan Baca Kitab Gundul &amp; Makna Gandul
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Klik kata bertanda titik putus untuk menebak harakat akhir &amp; nyalakan <span className="font-semibold">Pegon</span> untuk melihat simbol <em>utawi / iku / sopo / ing</em>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowPegon((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                showPegon
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <BookOpenText className="h-3.5 w-3.5" />
              Pegon {showPegon ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setQuizMode((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                quizMode
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-900 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {quizMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {quizMode ? 'Mode Gundul' : 'Buka Semua'}
            </button>
          </div>
        </div>

        {/* Collection Switcher */}
        <div className="mt-3.5 grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1 sm:inline-flex dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              setCollection('kitab');
              setSelectedWordId(null);
            }}
            className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-extrabold transition-all ${
              collection === 'kitab'
                ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Kitab Kuning ({SOROGAN_TEXTS.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setCollection('arbain');
              setSelectedWordId(null);
            }}
            className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-extrabold transition-all ${
              collection === 'arbain'
                ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Arba’in An-Nawawi ({ARBAIN_NAWAWI.length})
          </button>
        </div>

        {/* Kitab Selector Pills OR Arbain 42 Hadits Browser */}
        {collection === 'kitab' ? (
          <div className="mt-3.5 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
            {SOROGAN_TEXTS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPassage(i)}
                className={`cursor-pointer shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  i === passageIdx
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                L{p.level} • {p.titleId}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-3.5 space-y-2.5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={arbainQuery}
                  onChange={(e) => {
                    setArbainQuery(e.target.value);
                    setArbainIdx(0);
                    setSelectedWordId(null);
                  }}
                  placeholder="Cari nomor/judul hadits (1–42)..."
                  aria-label="Cari hadits Arbain"
                  className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] py-1.5 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setArbainIdx((i) => (i - 1 + filteredArbain.length) % Math.max(1, filteredArbain.length));
                    setSelectedWordId(null);
                  }}
                  aria-label="Hadits sebelumnya"
                  className="cursor-pointer inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <select
                  value={arbainIdx}
                  onChange={(e) => {
                    setArbainIdx(Number(e.target.value));
                    setSelectedWordId(null);
                  }}
                  aria-label="Pilih Hadits Arbain"
                  className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-bold text-slate-800 sm:w-64 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {filteredArbain.map((h, i) => (
                    <option key={h.number} value={i}>
                      #{h.number}. {h.titleId}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    setArbainIdx((i) => (i + 1) % Math.max(1, filteredArbain.length));
                    setSelectedWordId(null);
                  }}
                  aria-label="Hadits berikutnya"
                  className="cursor-pointer inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <span>
            {passage.sourceBook} • Tebakan benar: <span className="font-bold text-emerald-700 dark:text-emerald-400">{solvedCount}/{targetWords.length}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSolvedWords((prev) => {
                  const next = { ...prev };
                  for (const w of targetWords) delete next[w.id];
                  return next;
                });
                setWrongAttempt(null);
              }}
              className="cursor-pointer inline-flex items-center gap-1 text-slate-500 hover:text-indigo-600 dark:text-slate-400"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
            {canSpeak && (
              <button
                type="button"
                onClick={() => speakArabic(passage.words.map((w) => w.vocalized).join(' '))}
                className="cursor-pointer inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
              >
                <Volume2 className="h-3.5 w-3.5" /> Dengar Paragraf
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Classical Kitab Kuning Parchment Canvas */}
      <div className="rounded-3xl border-2 border-amber-200/80 bg-[#FFFDF5] p-4 shadow-sm sm:p-7 dark:border-amber-900/50 dark:bg-slate-900">
        <div dir="rtl" className="font-arabic mb-4 border-b border-amber-200/60 pb-2 text-center text-xl font-bold text-amber-950 sm:text-2xl dark:border-amber-900/50 dark:text-amber-300">
          {passage.titleAr}
        </div>

        <div dir="rtl" className="flex flex-wrap items-start justify-start gap-x-2 gap-y-3.5 leading-relaxed">
          {passage.words.map((w) => {
            const isTarget = Boolean(w.harakatChoices?.length);
            const isSolved = Boolean(solvedWords[w.id]);
            const isSelected = selectedWord?.id === w.id;
            const showVocalized = !quizMode || !isTarget || isSolved;

            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  setSelectedWordId(w.id);
                  setWrongAttempt(null);
                }}
                className={`cursor-pointer group flex flex-col items-center rounded-xl px-1.5 py-1 transition-all ${
                  isSelected
                    ? 'bg-indigo-100 ring-2 ring-indigo-500 dark:bg-indigo-950 dark:ring-indigo-400'
                    : isTarget && quizMode && !isSolved
                      ? 'border-b-2 border-dashed border-amber-500 bg-amber-100/50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-950/70'
                      : isSolved
                        ? 'bg-emerald-50 ring-1 ring-emerald-300 dark:bg-emerald-950/50 dark:ring-emerald-800'
                        : 'hover:bg-amber-100/40 dark:hover:bg-slate-800'
                }`}
              >
                <span className="font-arabic arabic-scalable text-xl font-bold leading-[1.7] text-slate-900 sm:text-2xl dark:text-white">
                  {showVocalized ? w.vocalized : w.gundul}
                </span>
                {showPegon && (w.pegonRole || w.pegonMeaningId) && (
                  <span dir="ltr" className="mt-0.5 flex flex-col items-center text-center leading-tight">
                    {w.pegonRole && (
                      <span className="rounded bg-amber-200/70 px-1 text-[9px] font-extrabold text-amber-950 dark:bg-amber-900/70 dark:text-amber-200">
                        {w.pegonRole}
                      </span>
                    )}
                    {w.pegonMeaningId && (
                      <span className="text-[9px] font-medium text-slate-500 dark:text-slate-400">
                        {w.pegonMeaningId}
                      </span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-5 border-t border-amber-200/60 pt-3 text-xs italic leading-relaxed text-slate-600 dark:border-amber-900/40 dark:text-slate-300">
          “{passage.translationId}”
        </p>
      </div>

      {/* Selected Word Inspector / Harakat Picker */}
      {selectedWord && (
        <div className="rounded-2xl border border-indigo-200/80 bg-white p-4 shadow-sm sm:p-5 dark:border-indigo-900/60 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Bedah Kata Terpilih
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {selectedWord.irabRoleId}
                </span>
                {selectedWord.pegonRole && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    Pegon: {selectedWord.pegonRole}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedWord.ruleHintId}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {onLookupWord && (
                <button
                  type="button"
                  onClick={() => onLookupWord(selectedWord.vocalized)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  <BookA className="h-3.5 w-3.5" />
                  Akar
                </button>
              )}
              {canSpeak && (
                <button
                  type="button"
                  onClick={() => speakArabic(selectedWord.vocalized)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-[11px] font-bold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Lafalkan
                </button>
              )}
            </div>
          </div>

          {selectedWord.harakatChoices && quizMode && (
            <div className="mt-3.5 border-t border-stone-100 pt-3.5 dark:border-slate-800">
              <div className="mb-2 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                Pilih harakat yang tepat untuk <span dir="rtl" className="font-arabic text-base text-slate-900 dark:text-white">{selectedWord.gundul}</span>:
              </div>
              <div className="grid grid-cols-3 gap-2">
                {selectedWord.harakatChoices.map((ch) => {
                  const isThisSolved = solvedWords[selectedWord.id] === ch.fullWord;
                  const isThisWrong = wrongAttempt === selectedWord.id + ':' + ch.fullWord;
                  return (
                    <button
                      key={ch.labelAr}
                      type="button"
                      onClick={() => handlePickHarakat(selectedWord, ch.fullWord, ch.isCorrect)}
                      className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-2.5 font-arabic text-xl font-bold transition-all sm:text-2xl ${
                        isThisSolved
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : isThisWrong
                            ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                            : 'border-stone-200 bg-[#FAF9F6] text-slate-900 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                      }`}
                    >
                      <span>{ch.labelAr}</span>
                      {isThisSolved && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                      {isThisWrong && <XCircle className="h-4 w-4 text-rose-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
