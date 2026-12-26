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
  GitFork,
  BookOpen,
  Columns2,
  Timer,
  Swords,
} from 'lucide-react';
import { ALL_MODULES } from '../data/curriculum';
import { JUZ_AMMA_IRAB } from '../data/juzAmmaIrab';
import type { LevelId } from '../types/nahwu';
import type { PosterPayload } from '../utils/posterGenerator';

const TapToIrabLab = lazy(() =>
  import('./TapToIrabLab').then((m) => ({ default: m.TapToIrabLab }))
);
const SoroganKitabLab = lazy(() =>
  import('./SoroganKitabLab').then((m) => ({ default: m.SoroganKitabLab }))
);
const AlMiftahWizardLab = lazy(() =>
  import('./AlMiftahWizardLab').then((m) => ({ default: m.AlMiftahWizardLab }))
);
const GradedStoryReaderLab = lazy(() =>
  import('./GradedStoryReaderLab').then((m) => ({ default: m.GradedStoryReaderLab }))
);
const DualPaneReaderLab = lazy(() =>
  import('./DualPaneReaderLab').then((m) => ({ default: m.DualPaneReaderLab }))
);
const SarfTashrifLab = lazy(() =>
  import('./SarfTashrifLab').then((m) => ({ default: m.SarfTashrifLab }))
);
const SpeedDrillLab = lazy(() =>
  import('./SpeedDrillLab').then((m) => ({ default: m.SpeedDrillLab }))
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
const DuelChallengeLab = lazy(() =>
  import('./DuelChallengeLab').then((m) => ({ default: m.DuelChallengeLab }))
);

export type StudioTabId =
  | 'irab'
  | 'sorogan'
  | 'almiftah'
  | 'stories'
  | 'dualpane'
  | 'tashrif'
  | 'speeddrill'
  | 'peeler'
  | 'detective'
  | 'adad'
  | 'qiraat'
  | 'free'
  | 'duel';

type StudioGroupId = 'kitab' | 'drill' | 'ai';

interface StudioHubViewProps {
  initialTab?: StudioTabId;
  initialIrabText?: string | null;
  incomingDuelCode?: string | null;
  onEarnXp: (key: string, amount: number) => void;
  onLookupWord?: (word: string) => void;
  onOpenPoster?: (payload: PosterPayload) => void;
}

const STUDIO_GROUPS: {
  id: StudioGroupId;
  label: string;
  tabs: { id: StudioTabId; label: string; icon: typeof MousePointerClick }[];
}[] = [
  {
    id: 'kitab',
    label: 'I’rab & Kitab',
    tabs: [
      { id: 'irab', label: 'Tap-to-I’rab', icon: MousePointerClick },
      { id: 'sorogan', label: 'Sorogan', icon: ScrollText },
      { id: 'almiftah', label: 'Al-Miftah', icon: GitFork },
      { id: 'stories', label: 'Cerita Klasik', icon: BookOpen },
      { id: 'dualpane', label: 'Dual-Pane', icon: Columns2 },
    ],
  },
  {
    id: 'drill',
    label: 'Sharf & Latihan',
    tabs: [
      { id: 'tashrif', label: 'Lab Tashrif', icon: Languages },
      { id: 'speeddrill', label: 'Speed 60d', icon: Timer },
      { id: 'peeler', label: 'Kupas Kata', icon: Layers },
      { id: 'detective', label: 'Detektif', icon: Bug },
      { id: 'adad', label: '‘Adad', icon: Calculator },
      { id: 'qiraat', label: 'Qira’at', icon: BookMarked },
    ],
  },
  {
    id: 'ai',
    label: 'AI, OCR & Duel',
    tabs: [
      { id: 'free', label: 'Bedah, AI & OCR', icon: Wand2 },
      { id: 'duel', label: 'Duel Teman', icon: Swords },
    ],
  },
];

function findGroupForTab(tabId: StudioTabId): StudioGroupId {
  for (const g of STUDIO_GROUPS) {
    if (g.tabs.some((t) => t.id === tabId)) return g.id;
  }
  return 'kitab';
}

export function StudioHubView({
  initialTab = 'irab',
  initialIrabText,
  incomingDuelCode,
  onEarnXp,
  onLookupWord,
  onOpenPoster,
}: StudioHubViewProps) {
  const [tab, setTab] = useState<StudioTabId>(initialTab);
  const [group, setGroup] = useState<StudioGroupId>(() => findGroupForTab(initialTab));
  const [sandboxFilter, setSandboxFilter] = useState<'juz-amma' | 'all' | LevelId>('juz-amma');

  useEffect(() => {
    setTab(initialTab);
    setGroup(findGroupForTab(initialTab));
  }, [initialTab]);

  const activeGroup = STUDIO_GROUPS.find((g) => g.id === group) ?? STUDIO_GROUPS[0];

  const irabSentences = useMemo(() => {
    if (sandboxFilter === 'juz-amma') return JUZ_AMMA_IRAB;
    if (sandboxFilter === 'all') return [...JUZ_AMMA_IRAB, ...ALL_MODULES.flatMap((m) => m.sentences)];
    return ALL_MODULES.filter((m) => m.level === sandboxFilter).flatMap((m) => m.sentences);
  }, [sandboxFilter]);

  return (
    <div className="space-y-3.5">
      {/* Compact 2-tier Studio Navigation */}
      <div className="space-y-2 rounded-2xl border border-stone-200 bg-white/95 p-2 shadow-xs dark:border-slate-800 dark:bg-slate-900/95">
        {/* Tier 1: 3 Category Pills */}
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-stone-100 p-1 dark:bg-slate-800">
          {STUDIO_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setGroup(g.id);
                if (!g.tabs.some((t) => t.id === tab)) {
                  setTab(g.tabs[0].id);
                }
              }}
              className={`cursor-pointer truncate rounded-lg px-2 py-1.5 text-[11px] font-extrabold transition-all sm:text-xs ${
                group === g.id
                  ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Tier 2: Labs inside Selected Group */}
        <div className="flex gap-1 overflow-x-auto no-scrollbar sm:justify-center">
          {activeGroup.tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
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
                Koleksi ({irabSentences.length} kalimat dengan Panah ‘Āmil → Ma‘mūl)
              </div>
              <div className="flex flex-wrap gap-1">
                {([
                  { id: 'juz-amma', label: 'Juz ‘Amma' },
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
              onLookupWord={onLookupWord}
              onOpenPoster={onOpenPoster}
            />
          </div>
        )}
        {tab === 'sorogan' && (
          <SoroganKitabLab onEarnXp={onEarnXp} onLookupWord={onLookupWord} />
        )}
        {tab === 'almiftah' && (
          <AlMiftahWizardLab onEarnXp={onEarnXp} onLookupWord={onLookupWord} />
        )}
        {tab === 'stories' && (
          <GradedStoryReaderLab onEarnXp={onEarnXp} onLookupWord={onLookupWord} />
        )}
        {tab === 'dualpane' && <DualPaneReaderLab onLookupWord={onLookupWord} />}
        {tab === 'tashrif' && <SarfTashrifLab onEarnXp={onEarnXp} />}
        {tab === 'speeddrill' && <SpeedDrillLab onEarnXp={onEarnXp} />}
        {tab === 'peeler' && <MorphologyPeelerLab />}
        {tab === 'detective' && <IrabDetectiveLab onEarnXp={onEarnXp} />}
        {tab === 'adad' && <AdadCalculatorLab />}
        {tab === 'qiraat' && <QiraatCompareLab />}
        {tab === 'free' && (
          <FreeIrabAnalyzer
            initialText={initialIrabText}
            onLookupWord={onLookupWord}
          />
        )}
        {tab === 'duel' && (
          <DuelChallengeLab
            incomingDuelCode={incomingDuelCode}
            onEarnXp={onEarnXp}
          />
        )}
      </Suspense>
    </div>
  );
}
