import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  MousePointerClick,
  ScrollText,
  Languages,
  Layers,
  Bug,
  Calculator,
  BookMarked,
  Wand2,
} from 'lucide-react';
import { ALL_MODULES } from '../data/curriculum';
import { JUZ_AMMA_IRAB } from '../data/juzAmmaIrab';
import type { LevelId } from '../types/nahwu';

const TapToIrabLab = lazy(() =>
  import('./TapToIrabLab').then((m) => ({ default: m.TapToIrabLab }))
);
const SoroganKitabLab = lazy(() =>
  import('./SoroganKitabLab').then((m) => ({ default: m.SoroganKitabLab }))
);
const SarfTashrifLab = lazy(() =>
  import('./SarfTashrifLab').then((m) => ({ default: m.SarfTashrifLab }))
);
const MorphologyPeelerLab = lazy(() =>
  import('./MorphologyPeelerLab').then((m) => ({ default: m.MorphologyPeelerLab }))
);
const IrabDetectiveLab = lazy(() =>
  import('./IrabDetectiveLab').then((m) => ({ default: m.IrabDetectiveLab }))
);
const AdadCalculatorLab = lazy(() =>
  import('./AdadCalculatorLab').then((m) => ({ default: m.AdadCalculatorLab }))
);
const QiraatCompareLab = lazy(() =>
  import('./QiraatCompareLab').then((m) => ({ default: m.QiraatCompareLab }))
);
const FreeIrabAnalyzer = lazy(() =>
  import('./FreeIrabAnalyzer').then((m) => ({ default: m.FreeIrabAnalyzer }))
);

export type StudioTabId =
  | 'irab'
  | 'sorogan'
  | 'tashrif'
  | 'peeler'
  | 'detective'
  | 'adad'
  | 'qiraat'
  | 'free';

interface StudioHubViewProps {
  initialTab?: StudioTabId;
  onEarnXp: (key: string, amount: number) => void;
}

const STUDIO_TABS: { id: StudioTabId; label: string; icon: typeof MousePointerClick }[] = [
  { id: 'irab', label: 'Tap-to-I’rab', icon: MousePointerClick },
  { id: 'sorogan', label: 'Sorogan Kitab', icon: ScrollText },
  { id: 'tashrif', label: 'Lab Tashrif', icon: Languages },
  { id: 'peeler', label: 'Kupas Kata', icon: Layers },
  { id: 'detective', label: 'Detektif I’rab', icon: Bug },
  { id: 'adad', label: 'Kalkulator ‘Adad', icon: Calculator },
  { id: 'qiraat', label: 'Qira’at', icon: BookMarked },
  { id: 'free', label: 'Bedah Bebas', icon: Wand2 },
];

export function StudioHubView({ initialTab = 'irab', onEarnXp }: StudioHubViewProps) {
  const [tab, setTab] = useState<StudioTabId>(initialTab);
  const [sandboxFilter, setSandboxFilter] = useState<'juz-amma' | 'all' | LevelId>('juz-amma');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const irabSentences = useMemo(() => {
    if (sandboxFilter === 'juz-amma') return JUZ_AMMA_IRAB;
    if (sandboxFilter === 'all') return [...JUZ_AMMA_IRAB, ...ALL_MODULES.flatMap((m) => m.sentences)];
    return ALL_MODULES.filter((m) => m.level === sandboxFilter).flatMap((m) => m.sentences);
  }, [sandboxFilter]);

  return (
    <div className="space-y-4">
      {/* Sleek scrollable tool switcher bar */}
      <div className="rounded-2xl border border-stone-200 bg-white/95 p-1.5 shadow-xs dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex gap-1 overflow-x-auto no-scrollbar lg:justify-center">
          {STUDIO_TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-64 animate-pulse rounded-3xl bg-stone-200/70 dark:bg-slate-800/70" />
        }
      >
        {tab === 'irab' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Koleksi Kalimat ({irabSentences.length} contoh dengan Panah ‘Āmil → Ma‘mūl)
              </div>
              <div className="flex flex-wrap gap-1">
                {([
                  { id: 'juz-amma', label: 'Juz ‘Amma & Fatihah' },
                  { id: 'all', label: 'Semua' },
                  { id: 1, label: 'L1' },
                  { id: 2, label: 'L2' },
                  { id: 3, label: 'L3' },
                ] as const).map((f) => (
                  <button
                    key={String(f.id)}
                    type="button"
                    onClick={() => setSandboxFilter(f.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                      sandboxFilter === f.id
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-stone-200 bg-[#FAF9F6] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <TapToIrabLab
              key={String(sandboxFilter)}
              sentences={irabSentences}
              onInteract={() => onEarnXp('studio-irab-visit', 10)}
            />
          </div>
        )}
        {tab === 'sorogan' && <SoroganKitabLab onEarnXp={onEarnXp} />}
        {tab === 'tashrif' && <SarfTashrifLab onEarnXp={onEarnXp} />}
        {tab === 'peeler' && <MorphologyPeelerLab />}
        {tab === 'detective' && <IrabDetectiveLab onEarnXp={onEarnXp} />}
        {tab === 'adad' && <AdadCalculatorLab />}
        {tab === 'qiraat' && <QiraatCompareLab />}
        {tab === 'free' && <FreeIrabAnalyzer />}
      </Suspense>
    </div>
  );
}
