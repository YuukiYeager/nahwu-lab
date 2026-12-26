import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Search,
  Volume2,
  ArrowRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { ALFIYYAH_VERSES } from '../data/alfiyyahVerses';
import type { LevelId } from '../types/nahwu';
import { getAudioRate, speakArabic, stopAllAudio, useHasArabicAudio } from '../utils/arabic';
import type { PosterPayload } from '../utils/posterGenerator';

interface AlfiyyahIndexViewProps {
  onOpenModule: (moduleId: string) => void;
  onOpenPoster?: (payload: PosterPayload) => void;
  onEarnXp?: (key: string, amount: number) => void;
}

type AlfiyyahMode = 'catalog' | 'karaoke' | 'quiz';

export function AlfiyyahIndexView({
  onOpenModule,
  onOpenPoster,
  onEarnXp,
}: AlfiyyahIndexViewProps) {
  const [mode, setMode] = useState<AlfiyyahMode>('catalog');
  const canSpeak = useHasArabicAudio();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<LevelId | 'all'>('all');

  // Karaoke state
  const [kIdx, setKIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeHalf, setActiveHalf] = useState<0 | 1 | -1>(-1);
  const [loopOne, setLoopOne] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const playingRef = useRef(false);

  // Sambung Bait state
  const [qIdx, setQIdx] = useState(0);
  const [pickedAjuz, setPickedAjuz] = useState<string | null>(null);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => () => stopAllAudio(), []);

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

  const activeVerse = ALFIYYAH_VERSES[kIdx] ?? ALFIYYAH_VERSES[0];
  const parts = activeVerse.arabicVerse.split('۞').map((s) => s.trim());
  const shadr = parts[0] ?? activeVerse.arabicVerse;
  const ajuz = parts[1] ?? '';

  const playKaraokeVerse = (index: number) => {
    const v = ALFIYYAH_VERSES[index] ?? ALFIYYAH_VERSES[0];
    const [p1, p2] = v.arabicVerse.split('۞').map((s) => s.trim());
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      speakArabic(v.arabicVerse, 0.78);
      return;
    }
    stopAllAudio();
    setIsPlaying(true);
    setActiveHalf(0);

    const u1 = new SpeechSynthesisUtterance(p1);
    u1.lang = 'ar-SA';
    u1.rate = Math.min(0.82, getAudioRate());
    u1.onend = () => {
      if (!playingRef.current) return;
      if (p2) {
        setActiveHalf(1);
        const u2 = new SpeechSynthesisUtterance(p2);
        u2.lang = 'ar-SA';
        u2.rate = Math.min(0.82, getAudioRate());
        u2.onend = () => {
          if (!playingRef.current) return;
          if (loopOne) {
            playKaraokeVerse(index);
          } else if (autoNext && index + 1 < ALFIYYAH_VERSES.length) {
            setKIdx(index + 1);
            playKaraokeVerse(index + 1);
          } else {
            setIsPlaying(false);
            setActiveHalf(-1);
          }
        };
        window.speechSynthesis.speak(u2);
      } else {
        setIsPlaying(false);
        setActiveHalf(-1);
      }
    };
    window.speechSynthesis.speak(u1);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAllAudio();
      setIsPlaying(false);
      setActiveHalf(-1);
    } else {
      playKaraokeVerse(kIdx);
    }
  };

  const splitVerses = useMemo(
    () =>
      ALFIYYAH_VERSES.filter((v) => v.arabicVerse.includes('۞')).map((v) => {
        const [s, a] = v.arabicVerse.split('۞').map((x) => x.trim());
        return { ...v, shadr: s, ajuz: a };
      }),
    []
  );

  const quizVerse = splitVerses[qIdx % Math.max(1, splitVerses.length)];
  const quizOptions = useMemo(() => {
    if (!quizVerse) return [];
    const pool = splitVerses.filter((v) => v.id !== quizVerse.id);
    const distractors: string[] = [];
    for (let i = 0; distractors.length < 3 && i < pool.length; i++) {
      const idx = (qIdx * 7 + i * 5 + 3) % pool.length;
      const cand = pool[idx].ajuz;
      if (!distractors.includes(cand) && cand !== quizVerse.ajuz) distractors.push(cand);
    }
    return [quizVerse.ajuz, ...distractors].sort(
      (a, b) => ((a.charCodeAt(0) + qIdx) % 9) - ((b.charCodeAt(0) + qIdx) % 9)
    );
  }, [quizVerse, splitVerses, qIdx]);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <BookOpen className="h-3 w-3" />
              Pohon Nadhom Alfiyyah Ibn Malik
            </span>
            <h1 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
              36 Bait Emas • Karaoke & Uji Sambung Bait
            </h1>
          </div>

          <div className="flex gap-1 rounded-xl bg-stone-100 p-1 dark:bg-slate-800">
            {([
              { id: 'catalog', label: 'Katalog' },
              { id: 'karaoke', label: 'Karaoke' },
              { id: 'quiz', label: 'Sambung Bait' },
            ] as const).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (m.id !== 'karaoke') {
                    stopAllAudio();
                    setIsPlaying(false);
                    setActiveHalf(-1);
                  }
                  setMode(m.id);
                }}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-bold ${
                  mode === m.id
                    ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {mode === 'catalog' && (
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari bait (misal: kalam, fa’il, istitsna, amma)..."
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
        )}
      </div>

      {mode === 'catalog' && (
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
                  <div className="flex items-center gap-1">
                    {canSpeak && (
                      <button
                        type="button"
                        onClick={() => speakArabic(v.arabicVerse, 0.8)}
                        aria-label={`Dengar ${v.chapterTitleId}`}
                        className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2 py-1 text-[10px] font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <Volume2 className="h-3 w-3" /> Dengar
                      </button>
                    )}
                    {onOpenPoster && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenPoster({
                            badge: `${v.sourceBook} • ${v.baitNumber}`,
                            title: v.chapterTitleId,
                            arabicHero: v.arabicVerse,
                            subtitle: v.translationId,
                            blocks: [{ label: 'Syarah Ringkas', value: v.syarahId, accent: '#4F46E5' }],
                            footerCitation: `Level ${v.level} • Maktabah Syamilah`,
                          })
                        }
                        className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800"
                      >
                        <ImageIcon className="h-3 w-3" /> Poster
                      </button>
                    )}
                  </div>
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
      )}

      {mode === 'karaoke' && (
        <div className="mx-auto max-w-2xl rounded-3xl border border-indigo-200 bg-white p-5 shadow-sm sm:p-7 dark:border-indigo-900/60 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <span>{activeVerse.sourceBook} • {activeVerse.baitNumber}</span>
            <span>Bait {kIdx + 1} / {ALFIYYAH_VERSES.length}</span>
          </div>
          <h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
            {activeVerse.chapterTitleId}
          </h2>

          <div dir="rtl" className="mt-5 space-y-3">
            <div
              className={`font-arabic arabic-scalable rounded-2xl border-2 px-4 py-5 text-center text-2xl font-bold leading-relaxed transition-all sm:text-3xl ${
                activeHalf === 0
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-950 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/70 dark:text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
              }`}
            >
              {shadr}
            </div>
            {ajuz && (
              <div
                className={`font-arabic arabic-scalable rounded-2xl border-2 px-4 py-5 text-center text-2xl font-bold leading-relaxed transition-all sm:text-3xl ${
                  activeHalf === 1
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/70 dark:text-white'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                {ajuz}
              </div>
            )}
          </div>

          <p className="mt-4 text-center text-xs italic text-slate-600 dark:text-slate-300">
            “{activeVerse.translationId}”
          </p>

          <input
            type="range"
            min={0}
            max={ALFIYYAH_VERSES.length - 1}
            value={kIdx}
            onChange={(e) => {
              const next = Number(e.target.value);
              stopAllAudio();
              setIsPlaying(false);
              setActiveHalf(-1);
              setKIdx(next);
            }}
            aria-label="Pilih nomor bait"
            className="mt-4 w-full accent-indigo-600"
          />

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                const prev = (kIdx - 1 + ALFIYYAH_VERSES.length) % ALFIYYAH_VERSES.length;
                setKIdx(prev);
                if (isPlaying) playKaraokeVerse(prev);
              }}
              aria-label="Bait sebelumnya"
              className="cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            {canSpeak && (
              <button
                type="button"
                onClick={togglePlay}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-indigo-700"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isPlaying ? 'Jeda' : 'Putar Nadhom'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                const next = (kIdx + 1) % ALFIYYAH_VERSES.length;
                setKIdx(next);
                if (isPlaying) playKaraokeVerse(next);
              }}
              aria-label="Bait berikutnya"
              className="cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
          {!canSpeak && (
            <p className="mt-2.5 text-center text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              Suara TTS Arab belum tersedia di browser/perangkat ini — Anda tetap dapat membaca & menggeser seluruh 36 bait.
            </p>
          )}

          <div className="mt-3 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => setLoopOne((l) => !l)}
              className={`cursor-pointer inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                loopOne
                  ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-stone-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <Repeat className="h-3 w-3" /> Loop 1 Bait
            </button>
            <button
              type="button"
              onClick={() => setAutoNext((a) => !a)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                autoNext
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-stone-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              Auto Lanjut {autoNext ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      )}

      {mode === 'quiz' && quizVerse && (
        <div className="mx-auto max-w-2xl rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Uji Hafalan Sambung Bait ({quizVerse.chapterTitleId})</span>
            <span>{qIdx + 1} / {splitVerses.length}</span>
          </div>
          <div dir="rtl" className="font-arabic arabic-scalable mt-4 rounded-2xl border border-indigo-200 bg-indigo-50/50 px-4 py-5 text-center text-2xl font-bold text-indigo-950 sm:text-3xl dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-white">
            {quizVerse.shadr} <span className="text-amber-600">۞ . . .</span>
          </div>
          <div className="mt-4 grid gap-2">
            {quizOptions.map((opt) => {
              const isCorrect = opt === quizVerse.ajuz;
              const isPicked = pickedAjuz === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={pickedAjuz !== null}
                  onClick={() => {
                    setPickedAjuz(opt);
                    if (isCorrect) {
                      onEarnXp?.(`alfiyyah-quiz-${quizVerse.id}`, 10);
                      speakArabic(quizVerse.arabicVerse, 0.8);
                    }
                  }}
                  dir="rtl"
                  className={`cursor-pointer flex items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-right font-arabic text-xl font-bold transition-colors ${
                    pickedAjuz && isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : isPicked && !isCorrect
                        ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-stone-200 bg-[#FAF9F6] text-slate-900 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                  }`}
                >
                  <span>{opt}</span>
                  {pickedAjuz && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {isPicked && !isCorrect && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                </button>
              );
            })}
          </div>
          {pickedAjuz && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-stone-100 p-3 text-xs dark:bg-slate-800">
              <span className="italic text-slate-700 dark:text-slate-200">“{quizVerse.translationId}”</span>
              <button
                type="button"
                onClick={() => {
                  setPickedAjuz(null);
                  setQIdx((i) => i + 1);
                }}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-1.5 font-bold text-white"
              >
                Bait Berikutnya <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
