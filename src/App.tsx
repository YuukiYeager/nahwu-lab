import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Trophy,
  CheckCircle2,
  ArrowRight,
  Layers,
  FlaskConical,
  GitBranch,
  Flame,
  GraduationCap,
  Scale,
  Search,
  Moon,
  Sun,
  Brain,
  SlidersHorizontal,
  User,
  Library,
  Compass,
  ScrollText,
  Languages,
  BookA,
  ScanText,
} from 'lucide-react';
import { LEVELS, SHAMELA_NAHWU_BOOKS } from './data/shamelaLibrary';
import { ALL_MODULES, getModulesByLevel } from './data/curriculum';
import { KHILAF_ISSUES } from './data/khilafIssues';
import { MUGHNI_PARTICLES } from './data/mughniParticles';
import type { LevelId } from './types/nahwu';
import type { StudioTabId } from './components/StudioHubView';
import type { ReferenceTabId } from './components/ReferenceHubView';
import type { PosterPayload } from './utils/posterGenerator';
import {
  FONT_KEY,
  PROGRESS_KEY,
  SCALE_KEY,
  THEME_KEY,
  computeStreaks,
  loadActivityMap,
  recordDailyActivity,
} from './utils/activityStore';
import { getAudioRate, setAudioRate, type AudioRate } from './utils/arabic';

const ModuleWorkspace = lazy(() =>
  import('./components/ModuleWorkspace').then((m) => ({ default: m.ModuleWorkspace }))
);
const IrabAnalyzerView = lazy(() =>
  import('./components/irab/IrabAnalyzerView').then((m) => ({ default: m.IrabAnalyzerView }))
);
const StudioHubView = lazy(() =>
  import('./components/StudioHubView').then((m) => ({ default: m.StudioHubView }))
);
const ReferenceHubView = lazy(() =>
  import('./components/ReferenceHubView').then((m) => ({ default: m.ReferenceHubView }))
);
const FlashcardDrillView = lazy(() =>
  import('./components/FlashcardDrillView').then((m) => ({ default: m.FlashcardDrillView }))
);
const ProfileDashboardView = lazy(() =>
  import('./components/ProfileDashboardView').then((m) => ({ default: m.ProfileDashboardView }))
);
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);
const PlacementTestModal = lazy(() =>
  import('./components/PlacementTestModal').then((m) => ({ default: m.PlacementTestModal }))
);
const RootLexiconDrawer = lazy(() =>
  import('./components/RootLexiconDrawer').then((m) => ({ default: m.RootLexiconDrawer }))
);
const PosterExportModal = lazy(() =>
  import('./components/PosterExportModal').then((m) => ({ default: m.PosterExportModal }))
);

type MainPage = 'curriculum' | 'irab' | 'studio' | 'reference' | 'flashcards' | 'profile';
type ArabicScale = 'md' | 'lg' | 'xl';
type ArabicFont = 'amiri' | 'scheherazade' | 'ibm';

interface ProgressState {
  xp: number;
  completedModules: string[];
  earnedKeys: string[];
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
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
      <div className="h-32 rounded-3xl bg-stone-200/80 dark:bg-slate-800/80" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-44 rounded-2xl bg-stone-200/70 dark:bg-slate-800/60" />
        <div className="h-44 rounded-2xl bg-stone-200/70 dark:bg-slate-800/60" />
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<MainPage>('curriculum');
  const [studioTab, setStudioTab] = useState<StudioTabId>('irab');
  const [referenceTab, setReferenceTab] = useState<ReferenceTabId>('khilaf');
  const [selectedLevel, setSelectedLevel] = useState<LevelId>(1);
  const [chapterQuery, setChapterQuery] = useState('');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [targetKhilafId, setTargetKhilafId] = useState<string | null>(null);
  const [targetParticleId, setTargetParticleId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [displayMenuOpen, setDisplayMenuOpen] = useState(false);
  const [lexiconOpen, setLexiconOpen] = useState(false);
  const [lexiconWord, setLexiconWord] = useState('الْعِلْمُ');
  const [posterPayload, setPosterPayload] = useState<PosterPayload | null>(null);
  const [incomingIrabText, setIncomingIrabText] = useState<string | null>(null);
  const [incomingDuelCode, setIncomingDuelCode] = useState<string | null>(null);
  const displayMenuRef = useRef<HTMLDivElement>(null);

  // Consume URL query params (?irab= for Bookmarklet, ?duel= for Duel Challenge)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const irabParam = params.get('irab');
      const duelParam = params.get('duel');
      if (irabParam && irabParam.trim()) {
        setIncomingIrabText(irabParam.trim());
        setStudioTab('free');
        setPage('studio');
      } else if (duelParam && duelParam.trim()) {
        setIncomingDuelCode(duelParam.trim());
        setStudioTab('duel');
        setPage('studio');
      }
    } catch {
      // ignore
    }
  }, []);

  const handleLookupWord = (word: string) => {
    setLexiconWord(word);
    setLexiconOpen(true);
  };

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

  const [arabicFont, setArabicFont] = useState<ArabicFont>(() => {
    try {
      const f = localStorage.getItem(FONT_KEY);
      return f === 'scheherazade' || f === 'ibm' ? f : 'amiri';
    } catch {
      return 'amiri';
    }
  });

  const [audioSpeed, setAudioSpeed] = useState<AudioRate>(() => getAudioRate());
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [streak, setStreak] = useState<number>(() => computeStreaks(loadActivityMap()).currentStreak);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-arabic-scale', arabicScale);
    try {
      localStorage.setItem(SCALE_KEY, arabicScale);
    } catch {
      // ignore
    }
  }, [arabicScale]);

  useEffect(() => {
    document.documentElement.setAttribute('data-arabic-font', arabicFont);
    try {
      localStorage.setItem(FONT_KEY, arabicFont);
    } catch {
      // ignore
    }
  }, [arabicFont]);

  useEffect(() => {
    setAudioRate(audioSpeed);
  }, [audioSpeed]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  // Global Ctrl+K / Cmd+K and click-outside popover closer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setDisplayMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        displayMenuRef.current &&
        !displayMenuRef.current.contains(e.target as Node)
      ) {
        setDisplayMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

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

  const totalMughniMeanings = useMemo(
    () => MUGHNI_PARTICLES.reduce((sum, p) => sum + p.types.length, 0),
    []
  );

  const handleEarnXp = (key: string, amount: number) => {
    const updatedMap = recordDailyActivity(1);
    setStreak(computeStreaks(updatedMap).currentStreak);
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
    const updatedMap = recordDailyActivity(3);
    setStreak(computeStreaks(updatedMap).currentStreak);
    setProgress((prev) => {
      if (prev.completedModules.includes(moduleId)) return prev;
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedModules: [...prev.completedModules, moduleId],
      };
    });
  };

  const handleOpenModule = (moduleId: string) => {
    const found = ALL_MODULES.find((m) => m.id === moduleId);
    if (found) setSelectedLevel(found.level);
    setActiveModuleId(moduleId);
    setPage('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const navItems: { id: MainPage; label: string; short: string; icon: typeof Layers }[] = [
    { id: 'curriculum', label: 'Kurikulum', short: 'Bab', icon: Layers },
    { id: 'irab', label: "Bedah I'rab", short: "I'rab", icon: ScanText },
    { id: 'studio', label: 'Studio Lab', short: 'Studio', icon: FlaskConical },
    { id: 'reference', label: 'Referensi', short: 'Pustaka', icon: Library },
    { id: 'flashcards', label: 'FSRS', short: 'FSRS', icon: Brain },
    { id: 'profile', label: 'Profil', short: 'Profil', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F4] bg-parchment-grid text-slate-900 transition-colors duration-200 dark:bg-[#090D16] dark:text-slate-100">
      {/* Floating Single-Line Navbar */}
      <header className="sticky top-2.5 z-40 mx-auto max-w-[1200px] px-3 sm:px-6">
        <nav className="relative z-20 flex items-center justify-between gap-2 rounded-2xl border border-stone-200/90 bg-white/95 px-2.5 py-2 shadow-sm backdrop-blur-md sm:px-4 sm:py-2.5 dark:border-slate-800 dark:bg-slate-900/95">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigateTo('curriculum')}
            className="cursor-pointer flex shrink-0 items-center gap-2 text-left whitespace-nowrap sm:gap-2.5"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm sm:h-9 sm:w-9">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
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
              <p className="hidden whitespace-nowrap text-[10px] font-medium text-slate-500 xl:block dark:text-slate-400">
                {ALL_MODULES.length} Bab • {KHILAF_ISSUES.length} Khilaf • 13 Lab • {SHAMELA_NAHWU_BOOKS.length} Kitab
              </p>
            </div>
          </button>

          {/* Desktop 5-Pillar Switcher */}
          <div className="hidden shrink-0 items-center gap-1 rounded-xl bg-stone-100/90 p-1 lg:flex dark:bg-slate-800/90">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = page === item.id && !activeModule;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`cursor-pointer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-all duration-150 ${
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

          {/* Compact Utility Controls */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari global (Ctrl+K)"
              title="Pencarian Global (Ctrl+K)"
              className="cursor-pointer inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-stone-200 bg-[#FAF9F6] px-2 text-xs font-bold text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700 sm:px-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-600"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Cari</span>
              <kbd className="hidden whitespace-nowrap rounded bg-white px-1.5 py-0.5 text-[9px] font-bold leading-none text-slate-400 ring-1 ring-stone-200 xl:inline-block dark:bg-slate-900 dark:ring-slate-700">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setLexiconOpen(true)}
              aria-label="Mu’jam Akar Kata"
              title="Kamus Akar Kata Arab (Mu’jam)"
              className="cursor-pointer inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-800 transition-colors hover:border-amber-400 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
            >
              <BookA className="h-3.5 w-3.5" />
            </button>

            {/* Display & Audio Popover */}
            <div ref={displayMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setDisplayMenuOpen((o) => !o)}
                aria-label="Pengaturan Font Arab & Audio"
                title="Pengaturan Font Arab, Ukuran & Kecepatan Audio"
                className={`cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
                  displayMenuOpen
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </button>

              {displayMenuOpen && (
                <div className="absolute top-10 right-0 z-50 w-64 space-y-3 rounded-2xl border border-stone-200 bg-white p-3.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <div>
                    <div className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Font Arab Kitab
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {([
                        { id: 'amiri', label: 'Amiri' },
                        { id: 'scheherazade', label: 'Scheh.' },
                        { id: 'ibm', label: 'IBM' },
                      ] as const).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setArabicFont(f.id)}
                          className={`cursor-pointer rounded-lg border py-1.5 text-[11px] font-bold transition-colors ${
                            arabicFont === f.id
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Ukuran Teks Arab
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {([
                        { id: 'md', label: 'A' },
                        { id: 'lg', label: 'A+' },
                        { id: 'xl', label: 'A++' },
                      ] as const).map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setArabicScale(s.id)}
                          className={`cursor-pointer rounded-lg border py-1.5 text-[11px] font-bold transition-colors ${
                            arabicScale === s.id
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Kecepatan Audio
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {([0.7, 0.85, 1.0] as const).map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setAudioSpeed(rate)}
                          className={`cursor-pointer rounded-lg border py-1.5 text-[11px] font-bold transition-colors ${
                            audioSpeed === rate
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {rate}×
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
              title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
              className="cursor-pointer inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-700 transition-colors hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => navigateTo('profile')}
              title={`Streak: ${streak} hari • Total: ${progress.xp} XP`}
              className="cursor-pointer inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border border-amber-200 bg-amber-50 px-2 text-xs font-extrabold text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
            >
              <Flame className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{progress.xp}</span>
            </button>
          </div>
        </nav>

        {/* Tablet Nav Strip (md to lg) */}
        <div className="relative z-10 mt-2 hidden items-center justify-center gap-1 rounded-2xl border border-stone-200/90 bg-white/95 p-1 shadow-xs backdrop-blur-md md:flex lg:hidden dark:border-slate-800 dark:bg-slate-900/95">
          {navItems.map((item) => {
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
      <main className="mx-auto max-w-6xl px-3 pt-4 pb-24 sm:px-6 md:pt-6 md:pb-14">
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
                setReferenceTab('khilaf');
                navigateTo('reference');
              }}
            />
          ) : page === 'irab' ? (
            <IrabAnalyzerView />
          ) : page === 'studio' ? (
            <StudioHubView
              initialTab={studioTab}
              initialIrabText={incomingIrabText}
              incomingDuelCode={incomingDuelCode}
              onEarnXp={handleEarnXp}
              onLookupWord={handleLookupWord}
              onOpenPoster={setPosterPayload}
            />
          ) : page === 'reference' ? (
            <ReferenceHubView
              initialTab={referenceTab}
              targetKhilafId={targetKhilafId}
              targetParticleId={targetParticleId}
              onEarnXp={handleEarnXp}
              onOpenModule={handleOpenModule}
              onOpenPoster={setPosterPayload}
            />
          ) : page === 'flashcards' ? (
            <FlashcardDrillView onEarnXp={handleEarnXp} />
          ) : page === 'profile' ? (
            <ProfileDashboardView
              xp={progress.xp}
              completedModules={progress.completedModules}
              onEarnXp={handleEarnXp}
              onOpenPlacementTest={() => setPlacementOpen(true)}
            />
          ) : (
            <div className="space-y-6 sm:space-y-8">
              {/* Compact, Aesthetic Hero Section */}
              <section className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-800 sm:px-3 sm:text-xs dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
                      <BookOpen className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                      <span>{ALL_MODULES.length} Bab • {KHILAF_ISSUES.length} Khilaf • 13 Studio Lab • OCR & Offline PWA</span>
                    </div>

                    <h1 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-slate-900 sm:mt-4 sm:text-3xl lg:text-4xl dark:text-white">
                      Belajar Ilmu Nahwu & Kitab Gundul Jadi{' '}
                      <span className="text-indigo-600 dark:text-indigo-400">
                        Bisa Dipencet
                      </span>{' '}
                      & Tuntas.
                    </h1>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:mt-3 sm:text-sm dark:text-slate-300">
                      Lengkap dari <span className="font-semibold text-slate-800 dark:text-slate-200">Al-Ajurrumiyyah hingga Audah al-Masalik & Al-Inshaf</span>: kini hadir dengan <span className="font-semibold">Sorogan Makna Gandul, Lab Tashrif 14 Dhamir, Kupas Kata, Detektif I’rab, Kalkulator ‘Adad, Qira’at, FSRS, & Audio Qari Asli</span>.
                    </p>

                    {/* Primary + Compact Secondary CTAs (no oversized mobile buttons!) */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-6">
                      <button
                        type="button"
                        onClick={() => handleOpenModule(ALL_MODULES[0].id)}
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 sm:px-5 sm:py-2.5 sm:text-sm"
                      >
                        Mulai Bab 1.1
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlacementOpen(true)}
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 transition-colors hover:bg-emerald-100 sm:py-2.5 sm:text-sm dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                      >
                        <Compass className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                        Tes Level
                      </button>
                    </div>

                    {/* Quick Jump Shortcut Chips */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {([
                        { label: 'Al-Miftah', icon: Compass, action: () => { setStudioTab('almiftah'); navigateTo('studio'); } },
                        { label: 'Cerita Klasik', icon: ScrollText, action: () => { setStudioTab('stories'); navigateTo('studio'); } },
                        { label: 'Speed 60d', icon: Flame, action: () => { setStudioTab('speeddrill'); navigateTo('studio'); } },
                        { label: 'Scan OCR', icon: Search, action: () => { setStudioTab('free'); navigateTo('studio'); } },
                        { label: 'Mindmap', icon: GitBranch, action: () => { setReferenceTab('mindmap'); navigateTo('reference'); } },
                        { label: 'Duel Teman', icon: Languages, action: () => { setStudioTab('duel'); navigateTo('studio'); } },
                      ] as const).map((chip) => {
                        const Icon = chip.icon;
                        return (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={chip.action}
                            className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-bold text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            <Icon className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                            {chip.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Compact Progress Card */}
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950/80">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Progres Kurikulum
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-700 dark:text-indigo-400">
                          <Trophy className="h-3.5 w-3.5" />
                          {completionPercent}% ({progress.completedModules.length}/{ALL_MODULES.length})
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${completionPercent}%` }}
                        />
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <div className="rounded-xl border border-stone-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                          <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            <GitBranch className="h-3 w-3 text-emerald-600" />
                            Bab & Lab
                          </div>
                          <div className="mt-0.5 text-base font-extrabold text-slate-900 dark:text-white">
                            {ALL_MODULES.length} + 8
                          </div>
                        </div>

                        <div className="rounded-xl border border-stone-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                          <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                            <Scale className="h-3 w-3 text-amber-600" />
                            Khilaf & Huruf
                          </div>
                          <div className="mt-0.5 text-base font-extrabold text-slate-900 dark:text-white">
                            {KHILAF_ISSUES.length} + {totalMughniMeanings}
                          </div>
                        </div>
                      </div>

                      <div
                        dir="rtl"
                        className="font-arabic arabic-scalable mt-3 rounded-xl border border-indigo-100 bg-indigo-50/60 px-3 py-2.5 text-center text-base font-bold text-indigo-950 sm:text-lg dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200"
                      >
                        كَلَامُنَا لَفْظٌ مُفِيدٌ كَاسْتَقِمْ ۞ وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ الْكَلِمْ
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 3-Level Pathway Selector */}
              <section className="space-y-4">
                <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                      Peta Bab Nahwu Lengkap ({ALL_MODULES.length} Bab)
                    </h2>
                    <p className="text-xs text-slate-600 sm:text-sm dark:text-slate-300">
                      Pilih tingkatan atau cari bab apa saja dari Audah al-Masalik.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={chapterQuery}
                      onChange={(e) => setChapterQuery(e.target.value)}
                      placeholder="Cari bab (Istitsna, Tarkhim, ‘Adad...)"
                      aria-label="Cari bab Nahwu"
                      className="w-full rounded-xl border border-stone-300 bg-white py-2 pr-3 pl-9 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                {!chapterQuery.trim() && (
                  <div className="grid gap-2.5 md:grid-cols-3">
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
                          className={`cursor-pointer rounded-2xl border-2 p-4 text-left transition-all duration-150 ${
                            isSelected ? accent.activeTab : accent.inactiveTab
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {lvl.code}
                            </span>
                            <span
                              dir="rtl"
                              className={`font-arabic text-base font-bold sm:text-lg ${
                                isSelected
                                  ? 'text-white/95'
                                  : 'text-slate-700 dark:text-slate-200'
                              }`}
                            >
                              {lvl.nameAr}
                            </span>
                          </div>

                          <div className="mt-2 text-base font-extrabold">
                            {lvl.nameId}
                          </div>
                          <p
                            className={`mt-0.5 text-[11px] leading-relaxed ${
                              isSelected
                                ? 'text-white/90'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {lvl.taglineId}
                          </p>

                          <div
                            className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] font-bold ${
                              isSelected
                                ? 'border-white/20 text-white'
                                : 'border-stone-100 text-slate-500 dark:border-slate-800 dark:text-slate-400'
                            }`}
                          >
                            <span>{doneCount}/{mods.length} Bab</span>
                            <span>
                              {SHAMELA_NAHWU_BOOKS.filter((b) => b.level === lvl.id).length} Kitab
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Selected Level Modules Grid */}
                <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                  {chapterQuery.trim() ? (
                    <div className="flex items-center justify-between border-b border-stone-100 pb-3 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-200">
                        Hasil “{chapterQuery}”: {levelModules.length} bab
                      </span>
                      <button
                        type="button"
                        onClick={() => setChapterQuery('')}
                        className="cursor-pointer text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        Reset
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4 dark:border-slate-800">
                      <div className="max-w-2xl">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                            levelAccentMap[currentLevelInfo.accentColor].badge
                          }`}
                        >
                          {currentLevelInfo.code} • {currentLevelInfo.nameId}
                        </span>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                          {currentLevelInfo.descriptionId}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {currentLevelInfo.mainBooks.map((bookName) => (
                          <span
                            key={bookName}
                            className="rounded-lg bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-semibold text-slate-700 ring-1 ring-stone-200 dark:bg-slate-950 dark:text-slate-300 dark:ring-slate-800"
                          >
                            {bookName}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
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
                          className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 transition-all duration-150 hover:border-indigo-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-700 dark:hover:bg-slate-900"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-extrabold text-slate-700 ring-1 ring-stone-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700">
                                  Bab {mod.level}.{mod.order}
                                </span>
                                {mod.khilafNote && (
                                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800">
                                    <Scale className="h-2.5 w-2.5" />
                                    Khilaf
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                                  +{mod.xpReward} XP
                                </span>
                                {done && (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                                )}
                              </div>
                            </div>

                            <div
                              dir="rtl"
                              className="font-arabic mt-2.5 text-right text-xl font-bold text-indigo-900 sm:text-2xl dark:text-indigo-300"
                            >
                              {mod.titleAr}
                            </div>
                            <h3 className="mt-1 text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                              {mod.titleId}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {mod.subtitleId}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-stone-200/70 pt-3 dark:border-slate-800">
                            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              ~{mod.estimatedMinutes} mnt
                            </span>
                            <button
                              type="button"
                              onClick={() => handleOpenModule(mod.id)}
                              className={`cursor-pointer inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold shadow-xs transition-colors ${modAccent.cta}`}
                            >
                              {done ? 'Ulangi' : 'Buka Bab'}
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
      <footer className="border-t border-stone-200 bg-white py-5 pb-24 text-center text-[11px] text-slate-500 md:pb-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-semibold text-slate-700 dark:text-slate-200">
            Nahwu Lab — {ALL_MODULES.length} Bab Audah • {KHILAF_ISSUES.length} Khilaf • {totalMughniMeanings} Makna Huruf • {SHAMELA_NAHWU_BOOKS.length} Kitab Syamilah
          </p>
          <p className="mt-1">
            Rujukan langsung ke{' '}
            <a
              href="https://shamela.ws"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Maktabah Syamilah (shamela.ws)
            </a>{' '}
            • Audio Ayat: EveryAyah • Offline-ready PWA
          </p>
        </div>
      </footer>

      {/* Sleek Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 px-2 py-1.5 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-900/95"
      >
        <div className="mx-auto grid max-w-md grid-cols-6 gap-1">
          {navItems.map((item) => {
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
                <span>{item.short}</span>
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
            onSelectModule={handleOpenModule}
            onSelectKhilaf={(khId) => {
              setTargetKhilafId(khId);
              setReferenceTab('khilaf');
              navigateTo('reference');
            }}
            onSelectParticle={(pId) => {
              setTargetParticleId(pId);
              setReferenceTab('mughni');
              navigateTo('reference');
            }}
            onOpenLibrary={() => {
              setReferenceTab('library');
              navigateTo('reference');
            }}
          />
        </Suspense>
      )}

      {/* Placement Test Modal */}
      {placementOpen && (
        <Suspense fallback={null}>
          <PlacementTestModal
            isOpen={placementOpen}
            onClose={() => setPlacementOpen(false)}
            onRecommendLevel={(lv) => {
              setSelectedLevel(lv);
              navigateTo('curriculum');
            }}
          />
        </Suspense>
      )}

      {/* Global Tap-Any-Word Root Lexicon Drawer (#22) */}
      {lexiconOpen && (
        <Suspense fallback={null}>
          <RootLexiconDrawer
            isOpen={lexiconOpen}
            initialWord={lexiconWord}
            onClose={() => setLexiconOpen(false)}
          />
        </Suspense>
      )}

      {/* Global Poster Infographic PNG Exporter (#34) */}
      {posterPayload && (
        <Suspense fallback={null}>
          <PosterExportModal
            payload={posterPayload}
            onClose={() => setPosterPayload(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
