import { useEffect, useMemo, useState } from 'react';
import { Flame, Play, RotateCcw, Timer, Trophy, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  DRILL_CATEGORY_LABELS,
  SPEED_DRILL_BANK,
  type DrillCategory,
  type SpeedDrillQuestion,
} from '../data/speedDrillBank';
import { speakArabic } from '../utils/arabic';

const BEST_KEY = 'nahwu-lab-speed-best-v1';

function loadBest(): Record<string, number> {
  try {
    const raw = localStorage.getItem(BEST_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

interface SpeedDrillLabProps {
  onEarnXp: (key: string, amount: number) => void;
}

export function SpeedDrillLab({ onEarnXp }: SpeedDrillLabProps) {
  const [category, setCategory] = useState<DrillCategory>('mix');
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(60);
  const [deck, setDeck] = useState<SpeedDrillQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState<{ q: SpeedDrillQuestion; chosen: string }[]>([]);
  const [flash, setFlash] = useState<'ok' | 'bad' | null>(null);
  const [bestMap, setBestMap] = useState<Record<string, number>>(loadBest);

  const pool = useMemo(
    () =>
      category === 'mix'
        ? SPEED_DRILL_BANK
        : SPEED_DRILL_BANK.filter((q) => q.category === category),
    [category]
  );

  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      setPhase('done');
      setBestMap((prev) => {
        const nextBest = Math.max(prev[category] ?? 0, score);
        const updated = { ...prev, [category]: nextBest };
        try {
          localStorage.setItem(BEST_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
      if (score >= 30) onEarnXp(`speed-drill-${category}`, 20);
      return;
    }
    const timer = window.setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [phase, timeLeft, score, category, onEarnXp]);

  const startGame = () => {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setIdx(0);
    setScore(0);
    setCombo(0);
    setCorrectCount(0);
    setMistakes([]);
    setTimeLeft(60);
    setFlash(null);
    setPhase('playing');
  };

  const currentQ = deck[idx % Math.max(1, deck.length)];

  const handleAnswer = (optIdx: number) => {
    if (!currentQ || phase !== 'playing') return;
    if (optIdx === currentQ.correctIndex) {
      const nextCombo = combo + 1;
      const mult = nextCombo >= 5 ? 3 : nextCombo >= 3 ? 2 : 1;
      setCombo(nextCombo);
      setCorrectCount((c) => c + 1);
      setScore((s) => s + 10 * mult);
      setFlash('ok');
      speakArabic(currentQ.options[optIdx], 1.0);
    } else {
      setCombo(0);
      setFlash('bad');
      setMistakes((prev) => [...prev, { q: currentQ, chosen: currentQ.options[optIdx] }]);
    }
    window.setTimeout(() => {
      setFlash(null);
      setIdx((i) => i + 1);
    }, 260);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
              <Timer className="h-3 w-3" />
              Arena Speed-Drill 60 Detik
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              Latihan Refleks Mikro Kaidah Rawan Salah
            </h2>
          </div>
          <div className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800">
            <Trophy className="h-3.5 w-3.5" />
            Rekor: {bestMap[category] ?? 0}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-3.5 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
          {(Object.keys(DRILL_CATEGORY_LABELS) as DrillCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              disabled={phase === 'playing'}
              onClick={() => setCategory(cat)}
              className={`cursor-pointer shrink-0 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap transition-colors disabled:opacity-50 ${
                category === cat
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {DRILL_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* READY */}
      {phase === 'ready' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            <Flame className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
            Siap Uji Kecepatan «{DRILL_CATEGORY_LABELS[category]}»?
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {pool.length} bank soal • Kombo 3× memberi skor ×2, Kombo 5× memberi skor ×3 • Laporan diagnosis salah otomatis di akhir sesi.
          </p>
          <button
            type="button"
            onClick={startGame}
            className="cursor-pointer mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-indigo-700 sm:text-sm"
          >
            <Play className="h-4 w-4" /> Mulai 60 Detik
          </button>
        </div>
      )}

      {/* PLAYING */}
      {phase === 'playing' && currentQ && (
        <div
          className={`rounded-2xl border-2 bg-white p-5 shadow-sm transition-colors sm:p-7 dark:bg-slate-900 ${
            flash === 'ok'
              ? 'border-emerald-500'
              : flash === 'bad'
                ? 'border-rose-500'
                : 'border-stone-200 dark:border-slate-800'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className={`inline-flex items-center gap-1 ${timeLeft <= 10 ? 'text-rose-600 animate-pulse' : 'text-slate-700 dark:text-slate-200'}`}>
              <Timer className="h-4 w-4" /> {timeLeft}d
            </span>
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <Flame className="h-4 w-4" />
              {combo >= 5 ? '×3' : combo >= 3 ? '×2' : '×1'} ({combo})
            </span>
            <span className="text-indigo-700 dark:text-indigo-400">Skor: {score}</span>
          </div>

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${timeLeft <= 10 ? 'bg-rose-500' : 'bg-indigo-600'}`}
              style={{ width: `${(timeLeft / 60) * 100}%` }}
            />
          </div>

          <div className="mt-5 text-center">
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {DRILL_CATEGORY_LABELS[currentQ.category]} • {currentQ.hintId}
            </span>
            <div dir="rtl" className="font-arabic arabic-scalable mt-4 text-3xl font-bold leading-relaxed text-slate-900 sm:text-4xl dark:text-white">
              {currentQ.promptAr}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            {currentQ.options.map((opt, oi) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleAnswer(oi)}
                className="cursor-pointer rounded-2xl border-2 border-stone-200 bg-[#FAF9F6] px-2 py-3.5 font-arabic text-xl font-bold text-slate-900 transition-all hover:border-indigo-500 hover:bg-indigo-50/60 sm:text-2xl dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-indigo-500"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* DONE & DIAGNOSTIC REPORT */}
      {phase === 'done' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-200 bg-white p-5 text-center shadow-sm sm:p-6 dark:border-emerald-900 dark:bg-slate-900">
            <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Waktu Habis!
            </div>
            <div className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
              {score} Poin
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Benar: <strong>{correctCount}</strong> • Keliru: <strong>{mistakes.length}</strong> • Rekor {DRILL_CATEGORY_LABELS[category]}: <strong>{bestMap[category] ?? score}</strong>
            </p>
            <button
              type="button"
              onClick={startGame}
              className="cursor-pointer mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Main Lagi
            </button>
          </div>

          {mistakes.length > 0 ? (
            <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-sm sm:p-5 dark:border-amber-900/70 dark:bg-slate-900">
              <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-amber-900 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                Laporan Diagnosis Kesalahan ({mistakes.length})
              </h3>
              <div className="mt-3 space-y-2.5">
                {mistakes.slice(0, 8).map((m, i) => (
                  <div key={`${m.q.id}-${i}`} className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                    <div dir="rtl" className="font-arabic text-right text-lg font-bold text-slate-900 dark:text-white">
                      {m.q.promptAr}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-2 text-[11px] font-bold">
                      <span className="text-rose-700 dark:text-rose-400">
                        Jawabanmu: <span className="font-arabic text-sm">{m.chosen}</span>
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-400">
                        Seharusnya: <span className="font-arabic text-sm">{m.q.options[m.q.correctIndex]}</span>
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                      {m.q.diagnosisId}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-bold text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4" /> Sempurna! Nol kesalahan di ronde ini!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
