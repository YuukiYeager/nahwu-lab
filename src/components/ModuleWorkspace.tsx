import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  MousePointerClick,
  Sparkles,
  GitBranch,
  Award,
  Volume2,
  ExternalLink,
  CheckCircle2,
  Clock,
  Scale,
  Table2,
  Quote,
  AlertTriangle,
  Lightbulb,
  Compass,
  Library,
  XCircle,
  Printer,
  NotebookPen,
  Save,
  Download,
} from 'lucide-react';
import type { ModuleDeepStudy, NahwuModule } from '../types/nahwu';
import { loadDeepStudy } from '../data/deepStudyRegistry';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';
import { getModuleNote, saveModuleNote } from '../utils/activityStore';
import { exportModuleToAnkiTsv } from '../utils/ankiExporter';
import { TapToIrabLab } from './TapToIrabLab';
import { HarakatSandbox } from './HarakatSandbox';
import { SyntaxTreeView } from './SyntaxTreeView';
import { SentenceBuilderLab } from './SentenceBuilderLab';
import { ModuleQuiz } from './ModuleQuiz';

type StudioTab = 'kaidah' | 'irab' | 'harakat' | 'pohon' | 'kuis';

interface ModuleWorkspaceProps {
  module: NahwuModule;
  isCompleted: boolean;
  onBack: () => void;
  onEarnXp: (key: string, amount: number) => void;
  onCompleteModule: (moduleId: string, xp: number) => void;
  onNextModule?: () => void;
  onOpenKhilafArena?: () => void;
}

const LEVEL_STYLES = {
  1: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  2: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  3: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
};

export function ModuleWorkspace({
  module,
  isCompleted,
  onBack,
  onEarnXp,
  onCompleteModule,
  onNextModule,
  onOpenKhilafArena,
}: ModuleWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('kaidah');
  const [deepStudy, setDeepStudy] = useState<ModuleDeepStudy | null>(null);
  const [loadingDeep, setLoadingDeep] = useState(true);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState(() => getModuleNote(module.id));
  const [noteSaved, setNoteSaved] = useState(false);
  const canSpeak = useHasArabicAudio();

  useEffect(() => {
    setNoteText(getModuleNote(module.id));
    setNoteSaved(false);
  }, [module.id]);

  const handleSaveNote = () => {
    saveModuleNote(module.id, noteText);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 1800);
  };

  useEffect(() => {
    let alive = true;
    setLoadingDeep(true);
    loadDeepStudy(module.level, module.id)
      .then((res) => {
        if (alive) {
          setDeepStudy(res);
          setLoadingDeep(false);
        }
      })
      .catch(() => {
        if (alive) {
          setDeepStudy(null);
          setLoadingDeep(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [module.id, module.level]);

  const mergedSentences = useMemo(
    () => [...module.sentences, ...(deepStudy?.extraSentences ?? [])],
    [module.sentences, deepStudy]
  );

  const mergedHarakat = useMemo(
    () => [...module.harakatChallenges, ...(deepStudy?.extraHarakat ?? [])],
    [module.harakatChallenges, deepStudy]
  );

  const mergedQuiz = useMemo(
    () => [...module.quiz, ...(deepStudy?.extraQuiz ?? [])],
    [module.quiz, deepStudy]
  );

  const tabs: { id: StudioTab; label: string; badge?: number; icon: typeof BookOpen }[] = [
    { id: 'kaidah', label: '1. Ensiklopedia & Matan', icon: BookOpen },
    { id: 'irab', label: '2. Tap-to-I’rab', badge: mergedSentences.length, icon: MousePointerClick },
    { id: 'harakat', label: '3. Lab Harakat', badge: mergedHarakat.length, icon: Sparkles },
    { id: 'pohon', label: '4. Pohon & Susun', icon: GitBranch },
    { id: 'kuis', label: '5. Kuis Mini-Boss', badge: mergedQuiz.length, icon: Award },
  ];

  return (
    <div className="space-y-6">
      {/* Top Module Header */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Kurikulum
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => exportModuleToAnkiTsv(module)}
              className="no-print cursor-pointer inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              title="Ekspor kartu bab ini ke Anki (.txt TSV)"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Anki</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print cursor-pointer inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-bold text-slate-700 transition-colors hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              title="Cetak atau Simpan PDF ringkasan bab ini"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cetak PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setNoteOpen((o) => !o)}
              className={`no-print cursor-pointer inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                noteOpen || noteText.trim()
                  ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
              title="Catatan pribadi untuk bab ini"
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Catatan</span>
            </button>
            <span
              className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${LEVEL_STYLES[module.level]}`}
            >
              L{module.level} • Bab {module.level}.{module.order}
            </span>
            <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 sm:inline-flex dark:bg-slate-800 dark:text-slate-300">
              <Clock className="h-3 w-3" />
              {module.estimatedMinutes} mnt
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Selesai
              </span>
            )}
          </div>
        </div>

        {/* Collapsible Personal Notes Pad */}
        {noteOpen && (
          <div className="no-print mt-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900/70 dark:bg-amber-950/25">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-amber-900 dark:text-amber-300">
                Catatan Belajar Pribadi — {module.titleId}
              </span>
              <button
                type="button"
                onClick={handleSaveNote}
                className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-700"
              >
                <Save className="h-3 w-3" />
                {noteSaved ? 'Tersimpan!' : 'Simpan'}
              </button>
            </div>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              rows={3}
              placeholder="Tulis faedah dari guru, contoh tambahan, atau kaidah yang perlu dihafal di bab ini..."
              className="mt-2 w-full rounded-xl border border-amber-200 bg-white p-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-amber-900 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        )}

        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            {module.audahChapterLabel && (
              <div className="mb-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {module.audahChapterLabel}
              </div>
            )}
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {module.titleId}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {module.subtitleId}
            </p>
          </div>
          <div
            dir="rtl"
            className="font-arabic text-2xl font-bold text-indigo-800 sm:text-3xl dark:text-indigo-300"
          >
            {module.titleAr}
          </div>
        </div>

        {/* Interactive Mode Tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all duration-200 sm:px-4 sm:text-sm ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-indigo-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Matan, Kaidah & Deep Encyclopedic Dossier */}
      {activeTab === 'kaidah' && (
        <div className="space-y-6">
          {/* Primary Shamela Matan Card */}
          <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 via-white to-amber-50/40 p-5 shadow-sm sm:p-6 dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-amber-950/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                <BookOpen className="h-3.5 w-3.5" />
                Matan & Kaidah Primer — {module.keyMatanSource.bookTitleId}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {canSpeak && (
                  <button
                    type="button"
                    onClick={() => speakArabic(module.keyMatanAr)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Dengar Matan
                  </button>
                )}
                <a
                  href={module.keyMatanSource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {module.keyMatanSource.bookTitleAr} ({module.keyMatanSource.pageLabel})
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <blockquote
              dir="rtl"
              className="font-arabic arabic-scalable mt-5 whitespace-pre-line rounded-2xl border border-indigo-100 bg-white/90 px-4 py-5 text-right text-2xl font-bold leading-[2.2] text-slate-900 sm:px-5 sm:text-3xl dark:border-indigo-900/60 dark:bg-slate-950/70 dark:text-white"
            >
              {module.keyMatanAr}
            </blockquote>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <span className="font-bold text-slate-900 dark:text-white">
                Terjemah & Inti Kaidah:{' '}
              </span>
              {module.keyMatanTranslationId}
            </p>
          </div>

          {/* Core Concept Sections */}
          <div className="grid gap-5">
            {module.concepts.map((concept) => (
              <section
                key={concept.titleId}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-100 pb-3 dark:border-slate-800">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {concept.titleId}
                  </h2>
                  <span
                    dir="rtl"
                    className="font-arabic text-xl font-bold text-indigo-700 dark:text-indigo-300"
                  >
                    {concept.titleAr}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  {concept.summaryId}
                </p>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {concept.bullets.map((b) => (
                    <div
                      key={b.termId}
                      className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition-colors hover:border-indigo-200 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-800"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {b.termId}
                        </div>
                        <span
                          dir="rtl"
                          className="font-arabic text-base font-bold text-indigo-800 dark:text-indigo-300"
                        >
                          {b.termAr}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {b.detailId}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 ring-1 ring-stone-200/80 dark:bg-slate-900 dark:ring-slate-800">
                        <span className="text-[11px] font-semibold text-slate-400">
                          Contoh:
                        </span>
                        <span
                          dir="rtl"
                          className="font-arabic text-right text-lg font-bold text-slate-900 dark:text-white"
                        >
                          {b.exampleAr}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* DEEP ENCYCLOPEDIC STUDY (Loaded from Syamilah Dossiers) */}
          {loadingDeep ? (
            <div className="animate-pulse rounded-3xl border border-stone-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="h-4 w-56 rounded bg-stone-200 dark:bg-slate-800" />
              <div className="mt-3 h-20 rounded-2xl bg-stone-100 dark:bg-slate-800/60" />
            </div>
          ) : (
            deepStudy && (
              <div className="space-y-6">
                {/* 1. Etymology & Cross-Book Definitions */}
                <section className="rounded-3xl border border-indigo-200/80 bg-white p-5 shadow-sm sm:p-6 dark:border-indigo-900/60 dark:bg-slate-900">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      <Library className="h-3.5 w-3.5" />
                      Pendalaman Ensiklopedia Lintas Kitab Syamilah
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
                    Hakikat Bahasa, Istilah, & Komparasi Definisi Para Imam
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {deepStudy.etymologyAndDefinitionId}
                  </p>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {deepStudy.crossBookDefinitions.map((def) => (
                      <div
                        key={def.bookName}
                        className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-xs font-extrabold text-indigo-800 dark:text-indigo-300">
                                {def.bookName}
                              </div>
                              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                {def.author}
                              </div>
                            </div>
                            <a
                              href={def.url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Buka ${def.bookName} di Syamilah`}
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-bold text-indigo-600 ring-1 ring-stone-200 hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-400 dark:ring-slate-700"
                            >
                              Syamilah
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                          <blockquote
                            dir="rtl"
                            className="font-arabic mt-3 rounded-xl bg-white px-3.5 py-2.5 text-right text-lg leading-loose text-slate-900 ring-1 ring-stone-200/80 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800"
                          >
                            {def.definitionAr}
                          </blockquote>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {def.explanationId}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 2. Conditions & Complete Rules Matrix (Table on md+, Cards on mobile) */}
                <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <Table2 className="h-4 w-4" />
                    Matriks Kaidah, Syarat, & Klasifikasi Lengkap
                  </div>
                  <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white">
                    {deepStudy.conditionsAndMatrix.titleId}
                  </h2>

                  {/* Desktop Table */}
                  <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-stone-200 md:block dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="bg-[#FAF9F6] text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                          <th className="border-b border-stone-200 px-4 py-3 dark:border-slate-800">
                            Kategori / Hukum
                          </th>
                          <th className="border-b border-stone-200 px-4 py-3 text-right dark:border-slate-800">
                            Rumus / Kaidah Arab
                          </th>
                          <th className="border-b border-stone-200 px-4 py-3 dark:border-slate-800">
                            Syarat & Penjelasan
                          </th>
                          <th className="border-b border-stone-200 px-4 py-3 text-right dark:border-slate-800">
                            Contoh Penerapan
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                        {deepStudy.conditionsAndMatrix.rows.map((row) => (
                          <tr
                            key={row.category}
                            className="align-top transition-colors hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20"
                          >
                            <td className="px-4 py-3.5 font-extrabold text-slate-900 dark:text-white">
                              {row.category}
                              <div className="mt-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-400">
                                {row.noteId}
                              </div>
                            </td>
                            <td
                              dir="rtl"
                              className="font-arabic px-4 py-3.5 text-right text-base font-bold leading-relaxed text-indigo-900 dark:text-indigo-200"
                            >
                              {row.ruleAr}
                            </td>
                            <td className="px-4 py-3.5 leading-relaxed text-slate-700 dark:text-slate-300">
                              {row.conditionId}
                            </td>
                            <td
                              dir="rtl"
                              className="font-arabic px-4 py-3.5 text-right text-base font-bold leading-relaxed text-emerald-900 dark:text-emerald-300"
                            >
                              {row.exampleAr}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Stacked Cards (zero overflow at 375px!) */}
                  <div className="mt-4 space-y-3 md:hidden">
                    {deepStudy.conditionsAndMatrix.rows.map((row) => (
                      <div
                        key={row.category}
                        className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {row.category}
                        </div>
                        <div
                          dir="rtl"
                          className="font-arabic mt-2 rounded-xl bg-white px-3 py-2 text-right text-base font-bold text-indigo-900 ring-1 ring-stone-200 dark:bg-slate-900 dark:text-indigo-200 dark:ring-slate-800"
                        >
                          {row.ruleAr}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {row.conditionId}
                        </p>
                        <div
                          dir="rtl"
                          className="font-arabic mt-2 rounded-xl bg-emerald-50/70 px-3 py-2 text-right text-base font-bold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                        >
                          {row.exampleAr}
                        </div>
                        <p className="mt-2 text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                          Catatan: {row.noteId}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 3. Verbatim Shamela Passages */}
                {deepStudy.verbatimPassages.length > 0 && (
                  <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                      <Quote className="h-4 w-4" />
                      Nash Asli (Verbatim) dari Kitab Maktabah Syamilah
                    </div>
                    <div className="mt-4 space-y-4">
                      {deepStudy.verbatimPassages.map((p, idx) => (
                        <div
                          key={`${p.bookTitle}-${idx}`}
                          className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-4 sm:p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-800 hover:underline dark:text-indigo-300"
                            >
                              {p.bookTitle} ({p.pageLabel})
                              <ExternalLink className="h-3 w-3" />
                            </a>
                            {canSpeak && (
                              <button
                                type="button"
                                onClick={() => speakArabic(p.arabicText)}
                                className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-800"
                              >
                                <Volume2 className="h-3 w-3" />
                                Dengar Nash
                              </button>
                            )}
                          </div>
                          <blockquote
                            dir="rtl"
                            className="font-arabic arabic-scalable mt-3 rounded-xl bg-white px-4 py-3.5 text-right text-xl leading-[2.1] text-slate-900 ring-1 ring-indigo-100 dark:bg-slate-950 dark:text-slate-100 dark:ring-indigo-900/50"
                          >
                            {p.arabicText}
                          </blockquote>
                          <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                            <span className="font-bold text-slate-900 dark:text-white">
                              Terjemah:{' '}
                            </span>
                            {p.translationId}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 4. Exceptions & Arabic Dialects (Lughat) */}
                {deepStudy.exceptionsAndDialects.length > 0 && (
                  <section className="rounded-3xl border border-amber-200/80 bg-amber-50/30 p-5 sm:p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      <Compass className="h-4 w-4" />
                      Pengecualian Kaidah, Qira’at, & Dialek Kabilah Arab (اللغات)
                    </div>
                    <div className="mt-3.5 grid gap-3 md:grid-cols-2">
                      {deepStudy.exceptionsAndDialects.map((ex) => (
                        <div
                          key={ex.titleId}
                          className="rounded-2xl border border-amber-200/70 bg-white p-4 dark:border-amber-900/60 dark:bg-slate-900"
                        >
                          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                            {ex.titleId}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {ex.detailId}
                          </p>
                          <div
                            dir="rtl"
                            className="font-arabic mt-2.5 rounded-xl bg-amber-50/70 px-3 py-2 text-right text-base font-bold text-amber-950 dark:bg-amber-950/40 dark:text-amber-200"
                          >
                            {ex.exampleAr}
                          </div>
                          <div className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            Rujukan / Kabilah: {ex.tribeOrSource}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 5. Common Mistakes + Kitab Gundul Pro Tip */}
                <div className="grid gap-5 lg:grid-cols-12">
                  <section className="rounded-3xl border border-rose-200/80 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-rose-900/60 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                      <AlertTriangle className="h-4 w-4" />
                      Kesalahan Umum & Jebakan Pelajar
                    </div>
                    <div className="mt-3.5 space-y-3">
                      {deepStudy.commonMistakes.map((m, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                        >
                          <div className="grid gap-2 sm:grid-cols-2">
                            <div className="rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-2 dark:border-rose-900/70 dark:bg-rose-950/40">
                              <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase text-rose-700 dark:text-rose-300">
                                <XCircle className="h-3 w-3" /> Keliru
                              </div>
                              <div
                                dir="auto"
                                className="font-arabic mt-1 text-base font-bold text-rose-950 dark:text-rose-200"
                              >
                                {m.wrongAr}
                              </div>
                            </div>
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 dark:border-emerald-900/70 dark:bg-emerald-950/40">
                              <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" /> Benar
                              </div>
                              <div
                                dir="auto"
                                className="font-arabic mt-1 text-base font-bold text-emerald-950 dark:text-emerald-200"
                              >
                                {m.rightAr}
                              </div>
                            </div>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            <span className="font-bold text-slate-800 dark:text-slate-200">
                              Mengapa?{' '}
                            </span>
                            {m.whyId}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="flex flex-col justify-between rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/80 via-white to-indigo-50/40 p-5 sm:p-6 lg:col-span-5 dark:border-emerald-900/60 dark:from-emerald-950/40 dark:via-slate-900 dark:to-indigo-950/20">
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                        <Lightbulb className="h-3.5 w-3.5" />
                        Tips Praktis Baca Kitab Gundul
                      </div>
                      <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                        Strategi Cepat di Halaman Kitab Kuning
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        {deepStudy.gundulReadingTipId}
                      </p>
                    </div>
                    <div className="mt-4 rounded-2xl border border-emerald-200/80 bg-white/80 p-3.5 text-xs font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-slate-950/60 dark:text-emerald-300">
                      Latih langsung strategi ini dengan tombol{' '}
                      <span className="font-extrabold">Uji Kitab Gundul</span> pada Tab 2 (Tap-to-I’rab)!
                    </div>
                  </section>
                </div>
              </div>
            )
          )}

          {/* Inline Khilaf Bashrah vs Kufah Card (if present in this chapter) */}
          {module.khilafNote && (
            <section className="rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-5 sm:p-6 dark:border-amber-900/70 dark:bg-amber-950/25">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-xs font-bold text-white">
                  <Scale className="h-3.5 w-3.5" />
                  Khilaf Mazhab Nahwu (Bashrah vs Kufah)
                </span>
                {onOpenKhilafArena && (
                  <button
                    type="button"
                    onClick={onOpenKhilafArena}
                    className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100/70 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-300"
                  >
                    Buka Arena Khilaf Lengkap
                  </button>
                )}
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                {module.khilafNote.topicId}
              </h3>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-white p-3.5 dark:border-emerald-900 dark:bg-slate-900">
                  <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                    Mazhab Bashrah (البصريون)
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {module.khilafNote.bashrahView}
                  </p>
                </div>
                <div className="rounded-xl border border-rose-200 bg-white p-3.5 dark:border-rose-900 dark:bg-slate-900">
                  <div className="text-xs font-extrabold text-rose-800 dark:text-rose-300">
                    Mazhab Kufah (الكوفيون)
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {module.khilafNote.kufahView}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/80 px-3.5 py-2.5 text-xs text-slate-700 ring-1 ring-amber-200/80 dark:bg-slate-900/90 dark:text-slate-300 dark:ring-amber-900">
                <span>
                  <span className="font-bold text-amber-950 dark:text-amber-300">
                    Dampak Praktis:{' '}
                  </span>
                  {module.khilafNote.impactId}
                </span>
                <a
                  href={module.khilafNote.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline dark:text-indigo-400"
                >
                  {module.khilafNote.sourceTitle}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </section>
          )}

          {/* Shamela Citations Strip */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Sumber Kitab Maktabah Syamilah pada Modul Ini
            </h3>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {module.citations.map((cit) => (
                <a
                  key={`${cit.bookId}-${cit.pageLabel}`}
                  href={cit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-700"
                >
                  <span dir="rtl" className="font-arabic text-sm font-bold">
                    {cit.bookTitleAr}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span>{cit.pageLabel}</span>
                  <ExternalLink className="h-3 w-3 text-indigo-500" />
                </a>
              ))}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('irab');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                Lanjut Praktik: Tap-to-I’rab ({mergedSentences.length} Kalimat)
                <MousePointerClick className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'irab' && (
        <div className="space-y-4">
          <TapToIrabLab
            key={`${module.id}-${mergedSentences.length}`}
            sentences={mergedSentences}
            onInteract={() => onEarnXp(`irab-${module.id}`, 15)}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setActiveTab('harakat');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Lanjut ke Lab Harakat ({mergedHarakat.length} Tantangan)
              <Sparkles className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'harakat' && (
        <div className="space-y-4">
          <HarakatSandbox
            key={`${module.id}-${mergedHarakat.length}`}
            challenges={mergedHarakat}
            onSolved={(cid) => onEarnXp(`harakat-${cid}`, 25)}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setActiveTab('pohon');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Lanjut ke Pohon I’rab & Susun Kalimat
              <GitBranch className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'pohon' && (
        <div className="space-y-6">
          <SyntaxTreeView tree={module.syntaxTree} />
          <SentenceBuilderLab
            task={module.builderTask}
            onSolved={(tid) => onEarnXp(`builder-${tid}`, 25)}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setActiveTab('kuis');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              Tantangan Akhir: Kuis Mini-Boss ({mergedQuiz.length} Soal)
              <Award className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'kuis' && (
        <ModuleQuiz
          key={`${module.id}-${mergedQuiz.length}`}
          questions={mergedQuiz}
          xpReward={module.xpReward}
          alreadyCompleted={isCompleted}
          onCompleteModule={() => onCompleteModule(module.id, module.xpReward)}
          onNextModule={onNextModule}
        />
      )}
    </div>
  );
}
