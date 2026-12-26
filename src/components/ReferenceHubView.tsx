import { Suspense, lazy, useEffect, useState } from 'react';
import { Scale, BookA, BookOpen, Library, Feather, Network } from 'lucide-react';
import { KHILAF_ISSUES } from '../data/khilafIssues';
import { SHAMELA_NAHWU_BOOKS } from '../data/shamelaLibrary';
import type { PosterPayload } from '../utils/posterGenerator';

const KhilafArenaView = lazy(() =>
  import('./KhilafArenaView').then((m) => ({ default: m.KhilafArenaView }))
);
const MughniParticlesView = lazy(() =>
  import('./MughniParticlesView').then((m) => ({ default: m.MughniParticlesView }))
);
const AlfiyyahIndexView = lazy(() =>
  import('./AlfiyyahIndexView').then((m) => ({ default: m.AlfiyyahIndexView }))
);
const SyawahidBalaghahView = lazy(() =>
  import('./SyawahidBalaghahView').then((m) => ({ default: m.SyawahidBalaghahView }))
);
const NahwuMindmapView = lazy(() =>
  import('./NahwuMindmapView').then((m) => ({ default: m.NahwuMindmapView }))
);
const ShamelaLibraryView = lazy(() =>
  import('./ShamelaLibraryView').then((m) => ({ default: m.ShamelaLibraryView }))
);

export type ReferenceTabId = 'khilaf' | 'mughni' | 'alfiyyah' | 'syawahid' | 'mindmap' | 'library';

interface ReferenceHubViewProps {
  initialTab?: ReferenceTabId;
  targetKhilafId?: string | null;
  targetParticleId?: string | null;
  onEarnXp: (key: string, amount: number) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenPoster?: (payload: PosterPayload) => void;
}

export function ReferenceHubView({
  initialTab = 'khilaf',
  targetKhilafId,
  targetParticleId,
  onEarnXp,
  onOpenModule,
  onOpenPoster,
}: ReferenceHubViewProps) {
  const [tab, setTab] = useState<ReferenceTabId>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const items: { id: ReferenceTabId; label: string; icon: typeof Scale }[] = [
    { id: 'khilaf', label: `Khilaf (${KHILAF_ISSUES.length})`, icon: Scale },
    { id: 'mughni', label: 'Kamus Huruf', icon: BookA },
    { id: 'alfiyyah', label: 'Alfiyyah', icon: BookOpen },
    { id: 'syawahid', label: 'Syawahid Syair', icon: Feather },
    { id: 'mindmap', label: 'Mindmap (36)', icon: Network },
    { id: 'library', label: `Pustaka (${SHAMELA_NAHWU_BOOKS.length})`, icon: Library },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white/95 p-1.5 shadow-xs dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex gap-1 overflow-x-auto no-scrollbar lg:justify-center">
          {items.map((item) => {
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
        {tab === 'khilaf' && (
          <KhilafArenaView
            onEarnXp={onEarnXp}
            initialIssueId={targetKhilafId}
            onOpenPoster={onOpenPoster}
          />
        )}
        {tab === 'mughni' && (
          <MughniParticlesView onEarnXp={onEarnXp} initialParticleId={targetParticleId} />
        )}
        {tab === 'alfiyyah' && (
          <AlfiyyahIndexView
            onOpenModule={onOpenModule}
            onOpenPoster={onOpenPoster}
            onEarnXp={onEarnXp}
          />
        )}
        {tab === 'syawahid' && (
          <SyawahidBalaghahView onOpenModule={onOpenModule} onOpenPoster={onOpenPoster} />
        )}
        {tab === 'mindmap' && <NahwuMindmapView onOpenModule={onOpenModule} />}
        {tab === 'library' && <ShamelaLibraryView />}
      </Suspense>
    </div>
  );
}
