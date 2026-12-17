import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Puzzle } from 'lucide-react';
import type { SentenceBuilderTask } from '../types/nahwu';
import { speakArabic } from '../utils/arabic';

interface SentenceBuilderLabProps {
  task: SentenceBuilderTask;
  onSolved?: (taskId: string) => void;
}

export function SentenceBuilderLab({ task, onSolved }: SentenceBuilderLabProps) {
  const shuffledTokens = useMemo(() => {
    const arr = [...task.tokens];
    if (arr.length > 1) {
      const last = arr.pop()!;
      arr.unshift(last);
      if (arr.length > 2) {
        [arr[1], arr[arr.length - 1]] = [arr[arr.length - 1], arr[1]];
      }
    }
    return arr;
  }, [task.tokens]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');

  useEffect(() => {
    setSelectedIds([]);
    setChecked('idle');
  }, [task.id]);

  const availableTokens = shuffledTokens.filter(
    (t) => !selectedIds.includes(t.id)
  );
  const placedTokens = selectedIds
    .map((id) => task.tokens.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const handleAdd = (id: string) => {
    setSelectedIds((prev) => [...prev, id]);
    setChecked('idle');
  };

  const handleRemove = (id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    setChecked('idle');
  };

  const handleCheck = () => {
    const ok =
      selectedIds.length === task.correctOrder.length &&
      selectedIds.every((id, i) => id === task.correctOrder[i]);
    setChecked(ok ? 'correct' : 'wrong');
    if (ok) {
      onSolved?.(task.id);
      const sentence = placedTokens.map((t) => t.arabic).join(' ');
      speakArabic(sentence);
    }
  };

  const handleReset = () => {
    setSelectedIds([]);
    setChecked('idle');
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <Puzzle className="h-3.5 w-3.5" />
            Susun Kalimat Nahwu (Tarkib Builder)
          </span>
          <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
            {task.instructionId}
          </h3>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
            Target arti:{' '}
            <span className="font-semibold text-slate-900 dark:text-white">
              “{task.targetMeaningId}”
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Assembly Drop Zone (RTL) */}
      <div
        dir="rtl"
        className="min-h-[88px] rounded-2xl border-2 border-dashed border-indigo-200 bg-[#FAF9F6] p-4 dark:border-indigo-800 dark:bg-slate-950"
      >
        {placedTokens.length === 0 ? (
          <div
            dir="ltr"
            className="flex h-14 items-center justify-center text-center text-xs font-medium text-slate-400"
          >
            Klik kartu kata di bawah (berurutan dari kata pertama / kanan ke kiri) untuk menyusun kalimat...
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {placedTokens.map((tok, i) => (
              <button
                key={tok.id}
                type="button"
                onClick={() => handleRemove(tok.id)}
                className="cursor-pointer rounded-xl border-2 border-indigo-500 bg-indigo-600 px-4 py-2 text-white shadow-sm transition-colors hover:bg-indigo-700"
                title="Klik untuk melepas kata ini"
              >
                <span className="font-arabic block text-2xl font-bold">
                  {tok.arabic}
                </span>
                <span dir="ltr" className="block text-[10px] text-indigo-100">
                  #{i + 1} • klik lepas
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Available Word Bank */}
      <div className="mt-4 flex flex-wrap justify-center gap-2.5" dir="rtl">
        {availableTokens.map((tok) => (
          <button
            key={tok.id}
            type="button"
            onClick={() => handleAdd(tok.id)}
            className="cursor-pointer rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-slate-900 shadow-xs transition-all duration-150 hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-indigo-600 dark:hover:bg-indigo-950"
          >
            <span className="font-arabic block text-2xl font-bold">
              {tok.arabic}
            </span>
            <span dir="ltr" className="mt-0.5 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {tok.roleHint}
            </span>
          </button>
        ))}
      </div>

      {/* Action Button */}
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          disabled={placedTokens.length !== task.tokens.length}
          onClick={handleCheck}
          className="cursor-pointer rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-600"
        >
          Periksa Susunan Kalimat
        </button>
      </div>

      {checked !== 'idle' && (
        <div
          className={`mt-4 flex items-start gap-3 rounded-xl border p-4 text-sm ${
            checked === 'correct'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
          }`}
        >
          {checked === 'correct' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
          )}
          <div>
            <div className="font-bold">
              {checked === 'correct'
                ? 'Mumtaz! Susunan kalimat tepat (+25 XP)'
                : 'Urutan kata belum tepat — coba cek lagi posisi Fi’il/Mubtada’ dan keterangannya.'}
            </div>
            {checked === 'correct' && (
              <p className="mt-1 leading-relaxed">{task.explanationId}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
