import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Lightbulb,
  Search,
  Sparkles,
  Volume2,
  CheckCircle2,
} from 'lucide-react';
import { MUGHNI_PARTICLES } from '../data/mughniParticles';
import type { IrabCase, MughniParticle } from '../types/nahwu';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

const CATEGORY_LABELS: Record<MughniParticle['category'], string> = {
  'multi-fungsi': 'Multi-Fungsi',
  'harf-jar': 'Huruf Jar',
  'adawat-syarth': 'Syarth & Waktu',
  'nafi-istifham': 'Nafi & Istifham',
  'athaf-rabth': '‘Athaf & Rabth',
};

const CASE_BADGE: Record<IrabCase, { label: string; cls: string }> = {
  rafa: {
    label: 'Rafa‘',
    cls: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  nashab: {
    label: 'Nashab',
    cls: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  },
  jar: {
    label: 'Jar',
    cls: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  },
  jazm: {
    label: 'Jazm',
    cls: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  mabni: {
    label: 'Mabni / Huruf',
    cls: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  },
};

interface MughniParticlesViewProps {
  onEarnXp: (key: string, amount: number) => void;
  initialParticleId?: string | null;
}

export function MughniParticlesView({
  onEarnXp,
  initialParticleId,
}: MughniParticlesViewProps) {
  const [query, setQuery] = useState('');
  const canSpeak = useHasArabicAudio();
  const [category, setCategory] = useState<MughniParticle['category'] | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(
    initialParticleId || MUGHNI_PARTICLES[0].id
  );
  const [studiedIds, setStudiedIds] = useState<string[]>([MUGHNI_PARTICLES[0].id]);

  useEffect(() => {
    if (initialParticleId && MUGHNI_PARTICLES.some((p) => p.id === initialParticleId)) {
      setSelectedId(initialParticleId);
      setCategory('all');
      setQuery('');
    }
  }, [initialParticleId]);

  const totalMeanings = useMemo(
    () => MUGHNI_PARTICLES.reduce((acc, p) => acc + p.types.length, 0),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MUGHNI_PARTICLES.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.arabic.includes(query.trim()) ||
        p.transliteration.toLowerCase().includes(q) ||
        p.shortSummaryId.toLowerCase().includes(q) ||
        p.types.some(
          (t) =>
            t.nameId.toLowerCase().includes(q) ||
            t.nameAr.includes(query.trim()) ||
            t.explanationId.toLowerCase().includes(q)
        )
      );
    });
  }, [query, category]);

  const activeParticle =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? MUGHNI_PARTICLES[0];

  const handleSelectParticle = (particle: MughniParticle) => {
    setSelectedId(particle.id);
    if (!studiedIds.includes(particle.id)) {
      setStudiedIds((prev) => [...prev, particle.id]);
      onEarnXp(`mughni-${particle.id}`, 10);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/80 via-white to-emerald-50/50 p-5 shadow-sm sm:p-8 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-emerald-950/30">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              Ensiklopedia Partikel — Mughni al-Labib (Bab 1: Ibnu Hisyam)
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Kamus Huruf & Partikel Multi-Makna
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Satu huruf kecil seperti{' '}
              <span dir="rtl" className="font-arabic font-bold text-indigo-700 dark:text-indigo-300">
                مَا، لَا، إِنْ، اللَّام، الْوَاو، حَتَّى
              </span>{' '}
              bisa mengubah seluruh harakat dan makna sebuah ayat! Pelajari{' '}
              <span className="font-bold text-slate-900 dark:text-white">
                {MUGHNI_PARTICLES.length} kelompok partikel ({totalMeanings} fungsi I’rab lengkap)
              </span>{' '}
              yang disarikan langsung dari mahakarya{' '}
              <span className="font-semibold">Mughni al-Labib</span>.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl border border-indigo-200 bg-white px-4 py-2.5 dark:border-indigo-800 dark:bg-slate-900">
              <div className="text-xl font-extrabold text-indigo-700 dark:text-indigo-300">
                {MUGHNI_PARTICLES.length}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Grup Huruf
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-white px-4 py-2.5 dark:border-emerald-800 dark:bg-slate-900">
              <div className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300">
                {totalMeanings}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Fungsi I’rab
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari partikel atau fungsi (misal: ما، لا، Lam Juhud, Wawu Hal, Hatta, Qad)..."
              aria-label="Cari partikel Mughni al-Labib"
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-indigo-800"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              ['all', 'multi-fungsi', 'harf-jar', 'adawat-syarth', 'nafi-istifham', 'athaf-rabth'] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                  category === cat
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-stone-200 bg-white text-slate-700 hover:bg-indigo-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {cat === 'all' ? `Semua (${MUGHNI_PARTICLES.length})` : CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Particle Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {filtered.map((p) => {
          const active = p.id === activeParticle.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectParticle(p)}
              className={`cursor-pointer flex shrink-0 items-center gap-2 rounded-2xl border-2 px-3.5 py-2 transition-all ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-stone-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <span dir="rtl" className="font-arabic text-xl font-bold leading-none">
                {p.arabic}
              </span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                }`}
              >
                {p.types.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split View */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Desktop Particle Grid Selector */}
        <div className="hidden lg:col-span-4 lg:block">
          <div className="grid grid-cols-2 gap-2.5">
            {filtered.map((p) => {
              const active = p.id === activeParticle.id;
              const studied = studiedIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectParticle(p)}
                  className={`cursor-pointer rounded-2xl border-2 p-3.5 text-left transition-all duration-150 ${
                    active
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200/60 dark:shadow-indigo-950/50'
                      : 'border-stone-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                      }`}
                    >
                      {p.types.length} jenis
                    </span>
                    {studied && (
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          active ? 'text-emerald-300' : 'text-emerald-500'
                        }`}
                      />
                    )}
                  </div>
                  <div
                    dir="rtl"
                    className="font-arabic mt-2 text-right text-2xl font-bold leading-snug"
                  >
                    {p.arabic}
                  </div>
                  <div
                    className={`mt-1 truncate text-xs font-semibold ${
                      active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {p.transliteration}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Stage */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-5 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <BookOpen className="h-3.5 w-3.5" />
                    {CATEGORY_LABELS[activeParticle.category]}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {activeParticle.types.length} Jenis Fungsi I’rab
                  </span>
                </div>
                <h2 className="mt-2.5 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                  Partikel «{activeParticle.transliteration}»
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeParticle.shortSummaryId}
                </p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <div
                  dir="rtl"
                  className="font-arabic rounded-2xl border border-indigo-200 bg-indigo-50/70 px-5 py-2.5 text-3xl font-bold text-indigo-900 sm:text-4xl dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
                >
                  {activeParticle.arabic}
                </div>
                <a
                  href={activeParticle.mughniUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {activeParticle.mughniCitation}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Quick Distinction Tip Box */}
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-800/70 dark:bg-amber-950/30">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                  Trik Cepat Membedakan Saat Membaca Kitab Gundul
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-200">
                  {activeParticle.quickDistinctionTipId}
                </p>
              </div>
            </div>

            {/* Detailed Meanings Cards */}
            <div className="mt-5 grid gap-3.5">
              {activeParticle.types.map((t, idx) => {
                const badge = CASE_BADGE[t.irabCase];
                return (
                  <div
                    key={`${activeParticle.id}-${idx}`}
                    className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 transition-colors hover:border-indigo-300 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-700"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-xs font-extrabold text-white">
                            {idx + 1}
                          </span>
                          <h3 className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                            {t.nameId}
                          </h3>
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                      </div>
                      <span
                        dir="rtl"
                        className="font-arabic text-lg font-bold text-indigo-800 dark:text-indigo-300"
                      >
                        {t.nameAr}
                      </span>
                    </div>

                    <div className="mt-2.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 ring-1 ring-stone-200/80 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800">
                      <span className="font-extrabold text-indigo-700 dark:text-indigo-400">
                        Efek I’rab:{' '}
                      </span>
                      {t.effectOnWord}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-white px-4 py-3 dark:border-indigo-900/60 dark:bg-slate-900">
                      <div className="min-w-0 flex-1">
                        <div
                          dir="rtl"
                          className="font-arabic arabic-scalable text-right text-xl font-bold leading-relaxed text-slate-900 sm:text-2xl dark:text-white"
                        >
                          {t.exampleAr}
                        </div>
                        <div className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          Sumber: {t.sourceLabel}
                        </div>
                      </div>
                      {canSpeak && (
                        <button
                          type="button"
                          onClick={() => speakArabic(t.exampleAr)}
                          aria-label={`Dengar contoh ${t.nameId}`}
                          className="cursor-pointer inline-flex shrink-0 items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          Dengar
                        </button>
                      )}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {t.explanationId}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
