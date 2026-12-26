import { useMemo, useState } from 'react';
import { Calculator, Volume2, ListOrdered } from 'lucide-react';
import { ADAD_NOUNS, generateArabicAdad, type AdadCase } from '../utils/adadEngine';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

const PRESETS = [1, 2, 3, 8, 11, 12, 15, 24, 99, 100, 300, 1447];

export function AdadCalculatorLab() {
  const [num, setNum] = useState(15);
  const [nounId, setNounId] = useState('kitab');
  const [irabCase, setIrabCase] = useState<AdadCase>('rafa');
  const canSpeak = useHasArabicAudio();

  const result = useMemo(
    () => generateArabicAdad(num, nounId, irabCase),
    [num, nounId, irabCase]
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
          <Calculator className="h-3 w-3" />
          Kalkulator & Simulator ‘Adad (1–9999)
        </span>
        <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Generator Otomatis Bilangan Arab + Langkah Kaidah
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-400">
              Angka (1 – 9999)
            </label>
            <input
              type="number"
              min={1}
              max={9999}
              value={num}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (!Number.isNaN(v)) setNum(Math.max(1, Math.min(9999, v)));
              }}
              aria-label="Masukkan angka 1 sampai 9999"
              className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-sm font-extrabold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-400">
              Benda (Ma’dud)
            </label>
            <select
              value={nounId}
              onChange={(e) => setNounId(e.target.value)}
              aria-label="Pilih benda Ma'dud"
              className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-xs font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {ADAD_NOUNS.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.labelId}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-400">
              Posisi I’rab Bilangan
            </label>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-stone-100 p-1 dark:bg-slate-800">
              {([
                { id: 'rafa', label: 'Rafa’' },
                { id: 'nashab', label: 'Nashab' },
                { id: 'jar', label: 'Jar' },
              ] as const).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setIrabCase(c.id)}
                  className={`cursor-pointer rounded-lg py-1.5 text-[11px] font-bold transition-colors ${
                    irabCase === c.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Preset Chips */}
        <div className="mt-3 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setNum(p)}
              className={`cursor-pointer shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                num === p
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Output Stage */}
      <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/40 p-5 shadow-sm sm:p-8 dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-sky-950/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-bold text-white">
            {result.categoryLabel}
          </span>
          {canSpeak && (
            <button
              type="button"
              onClick={() => speakArabic(result.arabicFull)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300"
            >
              <Volume2 className="h-3.5 w-3.5" /> Dengar Pelafalan
            </button>
          )}
        </div>

        <div
          dir="rtl"
          className="font-arabic arabic-scalable my-6 rounded-2xl border border-indigo-100 bg-white/90 px-4 py-6 text-center text-3xl font-bold leading-relaxed text-slate-900 sm:text-4xl dark:border-indigo-900/50 dark:bg-slate-950/80 dark:text-white"
        >
          {result.arabicFull}
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <ListOrdered className="h-3.5 w-3.5" />
            Langkah Kaidah Nahwu
          </div>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {result.ruleSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-xl bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            Hukum Tamyiz: {result.maDudRule}
          </div>
        </div>
      </div>
    </div>
  );
}
