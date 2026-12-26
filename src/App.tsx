import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Library,
  Sparkles,
  Trophy,
  CheckCircle2,
  ArrowRight,
  Layers,
  MousePointerClick,
  GitBranch,
  Flame,
  GraduationCap,
  Scale,
  Search,
  Moon,
  Sun,
  Type,
  Brain,
  BookA,
} from 'lucide-react';
import { LEVELS, SHAMELA_NAHWU_BOOKS } from './data/shamelaLibrary';
import { ALL_MODULES, getModulesByLevel } from './data/curriculum';
import { KHILAF_ISSUES } from './data/khilafIssues';
import { MUGHNI_PARTICLES } from './data/mughniParticles';
import type { LevelId } from './types/nahwu';

const ModuleWorkspace = lazy(() =>
  import('./components/ModuleWorkspace').then((m) => ({ default: m.ModuleWorkspace }))
);
const ShamelaLibraryView = lazy(() =>
  import('./components/ShamelaLibraryView').then((m) => ({ default: m.ShamelaLibraryView }))
);
const TapToIrabLab = lazy(() =>
  import('./components/TapToIrabLab').then((m) => ({ default: m.TapToIrabLab }))
);
const KhilafArenaView = lazy(() =>
  import('./components/KhilafArenaView').then((m) => ({ default: m.KhilafArenaView }))
);
const MughniParticlesView = lazy(() =>
  import('./components/MughniParticlesView').then((m) => ({ default: m.MughniParticlesView }))
);
const FlashcardDrillView = lazy(() =>
  import('./components/FlashcardDrillView').then((m) => ({ default: m.FlashcardDrillView }))
);
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);

type MainPage = 'curriculum' | 'khilaf' | 'mughni' | 'flashcards' | 'sandbox' | 'library';
type ArabicScale = 'md' | 'lg' | 'xl';

interface ProgressState {
  xp: number;
  completedModules: string[];
  earnedKeys: string[];
}

const STORAGE_KEY = 'nahwu-lab-progress-v1';
const THEME_KEY = 'nahwu-lab-theme';
const SCALE_KEY = 'nahwu-lab-arabic-scale';

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { xp: 0, completedModules: [], earnedKeys: [] };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      completedModules: Array.isArray(parsed.completedModules)
        ? parsed.completedModules
        : [],
      earnedKeys: Array.isArray(parsed.earnedKeys) ? parsed.earnedKeys : [],
    };
  } catch {
    return { xp: 0, completedModules: [], earnedKeys: [] };
  }
}

function ViewSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-36 rounded-3xl bg-stone-200/80 dark:bg-slate-800/80" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-48 rounded-2xl bg-stone-200/70 dark:bg-slate-800/60" />
        <div className="h-48 rounded-2xl bg-stone-200/70 dark:bg-slate-800/60" />
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<MainPage>('curriculum');
  const [selectedLevel, setSelectedLevel] = useState<LevelId>(1);
  const [chapterQuery, setChapterQuery] = useState('');
  const [sandboxLevel, setSandboxLevel] = useState<LevelId | 'all'>('all');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [targetKhilafId, setTargetKhilafId] = useState<string | null>(null);
  const [targetParticleId, setTargetParticleId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [arabicScale, setArabicScale] = useState<ArabicScale>(() => {
    try {
      const s = localStorage.getItem(SCALE_KEY);
      return s === 'lg' || s === 'xl' ? s : 'md';
    } catch {
      return 'md';
    }
  });

  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-arabic-scale', arabicScale);
    try {
      localStorage.setItem(SCALE_KEY, arabicScale);
    } catch {
      // Ignore storage errors
    }
  }, [arabicScale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const cycleArabicScale = () => {
    setArabicScale((prev) => (prev === 'md' ? 'lg' : prev === 'lg' ? 'xl' : 'md'));
  };

  const activeModule = useMemo(
    () => ALL_MODULES.find((m) => m.id === activeModuleId) ?? null,
    [activeModuleId]
  );

  const levelModules = useMemo(() => {
    const q = chapterQuery.trim().toLowerCase();
    if (q) {
      return ALL_MODULES.filter(
        (m) =>
          m.titleId.toLowerCase().includes(q) ||
          m.titleAr.includes(chapterQuery.trim()) ||
          m.subtitleId.toLowerCase().includes(q) ||
          (m.audahChapterLabel?.toLowerCase().includes(q) ?? false)
      );
    }
    return getModulesByLevel(selectedLevel);
  }, [selectedLevel, chapterQuery]);

  const allSentences = useMemo(
    () => ALL_MODULES.flatMap((m) => m.sentences),
    []
  );

  const filteredSandboxSentences = useMemo(() => {
    if (sandboxLevel === 'all') return allSentences;
    return ALL_MODULES.filter((m) => m.level === sandboxLevel).flatMap(
      (m) => m.sentences
    );
  }, [sandboxLevel, allSentences]);

  const totalMughniMeanings = useMemo(
    () => MUGHNI_PARTICLES.reduce((sum, p) => sum + p.types.length, 0),
    []
  );

  const handleEarnXp = (key: string, amount: number) => {
    setProgress((prev) => {
      if (prev.earnedKeys.includes(key)) return prev;
      return {
        ...prev,
        xp: prev.xp + amount,
        earnedKeys: [...prev.earnedKeys, key],
      };
    });
  };

  const handleCompleteModule = (moduleId: string, xpReward: number) => {
    setProgress((prev) => {
      if (prev.completedModules.includes(moduleId)) return prev;
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedModules: [...prev.completedModules, moduleId],
      };
    });
  };

  const handleNextModule = () => {
    if (!activeModule) return;
    const idx = ALL_MODULES.findIndex((m) => m.id === activeModule.id);
    if (idx >= 0 && idx + 1 < ALL_MODULES.length) {
      const next = ALL_MODULES[idx + 1];
      setSelectedLevel(next.level);
      setActiveModuleId(next.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveModuleId(null);
    }
  };

  const navigateTo = (target: MainPage) => {
    setPage(target);
    setActiveModuleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completionPercent = Math.round(
    (progress.completedModules.length / ALL_MODULES.length) * 100
  );

  const levelAccentMap = {
    emerald: {
      activeTab:
        'border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-200/70 dark:shadow-emerald-950/60',
      inactiveTab:
        'border-stone-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-800',
      badge:
        'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      cta: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    },
    indigo: {
      activeTab:
        'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200/70 dark:shadow-indigo-950/60',
      inactiveTab:
        'border-stone-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-800',
      badge:
        'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
      cta: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    },
    amber: {
      activeTab:
        'border-amber-600 bg-amber-600 text-white shadow-md shadow-amber-200/70 dark:shadow-amber-950/60',
      inactiveTab:
        'border-stone-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-amber-800',
      badge:
        'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
      cta: 'bg-amber-600 hover:bg-amber-700 text-white',
    },
  };

  const currentLevelInfo =
    LEVELS.find((l) => l.id === selectedLevel) ?? LEVELS[0];

  const desktopNavItems: {
    id: MainPage;
    label: string;
    icon: typeof Layers;
  }[] = [
    { id: 'curriculum', label: `Bab (${ALL_MODULES.length})`, icon: Layers },
    { id: 'khilaf', label: `Khilaf (${KHILAF_ISSUES.length})`, icon: Scale },
    { id: 'mughni', label: 'Kamus Huruf', icon: BookA },
    { id: 'flashcards', label: 'Flashcard', icon: Brain },
    { id: 'sandbox', label: 'Lab I’rab', icon: MousePointerClick },
    { id: 'library', label: `Kitab (${SHAMELA_NAHWU_BOOKS.length})`, icon: Library },
  ];

  const mobileBottomItems: {
    id: MainPage;
    label: string;
    icon: typeof Layers;
  }[] = [
    { id: 'curriculum', label: '36 Bab', icon: Layers },
    { id: 'khilaf', label: 'Khilaf', icon: Scale },
    { id: 'mughni', label: 'Huruf', icon: BookA },
    { id: 'flashcards', label: 'Kartu', icon: Brain },
    { id: 'library', label: '84 Kitab', icon: Library },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F4] bg-parchment-grid text-slate-900 transition-colors duration-200 dark:bg-[#090D16] dark:text-slate-100">
      {/* Floating Top Navbar */}
      <header className="sticky top-2.5 z-40 mx-auto max-w-[1200px] px-3 sm:px-6">
        <nav className="flex items-center justify-between gap-2 rounded-2xl border border-stone-200/90 bg-white/95 px-3 py-2.5 shadow-sm backdrop-blur-md sm:px-4 sm:py-3 dark:border-slate-800 dark:bg-slate-900/95">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigateTo('curriculum')}
            className="cursor-pointer flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm sm:h-10 sm:w-10">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base dark:text-white">
                  Nahwu Lab
                </span>
                <span
                  dir="rtl"
                  className="font-arabic hidden rounded-md bg-indigo-50 px-1.5 py-0.5 text-sm font-bold leading-none text-indigo-700 sm:inline dark:bg-indigo-950 dark:text-indigo-300"
                >
                  مختبر النحو
                </span>
              </div>
              <p className="hidden whitespace-nowrap text-[11px] font-medium text-slate-500 xl:block dark:text-slate-400">
                {ALL_MODULES.length} Bab • {KHILAF_ISSUES.length} Khilaf • {SHAMELA_NAHWU_BOOKS.length} Kitab
              </p>
            </div>
          </button>

          {/* Desktop Nav Switcher (1280px+) */}
          <div className="hidden shrink-0 items-center gap-1 rounded-xl bg-stone-100/90 p-1 xl:flex dark:bg-slate-800/90">
            {desktopNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = page === item.id && !activeModule;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all duration-150 ${
                    isActive
                      ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Utility Controls: Search, Font Size, Dark Mode, XP */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari global (Ctrl+K)"
              title="Pencarian Global (Ctrl+K)"
              className="cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-600"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Cari</span>
              <kbd className="hidden whitespace-nowrap rounded bg-white px-1.5 py-0.5 text-[10px] font-bold leading-none text-slate-400 ring-1 ring-stone-200 xl:inline-block dark:bg-slate-900 dark:ring-slate-700">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={cycleArabicScale}
              aria-label="Ubah ukuran font Arab"
              title={`Ukuran huruf Arab: ${arabicScale.toUpperCase()} (klik untuk ubah)`}
              className="cursor-pointer inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Type className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span className="text-[11px]">
                {arabicScale === 'md' ? 'A' : arabicScale === 'lg' ? 'A+' : 'A++'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
              title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
              className="cursor-pointer inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 transition-colors hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <div className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-extrabold text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              <Flame className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{progress.xp}</span>
            </div>
          </div>
        </nav>

        {/* Tablet & Small Laptop Nav Strip (md to xl) */}
        <div className="mt-2 hidden items-center justify-center gap-1 rounded-2xl border border-stone-200/90 bg-white/95 p-1.5 shadow-xs backdrop-blur-md md:flex xl:hidden dark:border-slate-800 dark:bg-slate-900/95">
          {desktopNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = page === item.id && !activeModule;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-3.5 pt-5 pb-24 sm:px-6 md:pt-6 md:pb-16">
        <Suspense fallback={<ViewSkeleton />}>
          {activeModule ? (
            <ModuleWorkspace
              key={activeModule.id}
              module={activeModule}
              isCompleted={progress.completedModules.includes(activeModule.id)}
              onBack={() => setActiveModuleId(null)}
              onEarnXp={handleEarnXp}
              onCompleteModule={handleCompleteModule}
              onNextModule={handleNextModule}
              onOpenKhilafArena={() => {
                setActiveModuleId(null);
                setPage('khilaf');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : page === 'khilaf' ? (
            <KhilafArenaView
              onEarnXp={handleEarnXp}
              initialIssueId={targetKhilafId}
            />
          ) : page === 'mughni' ? (
            <MughniParticlesView
              onEarnXp={handleEarnXp}
              initialParticleId={targetParticleId}
            />
          ) : page === 'flashcards' ? (
            <FlashcardDrillView onEarnXp={handleEarnXp} />
          ) : page === 'library' ? (
            <ShamelaLibraryView />
          ) : page === 'sandbox' ? (
            <div className="space-y-6">
              <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Laboratorium Bebas — {allSentences.length} Contoh Kalimat Kitab & Al-Qur’an
                    </span>
                    <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                      Lab Bedah I’rab Interaktif (Tap-to-I’rab)
                    </h1>
                    <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                      Pilih level kesulitan, aktifkan{' '}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Mode Kitab Gundul
                      </span>
                      , lalu klik kata mana saja untuk membedah jabatan Nahwu, tanda
                      I’rab, dan ‘Amil-nya.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(['all', 1, 2, 3] as const).map((lvl) => (
                      <button
                        key={String(lvl)}
                        type="button"
                        onClick={() => setSandboxLevel(lvl)}
                        className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                          sandboxLevel === lvl
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:bg-indigo-50/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {lvl === 'all' ? 'Semua Level' : `Level ${lvl}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <TapToIrabLab
                key={String(sandboxLevel)}
                sentences={filteredSandboxSentences}
                onInteract={() => handleEarnXp('sandbox-visit', 15)}
              />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Hero Section */}
              <section className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-9 dark:border-slate-800 dark:bg-slate-900">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-800 sm:text-xs dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      Ensiklopedia Nahwu Utuh • {ALL_MODULES.length} Bab Audah • {SHAMELA_NAHWU_BOOKS.length} Kitab Syamilah
                    </div>

                    <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                      Belajar Seluruh Ilmu Nahwu Jadi{' '}
                      <span className="text-indigo-600 dark:text-indigo-400">
                        Bisa Dipencet
                      </span>
                      , Super Lengkap, & Tuntas Sampai Khilaf Mazhab.
                    </h1>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      Menghimpun{' '}
                      <span className="font-bold text-slate-900 dark:text-white">
                        {ALL_MODULES.length} bab ensiklopedis
                      </span>{' '}
                      dari{' '}
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Audah al-Masalik, Al-Ajurrumiyyah, Qatr an-Nada, Alfiyyah, Mughni al-Labib ({totalMughniMeanings} makna huruf), Al-Kitab Sibawayh, dan {KHILAF_ISSUES.length} debat Al-Inshaf
                      </span>{' '}
                      — lengkap dengan matriks syarat, nash verbatim Syamilah, dialek Arab, tips kitab gundul, Tap-to-I’rab, dan Flashcard!
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveModuleId(ALL_MODULES[0].id)}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
                      >
                        Mulai dari Bab 1.1
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('mughni')}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-950 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                      >
                        <BookA className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                        Kamus Huruf ({totalMughniMeanings})
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('khilaf')}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-950 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
                      >
                        <Scale className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                        Khilaf ({KHILAF_ISSUES.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('sandbox')}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <MousePointerClick className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                        Lab Tap-to-I’rab
                      </button>
                    </div>
                  </div>

                  {/* Right: Quick Interactive Preview & Progress Card */}
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5 dark:border-slate-800 dark:bg-slate-950/80">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Progres Kurikulum Anda
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-700 dark:text-indigo-400">
                          <Trophy className="h-3.5 w-3.5" />
                          {completionPercent}% ({progress.completedModules.length}/{ALL_MODULES.length})
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${completionPercent}%` }}
                        />
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            <GitBranch className="h-3.5 w-3.5 text-emerald-600" />
                            Bab Ensiklopedis
                          </div>
                          <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                            {ALL_MODULES.length} Modul
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            100% Lengkap Lintas Kitab
                          </div>
                        </div>

                        <div className="rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            <Scale className="h-3.5 w-3.5 text-amber-600" />
                            Khilaf & Mughni
                          </div>
                          <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                            {KHILAF_ISSUES.length} + {totalMughniMeanings}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            Debat & Fungsi Partikel
                          </div>
                        </div>
                      </div>

                      <div
                        dir="rtl"
                        className="font-arabic arabic-scalable mt-4 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-center text-lg font-bold text-indigo-950 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200"
                      >
                        كَلَامُنَا لَفْظٌ مُفِيدٌ كَاسْتَقِمْ ۞ وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ الْكَلِمْ
                      </div>
                      <p className="mt-1.5 text-center text-[11px] text-slate-500 dark:text-slate-400">
                        Tiap bab memuat Matriks Kaidah, Nash Verbatim, Tap-to-I’rab, Harakat, Pohon & Kuis
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 3-Level Pathway Selector */}
              <section className="space-y-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                      Peta Bab Nahwu Lengkap (3 Level — {ALL_MODULES.length} Bab)
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Pilih tingkatan atau ketik nama bab apa saja dari Audah al-Masalik untuk langsung belajar.
                    </p>
                  </div>

                  {/* Quick Search Across All 36 Chapters */}
                  <div className="relative w-full sm:w-80">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={chapterQuery}
                      onChange={(e) => setChapterQuery(e.target.value)}
                      placeholder="Cari bab (misal: Istitsna, Tarkhim, ‘Adad, Lawla)..."
                      aria-label="Cari bab Nahwu"
                      className="w-full rounded-xl border border-stone-300 bg-white py-2 pr-4 pl-10 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                {!chapterQuery.trim() && (
                  <div className="grid gap-3 md:grid-cols-3">
                    {LEVELS.map((lvl) => {
                      const accent = levelAccentMap[lvl.accentColor];
                      const isSelected = selectedLevel === lvl.id;
                      const mods = getModulesByLevel(lvl.id);
                      const doneCount = mods.filter((m) =>
                        progress.completedModules.includes(m.id)
                      ).length;

                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setSelectedLevel(lvl.id)}
                          className={`cursor-pointer rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                            isSelected ? accent.activeTab : accent.inactiveTab
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {lvl.code}
                            </span>
                            <span
                              dir="rtl"
                              className={`font-arabic text-lg font-bold ${
                                isSelected
                                  ? 'text-white/95'
                                  : 'text-slate-700 dark:text-slate-200'
                              }`}
                            >
                              {lvl.nameAr}
                            </span>
                          </div>

                          <div className="mt-2.5 text-lg font-extrabold">
                            {lvl.nameId}
                          </div>
                          <p
                            className={`mt-1 text-xs leading-relaxed ${
                              isSelected
                                ? 'text-white/90'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {lvl.taglineId}
                          </p>

                          <div
                            className={`mt-4 flex items-center justify-between border-t pt-3 text-xs font-bold ${
                              isSelected
                                ? 'border-white/20 text-white'
                                : 'border-stone-100 text-slate-500 dark:border-slate-800 dark:text-slate-400'
                            }`}
                          >
                            <span>
                              {doneCount}/{mods.length} Bab Selesai
                            </span>
                            <span>
                              {
                                SHAMELA_NAHWU_BOOKS.filter(
                                  (b) => b.level === lvl.id
                                ).length
                              }{' '}
                              Kitab
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Selected Level Overview & Module Cards */}
                <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                  {chapterQuery.trim() ? (
                    <div className="flex items-center justify-between border-b border-stone-100 pb-4 dark:border-slate-800">
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        Hasil pencarian “{chapterQuery}”: {levelModules.length} bab ditemukan
                      </span>
                      <button
                        type="button"
                        onClick={() => setChapterQuery('')}
                        className="cursor-pointer text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Reset Pencarian
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5 dark:border-slate-800">
                      <div className="max-w-2xl">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                            levelAccentMap[currentLevelInfo.accentColor].badge
                          }`}
                        >
                          {currentLevelInfo.code} • {currentLevelInfo.nameId}
                        </span>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {currentLevelInfo.descriptionId}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {currentLevelInfo.mainBooks.map((bookName) => (
                          <span
                            key={bookName}
                            className="rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-stone-200 dark:bg-slate-950 dark:text-slate-300 dark:ring-slate-800"
                          >
                            {bookName}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {levelModules.map((mod) => {
                      const done = progress.completedModules.includes(mod.id);
                      const modAccent =
                        mod.level === 1
                          ? levelAccentMap.emerald
                          : mod.level === 2
                            ? levelAccentMap.indigo
                            : levelAccentMap.amber;
                      return (
                        <div
                          key={mod.id}
                          className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5 transition-all duration-200 hover:border-indigo-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-700 dark:hover:bg-slate-900"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-slate-700 ring-1 ring-stone-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700">
                                  Bab {mod.level}.{mod.order}
                                </span>
                                <span className="rounded-lg bg-indigo-50 px-2 py-1 text-[10px] font-bold text-indigo-800 ring-1 ring-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:ring-indigo-800">
                                  Ensiklopedis
                                </span>
                                {mod.khilafNote && (
                                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800">
                                    <Scale className="h-3 w-3" />
                                    Khilaf
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                                  +{mod.xpReward} XP
                                </span>
                                {done && (
                                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                )}
                              </div>
                            </div>

                            <div
                              dir="rtl"
                              className="font-arabic mt-3 text-right text-2xl font-bold text-indigo-900 dark:text-indigo-300"
                            >
                              {mod.titleAr}
                            </div>
                            <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
                              {mod.titleId}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {mod.subtitleId}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              <span className="rounded-md bg-white px-2 py-0.5 ring-1 ring-stone-200 dark:bg-slate-900 dark:ring-slate-800">
                                Sumber: {mod.keyMatanSource.bookTitleId}
                              </span>
                              <span className="rounded-md bg-white px-2 py-0.5 ring-1 ring-stone-200 dark:bg-slate-900 dark:ring-slate-800">
                                Matriks • Verbatim • Lab I’rab
                              </span>
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-stone-200/70 pt-3.5 dark:border-slate-800">
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              ~{mod.estimatedMinutes} menit
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveModuleId(mod.id);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-xs transition-colors ${modAccent.cta}`}
                            >
                              {done ? 'Pelajari Ulang' : 'Buka Bab Lengkap'}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>
          )}
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-6 pb-24 text-center text-xs text-slate-500 md:pb-6 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-semibold text-slate-700 dark:text-slate-200">
            Nahwu Lab — {ALL_MODULES.length} Bab Audah al-Masalik • {KHILAF_ISSUES.length} Khilaf Al-Inshaf • {totalMughniMeanings} Makna Huruf Mughni • {SHAMELA_NAHWU_BOOKS.length} Kitab Syamilah
          </p>
          <p className="mt-1">
            Seluruh kutipan matan, matriks kaidah, khilaf Bashrah-Kufah, dan rujukan halaman ditautkan langsung ke{' '}
            <a
              href="https://shamela.ws"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Maktabah Syamilah (shamela.ws)
            </a>{' '}
            dan analisis I’rab Al-Qur’an terverifikasi.
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 px-2 py-1.5 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-900/95"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {mobileBottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = page === item.id && !activeModule;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`cursor-pointer flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-bold transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Global Search Modal */}
      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelectModule={(modId) => {
              const found = ALL_MODULES.find((m) => m.id === modId);
              if (found) setSelectedLevel(found.level);
              setActiveModuleId(modId);
              setPage('curriculum');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectKhilaf={(khId) => {
              setTargetKhilafId(khId);
              setActiveModuleId(null);
              setPage('khilaf');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectParticle={(pId) => {
              setTargetParticleId(pId);
              setActiveModuleId(null);
              setPage('mughni');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLibrary={() => navigateTo('library')}
          />
        </Suspense>
      )}
    </div>
  );
}
