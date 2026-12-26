import { useState } from 'react';
import {
  BookA,
  CheckCircle2,
  GitFork,
  RotateCcw,
  Volume2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { AL_MIFTAH_CASES } from '../data/alMiftahCases';
import type { LevelId } from '../types/nahwu';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

interface AlMiftahWizardLabProps {
  onEarnXp: (key: string, amount: number) => void;
  onLookupWord?: (word: string) => void;
}

export function AlMiftahWizardLab({ onEarnXp, onLookupWord }: AlMiftahWizardLabProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | LevelId>('all');
  const [caseIdx, setCaseIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const canSpeak = useHasArabicAudio();

  const pool =
    levelFilter === 'all'
      ? AL_MIFTAH_CASES
      : AL_MIFTAH_CASES.filter((c) => c.level === levelFilter);
  const active = pool[caseIdx] ?? pool[0];
  const isSolved = completedIds.includes(active.id);
  const step = active.steps[stepIdx];

  const selectCase = (idx: number) => {
    setCaseIdx(idx);
    setStepIdx(0);
    setFeedback(null);
  };

  const handleOption = (isCorrect: boolean, text: string) => {
    setFeedback({ ok: isCorrect, text });
    if (isCorrect) {
      if (stepIdx < active.steps.length - 1) {
        setTimeout(() => {
          setStepIdx((s) => s + 1);
          setFeedback(null);
        }, 550);
      } else {
        setCompletedIds((prev) => (prev.includes(active.id) ? prev : [...prev, active.id]));
        onEarnXp(`almiftah-${active.id}`, 15);
        speakArabic(active.fullVocalized);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              <GitFork className="h-3 w-3" />
              Wizard Al-Miftah & Amtsilati (5 Langkah)
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              Alur Berpikir Membaca Kitab Gundul
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Berhenti menebak harakat! Jawab 5 pertanyaan berurutan untuk menemukan tanda akhir yang sahih.
            </p>
          </div>
          <div className="flex gap-1">
            {(['all', 1, 2, 3] as const).map((lv) => (
              <button
                key={String(lv)}
                type="button"
                onClick={() => {
                  setLevelFilter(lv);
                  setCaseIdx(0);
                  setStepIdx(0);
                  setFeedback(null);
                }}
                className={`cursor-pointer rounded-xl border px-2.5 py-1 text-[11px] font-bold ${
                  levelFilter === lv
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {lv === 'all' ? 'Semua' : `L${lv}`}
              </button>
            ))}
          </div>
        </div>

        {/* Case Selector Strip */}
        <div className="mt-3.5 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {pool.map((c, i) => {
            const done = completedIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCase(i)}
                className={`cursor-pointer inline-flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap transition-colors ${
                  i === caseIdx
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : done
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {done && <CheckCircle2 className="h-3 w-3" />}
                L{c.level}.{i + 1} {c.titleId}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Sentence + Flowchart Stage */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <span>{active.sourceBook} • {completedIds.length}/{AL_MIFTAH_CASES.length} tuntas</span>
          <button
            type="button"
            onClick={() => {
              setStepIdx(0);
              setFeedback(null);
            }}
            className="cursor-pointer inline-flex items-center gap-1 text-slate-500 hover:text-indigo-600"
          >
            <RotateCcw className="h-3 w-3" /> Ulangi
          </button>
        </div>

        {/* Highlighted Gundul Sentence */}
        <div
          dir="rtl"
          className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-6 text-center dark:border-slate-800 dark:bg-slate-950"
        >
          {active.beforeGundul && (
            <span className="font-arabic arabic-scalable text-2xl font-bold text-slate-800 sm:text-3xl dark:text-slate-200">
              {active.beforeGundul}
            </span>
          )}
          <span
            className={`font-arabic arabic-scalable rounded-xl border-2 px-3 py-1 text-2xl font-bold sm:text-3xl ${
              isSolved
                ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'border-dashed border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
            }`}
          >
            {isSolved ? active.targetVocalized : active.targetGundul}
          </span>
          {active.afterGundul && (
            <span className="font-arabic arabic-scalable text-2xl font-bold text-slate-800 sm:text-3xl dark:text-slate-200">
              {active.afterGundul}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-center text-xs italic text-slate-600 dark:text-slate-300">
          “{active.translationId}”
        </p>

        {/* Compact 5-Node Stepper */}
        <div className="mt-4 flex items-center justify-center gap-1.5 sm:gap-2">
          {['Jenis', 'Bentuk', 'Hukum', '‘Āmil', 'Harakat'].map((label, i) => {
            const done = isSolved || i < stepIdx;
            const current = !isSolved && i === stepIdx;
            return (
              <div key={label} className="flex items-center gap-1">
                <div
                  className={`flex h-7 items-center gap-1 rounded-full px-2.5 text-[10px] font-extrabold sm:text-[11px] ${
                    done
                      ? 'bg-emerald-600 text-white'
                      : current
                        ? 'bg-indigo-600 text-white ring-2 ring-indigo-300'
                        : 'bg-stone-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                  }`}
                >
                  <span>{i + 1}</span>
                  <span className="hidden sm:inline">{label}</span>
                </div>
                {i < 4 && (
                  <span className={`h-0.5 w-2.5 sm:w-4 ${done ? 'bg-emerald-500' : 'bg-stone-200 dark:bg-slate-700'}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Active Step OR Completed Result */}
        {!isSolved ? (
          <div className="mt-5 space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {step.promptId}
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {step.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleOption(opt.isCorrect, opt.feedbackId)}
                  className="cursor-pointer rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-left text-xs font-bold text-slate-800 transition-colors hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-600"
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {feedback && (
              <div
                className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
                  feedback.ok
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                    : 'bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                }`}
              >
                {feedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Deduksi Selesai! (+15 XP)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {canSpeak && (
                  <button
                    type="button"
                    onClick={() => speakArabic(active.fullVocalized)}
                    className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-800"
                  >
                    <Volume2 className="h-3 w-3" /> Dengar
                  </button>
                )}
                {onLookupWord && (
                  <button
                    type="button"
                    onClick={() => onLookupWord(active.targetVocalized)}
                    className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200 dark:bg-slate-900 dark:text-amber-300 dark:ring-amber-800"
                  >
                    <BookA className="h-3 w-3" /> Akar Kata
                  </button>
                )}
              </div>
            </div>
            <div dir="rtl" className="font-arabic text-xl font-bold text-slate-900 dark:text-white">
              {active.fullVocalized}
            </div>
            <div dir="rtl" className="font-arabic text-base font-bold text-indigo-900 dark:text-indigo-300">
              {active.irabSummaryAr}
            </div>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {active.irabSummaryId}
            </p>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => selectCase((caseIdx + 1) % pool.length)}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Kasus Berikutnya <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
