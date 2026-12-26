import { useEffect, useMemo, useState } from 'react';
import {
  Scale,
  Volume2,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Search,
  Sparkles,
  BookOpen,
  Quote,
  Image as ImageIcon,
} from 'lucide-react';
import { KHILAF_ISSUES } from '../data/khilafIssues';
import type { KhilafIssue } from '../types/nahwu';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';
import type { PosterPayload } from '../utils/posterGenerator';

const CATEGORY_LABELS: Record<KhilafIssue['category'], string> = {
  pondasi: 'Pondasi & Isytiqaq',
  marfuat: 'Marfu’at & Tanazu’',
  nawasikh: 'Nawasikh',
  manshubat: 'Manshubat',
  majrurat: 'Majrurat & Huruf',
  fiil: 'Fi’il & Nawashib',
};

const KHILAF_STORAGE_KEY = 'nahwu-lab-khilaf-answers-v1';

function loadKhilafAnswers(): Record<string, number> {
  try {
    const raw = localStorage.getItem(KHILAF_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isInteger(v)) clean[k] = v;
    }
    return clean;
  } catch {
    return {};
  }
}

interface KhilafArenaViewProps {
  onEarnXp: (key: string, amount: number) => void;
  initialIssueId?: string | null;
  onOpenPoster?: (payload: PosterPayload) => void;
}

export function KhilafArenaView({
  onEarnXp,
  initialIssueId,
  onOpenPoster,
}: KhilafArenaViewProps) {
  const [category, setCategory] = useState<KhilafIssue['category'] | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialIssueId || KHILAF_ISSUES[0].id
  );
  const [answers, setAnswers] = useState<Record<string, number>>(loadKhilafAnswers);
  const canSpeak = useHasArabicAudio();

  useEffect(() => {
    try {
      localStorage.setItem(KHILAF_STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [answers]);

  useEffect(() => {
    if (initialIssueId && KHILAF_ISSUES.some((i) => i.id === initialIssueId)) {
      setSelectedId(initialIssueId);
      setCategory('all');
      setQuery('');
    }
  }, [initialIssueId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KHILAF_ISSUES.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.titleId.toLowerCase().includes(q) ||
        item.titleAr.includes(query.trim()) ||
        item.summaryId.toLowerCase().includes(q) ||
        item.bashrah.stanceId.toLowerCase().includes(q) ||
        item.kufah.stanceId.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const activeIssue =
    filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? KHILAF_ISSUES[0];

  const chosenOpt = answers[activeIssue.id];
  const isAnswered = chosenOpt !== undefined;
  const isCorrect = chosenOpt === activeIssue.quickCheck.correctIndex;

  const handleAnswer = (optIdx: number) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [activeIssue.id]: optIdx }));
    if (optIdx === activeIssue.quickCheck.correctIndex) {
      onEarnXp(`khilaf-${activeIssue.id}`, 20);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50/80 via-white to-indigo-50/50 p-5 shadow-sm sm:p-8 dark:border-amber-900/50 dark:from-amber-950/40 dark:via-slate-900 dark:to-indigo-950/30">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-xs font-bold text-white">
              <Scale className="h-3.5 w-3.5" />
              Arena Khilaf Nahwu — Al-Inshaf (Ibnu al-Anbari) & At-Tabyin
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {KHILAF_ISSUES.length} Perdebatan Klasik Mazhab Bashrah vs Kufah
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Pahami <span className="font-bold text-slate-900 dark:text-white">mengapa</span> para
              imam besar Nahwu (Imam Sibawayh & Al-Khalil di Bashrah vs Al-Kisa’i
              & Al-Farra’ di Kufah) berbeda pendapat, apa dalil masing-masing,
              serta <span className="font-semibold text-slate-800 dark:text-slate-200">dampak praktisnya saat membaca dan meng-i’rab kitab</span>.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-center dark:border-emerald-800 dark:bg-emerald-950/60">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Bashrah</div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400">Ketat Qiyas</div>
            </div>
            <span className="text-xs font-extrabold text-slate-400">VS</span>
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-center dark:border-rose-800 dark:bg-rose-950/60">
              <div className="text-xs font-bold text-rose-800 dark:text-rose-300">Kufah</div>
              <div className="text-[11px] text-rose-700 dark:text-rose-400">Luas Sama’</div>
            </div>
          </div>
        </div>

        {/* Filter & Search */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari isu khilaf (misal: Fi’il Amr, Mubtada’, Mashdar, Ni’ma, Tanazu’, Rubba, Lawla)..."
              aria-label="Cari masalah khilaf Nahwu"
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              ['all', 'pondasi', 'marfuat', 'nawasikh', 'manshubat', 'majrurat', 'fiil'] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                  category === cat
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : 'border-stone-200 bg-white text-slate-700 hover:bg-amber-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat === 'all' ? `Semua (${KHILAF_ISSUES.length})` : CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Compact Issue Selector */}
      <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {filtered.map((issue) => {
          const active = issue.id === activeIssue.id;
          return (
            <button
              key={issue.id}
              type="button"
              onClick={() => setSelectedId(issue.id)}
              className={`cursor-pointer shrink-0 rounded-2xl border-2 px-3.5 py-2 text-left transition-all ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-stone-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <div className="text-[10px] font-bold opacity-80">{issue.masalahNumber}</div>
              <div className="max-w-[190px] truncate text-xs font-extrabold">{issue.titleId}</div>
            </button>
          );
        })}
      </div>

      {/* Main Split View: Issue List + Detailed Comparison Arena */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Desktop Left List */}
        <div className="hidden max-h-[820px] space-y-2.5 overflow-y-auto pr-1 lg:col-span-4 lg:block">
          {filtered.map((issue) => {
            const active = issue.id === activeIssue.id;
            const solved = answers[issue.id] === issue.quickCheck.correctIndex;
            return (
              <button
                key={issue.id}
                type="button"
                onClick={() => setSelectedId(issue.id)}
                className={`w-full cursor-pointer rounded-2xl border-2 p-4 text-left transition-all duration-150 ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200/70 dark:shadow-indigo-950/60'
                    : 'border-stone-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {issue.masalahNumber}
                  </span>
                  {solved && (
                    <CheckCircle2
                      className={`h-4 w-4 ${
                        active ? 'text-emerald-300' : 'text-emerald-600'
                      }`}
                    />
                  )}
                </div>
                <div className="mt-2 text-sm font-extrabold leading-snug">
                  {issue.titleId}
                </div>
                <div
                  dir="rtl"
                  className={`font-arabic mt-1 text-right text-base ${
                    active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {issue.titleAr}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Comparison Stage */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4 dark:border-slate-800">
              <div className="w-full">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  <BookOpen className="h-3.5 w-3.5" />
                  {activeIssue.masalahNumber} • {CATEGORY_LABELS[activeIssue.category]}
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeIssue.titleId}
                </h2>
                <div
                  dir="rtl"
                  className="font-arabic mt-1 text-right text-2xl font-bold text-indigo-800 dark:text-indigo-300"
                >
                  {activeIssue.titleAr}
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activeIssue.summaryId}
            </p>

            {/* Interactive Arabic Example Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-4 sm:px-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="min-w-0 flex-1">
                <div
                  dir="rtl"
                  className="font-arabic arabic-scalable text-right text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white"
                >
                  {activeIssue.exampleAr}
                </div>
                <p className="mt-1 text-xs italic text-slate-500 dark:text-slate-400">
                  “{activeIssue.exampleTranslationId}”
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                {onOpenPoster && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPoster({
                        badge: `Khilaf Nahwu • ${activeIssue.masalahNumber}`,
                        title: activeIssue.titleId,
                        arabicHero: activeIssue.exampleAr,
                        subtitle: activeIssue.exampleTranslationId,
                        blocks: [
                          { label: 'Mazhab Bashrah', value: activeIssue.bashrah.stanceId, accent: '#059669' },
                          { label: 'Mazhab Kufah', value: activeIssue.kufah.stanceId, accent: '#E11D48' },
                          { label: 'Tarjih', value: activeIssue.tarjihId, accent: '#4F46E5' },
                        ],
                        footerCitation: activeIssue.citations[0]?.title ?? 'Al-Inshaf fi Masa’il al-Khilaf',
                      })
                    }
                    className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                  >
                    <ImageIcon className="h-3.5 w-3.5" /> Poster
                  </button>
                )}
                {canSpeak && (
                  <button
                    type="button"
                    onClick={() => speakArabic(activeIssue.exampleAr)}
                    className="cursor-pointer inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                  >
                    <Volume2 className="h-4 w-4" />
                    Dengar Contoh
                  </button>
                )}
              </div>
            </div>

            {/* Verbatim Al-Inshaf Quote (if present) */}
            {activeIssue.verbatimQuoteAr && (
              <div className="mt-4 rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                  <Quote className="h-3.5 w-3.5" />
                  Nash Verbatim Al-Inshaf (Maktabah Syamilah)
                </div>
                <blockquote
                  dir="rtl"
                  className="font-arabic mt-2 text-right text-lg leading-loose text-slate-900 sm:text-xl dark:text-slate-100"
                >
                  {activeIssue.verbatimQuoteAr}
                </blockquote>
              </div>
            )}

            {/* Side-by-Side Bashrah vs Kufah Cards */}
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {/* Bashrah */}
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900 dark:bg-emerald-950/25">
                <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                  Mazhab Bashrah (البصريون)
                </span>
                <div className="mt-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  Tokoh: {activeIssue.bashrah.imams}
                </div>
                <p className="mt-3 text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                  {activeIssue.bashrah.stanceId}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-emerald-900 dark:text-emerald-300">Dalil & Alasan: </span>
                  {activeIssue.bashrah.dalilId}
                </p>
                {activeIssue.bashrah.exampleFormAr && (
                  <div
                    dir="rtl"
                    className="font-arabic mt-3 rounded-xl bg-white px-3.5 py-2 text-center text-lg font-bold text-emerald-900 ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-300 dark:ring-emerald-900"
                  >
                    {activeIssue.bashrah.exampleFormAr}
                  </div>
                )}
              </div>

              {/* Kufah */}
              <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/40 p-5 dark:border-rose-900 dark:bg-rose-950/25">
                <span className="rounded-full bg-rose-600 px-3 py-1 text-xs font-extrabold text-white">
                  Mazhab Kufah (الكوفيون)
                </span>
                <div className="mt-2 text-xs font-semibold text-rose-800 dark:text-rose-300">
                  Tokoh: {activeIssue.kufah.imams}
                </div>
                <p className="mt-3 text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
                  {activeIssue.kufah.stanceId}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-rose-900 dark:text-rose-300">Dalil & Alasan: </span>
                  {activeIssue.kufah.dalilId}
                </p>
                {activeIssue.kufah.exampleFormAr && (
                  <div
                    dir="rtl"
                    className="font-arabic mt-3 rounded-xl bg-white px-3.5 py-2 text-center text-lg font-bold text-rose-900 ring-1 ring-rose-200 dark:bg-slate-900 dark:text-rose-300 dark:ring-rose-900"
                  >
                    {activeIssue.kufah.exampleFormAr}
                  </div>
                )}
              </div>
            </div>

            {/* Tarjih & Practical Impact */}
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                  Tarjih & Kesimpulan Ulama
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeIssue.tarjihId}
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                  Dampak Praktis Saat Meng-I’rab
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeIssue.practicalImpactId}
                </p>
              </div>
            </div>

            {/* Shamela Citations */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Rujukan Syamilah:
              </span>
              {activeIssue.citations.map((cit) => (
                <a
                  key={cit.title}
                  href={cit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300"
                >
                  {cit.title}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Interactive Quick Check per Khilaf */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-400">
              <Sparkles className="h-4 w-4" />
              Uji Pemahaman Khilaf (+20 XP)
            </div>
            <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
              {activeIssue.quickCheck.questionId}
            </h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {activeIssue.quickCheck.options.map((opt, idx) => {
                const isThisSelected = chosenOpt === idx;
                const isThisCorrect = idx === activeIssue.quickCheck.correctIndex;
                let cls =
                  'border-stone-200 bg-[#FAF9F6] text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-indigo-600';
                if (isAnswered) {
                  if (isThisCorrect) {
                    cls =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold dark:bg-emerald-950/60 dark:text-emerald-200';
                  } else if (isThisSelected) {
                    cls =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200';
                  } else {
                    cls =
                      'border-stone-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-600';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleAnswer(idx)}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 text-left text-xs transition-all disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && isThisCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                    {isAnswered && isThisSelected && !isThisCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    )}
                  </button>
                );
              })}
            </div>
            {isAnswered && (
              <p
                className={`mt-3 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                  isCorrect
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                    : 'bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                }`}
              >
                {activeIssue.quickCheck.explanationId}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
