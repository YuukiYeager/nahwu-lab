import { useState } from 'react';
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
} from 'lucide-react';
import type { NahwuModule } from '../types/nahwu';
import { speakArabic } from '../utils/arabic';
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
  1: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  2: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  3: 'bg-amber-50 text-amber-900 border-amber-200',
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

  const tabs: { id: StudioTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'kaidah', label: '1. Matan & Kaidah', icon: BookOpen },
    { id: 'irab', label: '2. Tap-to-I’rab', icon: MousePointerClick },
    { id: 'harakat', label: '3. Lab Harakat', icon: Sparkles },
    { id: 'pohon', label: '4. Pohon & Susun', icon: GitBranch },
    { id: 'kuis', label: '5. Kuis Mini-Boss', icon: Award },
  ];

  return (
    <div className="space-y-6">
      {/* Top Module Header */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Kurikulum
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-bold ${LEVEL_STYLES[module.level]}`}
            >
              Level {module.level} • Modul {module.order}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              <Clock className="h-3.5 w-3.5" />
              {module.estimatedMinutes} menit
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Selesai
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            {module.audahChapterLabel && (
              <div className="mb-1 text-xs font-bold text-indigo-600">
                {module.audahChapterLabel}
              </div>
            )}
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {module.titleId}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{module.subtitleId}</p>
          </div>
          <div
            dir="rtl"
            className="font-arabic text-2xl font-bold text-indigo-800 sm:text-3xl"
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
                className={`cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all duration-200 sm:text-sm ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'kaidah' && (
        <div className="space-y-6">
          {/* Primary Shamela Matan Card */}
          <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 via-white to-amber-50/40 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                <BookOpen className="h-3.5 w-3.5" />
                Matan & Kaidah Primer — {module.keyMatanSource.bookTitleId}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakArabic(module.keyMatanAr)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Dengar Matan
                </button>
                <a
                  href={module.keyMatanSource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  {module.keyMatanSource.bookTitleAr} ({module.keyMatanSource.pageLabel})
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <blockquote
              dir="rtl"
              className="font-arabic mt-5 whitespace-pre-line rounded-2xl border border-indigo-100 bg-white/90 px-5 py-5 text-right text-2xl font-bold leading-[2.2] text-slate-900 sm:text-3xl"
            >
              {module.keyMatanAr}
            </blockquote>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              <span className="font-bold text-slate-900">Terjemah & Inti Kaidah: </span>
              {module.keyMatanTranslationId}
            </p>
          </div>

          {/* Concept Sections */}
          <div className="grid gap-5">
            {module.concepts.map((concept) => (
              <section
                key={concept.titleId}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-100 pb-3">
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {concept.titleId}
                  </h2>
                  <span dir="rtl" className="font-arabic text-xl font-bold text-indigo-700">
                    {concept.titleAr}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{concept.summaryId}</p>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {concept.bullets.map((b) => (
                    <div
                      key={b.termId}
                      className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 transition-colors hover:border-indigo-200"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900">
                          {b.termId}
                        </div>
                        <span
                          dir="rtl"
                          className="font-arabic text-base font-bold text-indigo-800"
                        >
                          {b.termAr}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {b.detailId}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-stone-200/80">
                        <span className="text-[11px] font-semibold text-slate-400">
                          Contoh:
                        </span>
                        <span
                          dir="rtl"
                          className="font-arabic text-lg font-bold text-slate-900"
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

          {/* Inline Khilaf Bashrah vs Kufah Card (if present in this chapter) */}
          {module.khilafNote && (
            <section className="rounded-2xl border-2 border-amber-200 bg-amber-50/50 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-xs font-bold text-white">
                  <Scale className="h-3.5 w-3.5" />
                  Khilaf Mazhab Nahwu (Bashrah vs Kufah)
                </span>
                {onOpenKhilafArena && (
                  <button
                    type="button"
                    onClick={onOpenKhilafArena}
                    className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100/70"
                  >
                    Buka Arena Khilaf Lengkap
                  </button>
                )}
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900">
                {module.khilafNote.topicId}
              </h3>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-white p-3.5">
                  <div className="text-xs font-extrabold text-emerald-800">
                    Mazhab Bashrah (البصريون)
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {module.khilafNote.bashrahView}
                  </p>
                </div>
                <div className="rounded-xl border border-rose-200 bg-white p-3.5">
                  <div className="text-xs font-extrabold text-rose-800">
                    Mazhab Kufah (الكوفيون)
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {module.khilafNote.kufahView}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/80 px-3.5 py-2.5 text-xs text-slate-700 ring-1 ring-amber-200/80">
                <span>
                  <span className="font-bold text-amber-950">Dampak Praktis: </span>
                  {module.khilafNote.impactId}
                </span>
                <a
                  href={module.khilafNote.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-indigo-700 hover:underline"
                >
                  {module.khilafNote.sourceTitle}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </section>
          )}

          {/* Shamela Citations Strip */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sumber Kitab Maktabah Syamilah pada Modul Ini
            </h3>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {module.citations.map((cit) => (
                <a
                  key={`${cit.bookId}-${cit.pageLabel}`}
                  href={cit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-800"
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
                onClick={() => setActiveTab('irab')}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                Lanjut Praktik: Tap-to-I’rab
                <MousePointerClick className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'irab' && (
        <div className="space-y-4">
          <TapToIrabLab
            sentences={module.sentences}
            onInteract={() => onEarnXp(`irab-${module.id}`, 15)}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('harakat')}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Lanjut ke Lab Harakat
              <Sparkles className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'harakat' && (
        <div className="space-y-4">
          <HarakatSandbox
            challenges={module.harakatChallenges}
            onSolved={(cid) => onEarnXp(`harakat-${cid}`, 25)}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveTab('pohon')}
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
              onClick={() => setActiveTab('kuis')}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              Tantangan Akhir: Kuis Mini-Boss
              <Award className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'kuis' && (
        <ModuleQuiz
          questions={module.quiz}
          xpReward={module.xpReward}
          alreadyCompleted={isCompleted}
          onCompleteModule={() => onCompleteModule(module.id, module.xpReward)}
          onNextModule={onNextModule}
        />
      )}
    </div>
  );
}
