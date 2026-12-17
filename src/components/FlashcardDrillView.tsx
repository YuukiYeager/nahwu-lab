import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  Repeat,
  ChevronRight,
} from 'lucide-react';
import { ALL_MODULES } from '../data/curriculum';
import { KHILAF_ISSUES } from '../data/khilafIssues';
import { MUGHNI_PARTICLES } from '../data/mughniParticles';
import { speakArabic } from '../utils/arabic';

type DeckFilter = 'all' | 'l1' | 'l2' | 'l3' | 'khilaf' | 'mughni';

interface FlashcardItem {
  id: string;
  deck: Exclude<DeckFilter, 'all'>;
  badge: string;
  frontTitle: string;
  frontArabic: string;
  frontHint: string;
  backHeadline: string;
  backBody: string;
  backExtra?: string;
  sourceLabel: string;
  sourceUrl: string;
}

function buildFlashcards(): FlashcardItem[] {
  const cards: FlashcardItem[] = [];

  for (const mod of ALL_MODULES) {
    const deck: Exclude<DeckFilter, 'all'> =
      mod.level === 1 ? 'l1' : mod.level === 2 ? 'l2' : 'l3';
    cards.push({
      id: `fc-mod-${mod.id}`,
      deck,
      badge: `Level ${mod.level} • Bab ${mod.level}.${mod.order}`,
      frontTitle: mod.titleId,
      frontArabic: mod.keyMatanAr,
      frontHint: 'Apa makna & inti kaidah matan di atas?',
      backHeadline: mod.keyMatanTranslationId,
      backBody: mod.concepts[0]?.summaryId ?? mod.subtitleId,
      backExtra: mod.concepts[0]?.bullets
        .slice(0, 2)
        .map((b) => `${b.termId}: ${b.exampleAr}`)
        .join('  •  '),
      sourceLabel: `${mod.keyMatanSource.bookTitleId} (${mod.keyMatanSource.pageLabel})`,
      sourceUrl: mod.keyMatanSource.url,
    });
  }

  for (const kh of KHILAF_ISSUES) {
    cards.push({
      id: `fc-khilaf-${kh.id}`,
      deck: 'khilaf',
      badge: `Khilaf Al-Inshaf • ${kh.masalahNumber}`,
      frontTitle: kh.titleId,
      frontArabic: kh.exampleAr,
      frontHint: 'Bagaimana perbedaan pendapat Bashrah vs Kufah pada contoh ini?',
      backHeadline: `Bashrah: ${kh.bashrah.stanceId}`,
      backBody: `Kufah: ${kh.kufah.stanceId}`,
      backExtra: `Tarjih: ${kh.tarjihId}`,
      sourceLabel: kh.citations[0]?.title ?? 'Al-Inshaf fi Masa’il al-Khilaf',
      sourceUrl: kh.citations[0]?.url ?? 'https://shamela.ws/book/7362/10',
    });
  }

  for (const p of MUGHNI_PARTICLES) {
    cards.push({
      id: `fc-mughni-${p.id}`,
      deck: 'mughni',
      badge: `Kamus Mughni • ${p.types.length} Fungsi`,
      frontTitle: `Partikel «${p.transliteration}»`,
      frontArabic: p.arabic,
      frontHint: 'Sebutkan jenis-jenis fungsi & trik membedakannya saat baca kitab gundul!',
      backHeadline: p.types.map((t) => t.nameId).join(' • '),
      backBody: p.quickDistinctionTipId,
      backExtra: `Contoh kunci: ${p.types[0]?.exampleAr ?? ''}`,
      sourceLabel: p.mughniCitation,
      sourceUrl: p.mughniUrl,
    });
  }

  return cards;
}

const DECK_LABELS: Record<DeckFilter, string> = {
  all: 'Semua Kartu',
  l1: 'Level 1 (Mubtadi’)',
  l2: 'Level 2 (Mutawassith)',
  l3: 'Level 3 (Mutaqaddim)',
  khilaf: 'Khilaf Bashrah-Kufah',
  mughni: 'Kamus Huruf Mughni',
};

interface FlashcardDrillViewProps {
  onEarnXp: (key: string, amount: number) => void;
}

export function FlashcardDrillView({ onEarnXp }: FlashcardDrillViewProps) {
  const allCards = useMemo(() => buildFlashcards(), []);
  const [filter, setFilter] = useState<DeckFilter>('all');
  const [queue, setQueue] = useState<FlashcardItem[]>(() => allCards);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredBase = useMemo(() => {
    if (filter === 'all') return allCards;
    return allCards.filter((c) => c.deck === filter);
  }, [allCards, filter]);

  useEffect(() => {
    setQueue(filteredBase);
    setIsFlipped(false);
  }, [filteredBase]);

  const currentCard = queue[0] ?? null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.code === 'Space' && currentCard) {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard]);

  const handleShuffle = () => {
    setQueue((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
    setIsFlipped(false);
  };

  const handleMastered = () => {
    if (!currentCard) return;
    const nextMastered = masteredIds.includes(currentCard.id)
      ? masteredIds
      : [...masteredIds, currentCard.id];
    setMasteredIds(nextMastered);
    if (nextMastered.length % 5 === 0) {
      onEarnXp(`flashcard-milestone-${nextMastered.length}`, 15);
    } else {
      onEarnXp(`flashcard-first`, 10);
    }
    setQueue((prev) => prev.slice(1));
    setIsFlipped(false);
  };

  const handleReviewAgain = () => {
    if (!currentCard) return;
    setQueue((prev) => [...prev.slice(1), currentCard]);
    setIsFlipped(false);
  };

  const handleReset = () => {
    setQueue(filteredBase);
    setIsFlipped(false);
  };

  const masteredInCurrentDeck = filteredBase.filter((c) =>
    masteredIds.includes(c.id)
  ).length;
  const percent = filteredBase.length
    ? Math.round((masteredInCurrentDeck / filteredBase.length) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
              <Layers className="h-3.5 w-3.5" />
              Kartu Hafalan Interaktif (Spaced-Review Queue)
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Flashcard Matan, Khilaf & Partikel ({allCards.length} Kartu)
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Klik kartu (atau tekan tombol <kbd className="rounded bg-stone-100 px-1.5 py-0.5 text-xs font-bold dark:bg-slate-800">Space</kbd>) untuk membalik jawaban. Kartu yang dipilih{' '}
              <span className="font-semibold text-amber-700 dark:text-amber-400">Ulangi Lagi</span> akan otomatis antre kembali di belakang!
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Acak Kartu
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulang Dek
            </button>
          </div>
        </div>

        {/* Deck Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {(
            ['all', 'l1', 'l2', 'l3', 'khilaf', 'mughni'] as const
          ).map((dk) => (
            <button
              key={dk}
              type="button"
              onClick={() => setFilter(dk)}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                filter === dk
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:bg-indigo-50/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {DECK_LABELS[dk]}
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
            <span>
              Tersisa di antrean: {queue.length} kartu • Hafal pada dek ini:{' '}
              {masteredInCurrentDeck}/{filteredBase.length}
            </span>
            <span className="text-emerald-700 dark:text-emerald-400">{percent}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Interactive Card Stage */}
      {currentCard ? (
        <div className="mx-auto max-w-3xl space-y-4">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setIsFlipped((prev) => !prev);
            }}
            className={`cursor-pointer rounded-3xl border-2 p-6 shadow-md transition-all duration-200 sm:p-9 ${
              isFlipped
                ? 'border-emerald-400 bg-gradient-to-br from-emerald-50/80 via-white to-indigo-50/40 dark:border-emerald-700 dark:from-emerald-950/40 dark:via-slate-900 dark:to-indigo-950/30'
                : 'border-indigo-200 bg-white hover:border-indigo-400 dark:border-indigo-800/80 dark:bg-slate-900 dark:hover:border-indigo-600'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isFlipped
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                }`}
              >
                {isFlipped ? 'JAWABAN & KAIDAH' : currentCard.badge}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakArabic(currentCard.frontArabic);
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Dengar Arab
              </button>
            </div>

            {!isFlipped ? (
              <div className="py-6 text-center sm:py-8">
                <div className="text-sm font-bold text-slate-500 dark:text-slate-400">
                  {currentCard.frontTitle}
                </div>
                <div
                  dir="rtl"
                  className="font-arabic arabic-scalable mt-5 whitespace-pre-line text-center text-2xl font-bold leading-[2.15] text-slate-900 sm:text-3xl dark:text-white"
                >
                  {currentCard.frontArabic}
                </div>
                <p className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-4 py-1.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  {currentCard.frontHint} — Klik kartu untuk balik
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-left">
                <div className="rounded-2xl border border-emerald-200 bg-white p-4 dark:border-emerald-900/70 dark:bg-slate-900">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Inti Jawaban
                  </div>
                  <p className="mt-1.5 text-sm font-bold leading-relaxed text-slate-900 sm:text-base dark:text-white">
                    {currentCard.backHeadline}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                    {currentCard.backBody}
                  </p>
                  {currentCard.backExtra && (
                    <p className="mt-2.5 border-t border-stone-200 pt-2.5 text-xs font-semibold text-indigo-800 dark:border-slate-800 dark:text-indigo-300">
                      {currentCard.backExtra}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={currentCard.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Rujukan: {currentCard.sourceLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <span className="text-[11px] font-semibold text-slate-400">
                    Klik lagi untuk lihat soal
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Action Controls */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleReviewAgain}
              className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3.5 text-sm font-extrabold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/60"
            >
              <Repeat className="h-4 w-4" />
              Ulangi Lagi Nanti
            </button>
            <button
              type="button"
              onClick={handleMastered}
              className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              Sudah Hafal!
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm dark:border-emerald-900 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
            MasyāAllāh! Seluruh Kartu di Dek Ini Selesai!
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Anda telah menyelesaikan seluruh {filteredBase.length} kartu hafalan pada kategori{' '}
            <span className="font-bold">{DECK_LABELS[filter]}</span>.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer mt-5 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
          >
            <RotateCcw className="h-4 w-4" />
            Ulangi Dek dari Awal
          </button>
        </div>
      )}
    </div>
  );
}
