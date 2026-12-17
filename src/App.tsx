import { useEffect, useMemo, useState } from 'react';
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
} from 'lucide-react';
import { LEVELS, SHAMELA_NAHWU_BOOKS } from './data/shamelaLibrary';
import { ALL_MODULES, getModulesByLevel } from './data/curriculum';
import { KHILAF_ISSUES } from './data/khilafIssues';
import type { LevelId } from './types/nahwu';
import { ModuleWorkspace } from './components/ModuleWorkspace';
import { ShamelaLibraryView } from './components/ShamelaLibraryView';
import { TapToIrabLab } from './components/TapToIrabLab';
import { KhilafArenaView } from './components/KhilafArenaView';

type MainPage = 'curriculum' | 'khilaf' | 'sandbox' | 'library';

interface ProgressState {
  xp: number;
  completedModules: string[];
  earnedKeys: string[];
}

const STORAGE_KEY = 'nahwu-lab-progress-v1';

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

export default function App() {
  const [page, setPage] = useState<MainPage>('curriculum');
  const [selectedLevel, setSelectedLevel] = useState<LevelId>(1);
  const [chapterQuery, setChapterQuery] = useState('');
  const [sandboxLevel, setSandboxLevel] = useState<LevelId | 'all'>('all');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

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

  const completionPercent = Math.round(
    (progress.completedModules.length / ALL_MODULES.length) * 100
  );

  const levelAccentMap = {
    emerald: {
      activeTab:
        'border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-200/70',
      inactiveTab:
        'border-stone-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40',
      badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      cta: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    },
    indigo: {
      activeTab:
        'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200/70',
      inactiveTab:
        'border-stone-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40',
      badge: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      cta: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    },
    amber: {
      activeTab:
        'border-amber-600 bg-amber-600 text-white shadow-md shadow-amber-200/70',
      inactiveTab:
        'border-stone-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50/40',
      badge: 'bg-amber-50 text-amber-900 border-amber-200',
      cta: 'bg-amber-600 hover:bg-amber-700 text-white',
    },
  };

  const currentLevelInfo =
    LEVELS.find((l) => l.id === selectedLevel) ?? LEVELS[0];

  return (
    <div className="min-h-screen bg-[#F8F7F4] bg-parchment-grid text-slate-900">
      {/* Floating Navbar */}
      <header className="sticky top-3 z-40 mx-auto max-w-6xl px-3 sm:px-6">
        <nav className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setPage('curriculum');
              setActiveModuleId(null);
            }}
            className="cursor-pointer flex items-center gap-2.5 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-tight text-slate-900">
                  Nahwu Lab
                </span>
                <span
                  dir="rtl"
                  className="font-arabic rounded-md bg-indigo-50 px-1.5 py-0.5 text-sm font-bold text-indigo-700"
                >
                  مختبر النحو
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500">
                {ALL_MODULES.length} Bab Audah al-Masalik • {SHAMELA_NAHWU_BOOKS.length} Kitab Syamilah
              </p>
            </div>
          </button>

          {/* Main Nav Switcher */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-stone-100/90 p-1">
            {(
              [
                { id: 'curriculum', label: `Kurikulum (${ALL_MODULES.length})`, short: 'Bab', icon: Layers },
                { id: 'khilaf', label: `Arena Khilaf (${KHILAF_ISSUES.length})`, short: 'Khilaf', icon: Scale },
                { id: 'sandbox', label: 'Lab Tap-to-I’rab', short: 'I’rab', icon: MousePointerClick },
                { id: 'library', label: `Pustaka (${SHAMELA_NAHWU_BOOKS.length})`, short: 'Kitab', icon: Library },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const isActive = page === item.id && !activeModule;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPage(item.id);
                    setActiveModuleId(null);
                  }}
                  className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all duration-150 sm:px-3 ${
                    isActive
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{item.label}</span>
                  <span className="md:hidden">{item.short}</span>
                </button>
              );
            })}
          </div>

          {/* Live XP & Progress Pill */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-900">
              <Flame className="h-3.5 w-3.5 text-amber-600" />
              {progress.xp} XP
            </div>
            <div className="hidden items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 lg:inline-flex">
              <Trophy className="h-3.5 w-3.5 text-emerald-600" />
              {progress.completedModules.length}/{ALL_MODULES.length} Bab
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6">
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
          <KhilafArenaView onEarnXp={handleEarnXp} />
        ) : page === 'library' ? (
          <ShamelaLibraryView />
        ) : page === 'sandbox' ? (
          <div className="space-y-6">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Laboratorium Bebas — {allSentences.length} Contoh Kalimat Kitab & Al-Qur’an
                  </span>
                  <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                    Lab Bedah I’rab Interaktif (Tap-to-I’rab)
                  </h1>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                    Pilih level kesulitan, aktifkan{' '}
                    <span className="font-semibold text-slate-900">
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
                          : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:bg-indigo-50/60'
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
            <section className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-800">
                    <BookOpen className="h-3.5 w-3.5" />
                    Kurikulum Lengkap Audah al-Masalik • Al-Inshaf • {SHAMELA_NAHWU_BOOKS.length} Kitab Syamilah
                  </div>

                  <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Belajar Seluruh Bab Ilmu Nahwu Jadi{' '}
                    <span className="text-indigo-600">Bisa Dipencet</span>, Visual,
                    & Tuntas Sampai Khilaf Mazhab.
                  </h1>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Menghimpun <span className="font-bold text-slate-900">{ALL_MODULES.length} bab komprehensif</span> mengikuti struktur{' '}
                    <span className="font-semibold text-slate-800">
                      Audah al-Masalik (Jilid 1–4), Al-Ajurrumiyyah, Qatr an-Nada, Alfiyyah Ibn Malik, Mughni al-Labib, Al-Kitab Sibawayh, dan Al-Inshaf fi Masa’il al-Khilaf
                    </span>{' '}
                    dalam bentuk bedah kata interaktif, lab harakat, pohon I’rab, dan arena khilaf Bashrah vs Kufah.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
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
                      onClick={() => setPage('khilaf')}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-bold text-amber-950 transition-colors hover:bg-amber-100"
                    >
                      <Scale className="h-4 w-4 text-amber-700" />
                      Arena Khilaf ({KHILAF_ISSUES.length} Masalah)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPage('library')}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
                    >
                      <Library className="h-4 w-4 text-indigo-600" />
                      {SHAMELA_NAHWU_BOOKS.length} Kitab Syamilah
                    </button>
                  </div>
                </div>

                {/* Right: Quick Interactive Preview & Progress Card */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Progres Kurikulum Anda
                      </span>
                      <span className="text-xs font-extrabold text-indigo-700">
                        {completionPercent}% ({progress.completedModules.length}/{ALL_MODULES.length} Bab)
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-stone-200">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${completionPercent}%` }}
                      />
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <GitBranch className="h-3.5 w-3.5 text-emerald-600" />
                          Peta Bab Utuh
                        </div>
                        <div className="mt-1 text-lg font-extrabold text-slate-900">
                          {ALL_MODULES.length} Modul
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Kalam → Tashghir & Khilaf
                        </div>
                      </div>

                      <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <Scale className="h-3.5 w-3.5 text-amber-600" />
                          Khilaf Al-Inshaf
                        </div>
                        <div className="mt-1 text-lg font-extrabold text-slate-900">
                          {KHILAF_ISSUES.length} Debat
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Bashrah vs Kufah
                        </div>
                      </div>
                    </div>

                    <div
                      dir="rtl"
                      className="font-arabic mt-4 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-center text-lg font-bold text-indigo-950"
                    >
                      كَلَامُنَا لَفْظٌ مُفِيدٌ كَاسْتَقِمْ ۞ وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ الْكَلِمْ
                    </div>
                    <p className="mt-1.5 text-center text-[11px] text-slate-500">
                      Seluruh bab dilengkapi Tap-to-I’rab, Lab Harakat, Pohon I’rab, & Kuis
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3-Level Pathway Selector */}
            <section className="space-y-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                    Peta Bab Nahwu Lengkap (3 Level — {ALL_MODULES.length} Bab)
                  </h2>
                  <p className="text-sm text-slate-600">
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
                    className="w-full rounded-xl border border-stone-300 bg-white py-2 pr-4 pl-10 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {lvl.code}
                          </span>
                          <span
                            dir="rtl"
                            className={`font-arabic text-lg font-bold ${
                              isSelected ? 'text-white/95' : 'text-slate-700'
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
                            isSelected ? 'text-white/90' : 'text-slate-600'
                          }`}
                        >
                          {lvl.taglineId}
                        </p>

                        <div
                          className={`mt-4 flex items-center justify-between border-t pt-3 text-xs font-bold ${
                            isSelected
                              ? 'border-white/20 text-white'
                              : 'border-stone-100 text-slate-500'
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
              <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
                {chapterQuery.trim() ? (
                  <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                    <span className="text-sm font-bold text-slate-800">
                      Hasil pencarian “{chapterQuery}”: {levelModules.length} bab ditemukan
                    </span>
                    <button
                      type="button"
                      onClick={() => setChapterQuery('')}
                      className="cursor-pointer text-xs font-bold text-indigo-600 hover:underline"
                    >
                      Reset Pencarian
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5">
                    <div className="max-w-2xl">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                          levelAccentMap[currentLevelInfo.accentColor].badge
                        }`}
                      >
                        {currentLevelInfo.code} • {currentLevelInfo.nameId}
                      </span>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {currentLevelInfo.descriptionId}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentLevelInfo.mainBooks.map((bookName) => (
                        <span
                          key={bookName}
                          className="rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-stone-200"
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
                        className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5 transition-all duration-200 hover:border-indigo-300 hover:bg-white hover:shadow-md"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-slate-700 ring-1 ring-stone-200">
                                Bab {mod.level}.{mod.order}
                              </span>
                              {mod.khilafNote && (
                                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-900 ring-1 ring-amber-200">
                                  <Scale className="h-3 w-3" />
                                  Ada Khilaf
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-amber-700">
                                +{mod.xpReward} XP
                              </span>
                              {done && (
                                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                              )}
                            </div>
                          </div>

                          <div
                            dir="rtl"
                            className="font-arabic mt-3 text-right text-2xl font-bold text-indigo-900"
                          >
                            {mod.titleAr}
                          </div>
                          <h3 className="mt-1 text-base font-extrabold text-slate-900">
                            {mod.titleId}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {mod.subtitleId}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold text-slate-500">
                            <span className="rounded-md bg-white px-2 py-0.5 ring-1 ring-stone-200">
                              Sumber: {mod.keyMatanSource.bookTitleId}
                            </span>
                            <span className="rounded-md bg-white px-2 py-0.5 ring-1 ring-stone-200">
                              Tap-to-I’rab & Harakat
                            </span>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-stone-200/70 pt-3.5">
                          <span className="text-xs font-medium text-slate-500">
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
                            {done ? 'Pelajari Ulang' : 'Buka Bab Interaktif'}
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
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-semibold text-slate-700">
            Nahwu Lab — {ALL_MODULES.length} Bab Audah al-Masalik • {KHILAF_ISSUES.length} Khilaf Al-Inshaf • {SHAMELA_NAHWU_BOOKS.length} Kitab Maktabah Syamilah
          </p>
          <p className="mt-1">
            Seluruh kutipan matan, kaidah, khilaf Bashrah-Kufah, dan rujukan halaman ditautkan langsung ke{' '}
            <a
              href="https://shamela.ws"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-indigo-600 hover:underline"
            >
              Maktabah Syamilah (shamela.ws)
            </a>{' '}
            dan analisis I’rab Al-Qur’an terverifikasi.
          </p>
        </div>
      </footer>
    </div>
  );
}
