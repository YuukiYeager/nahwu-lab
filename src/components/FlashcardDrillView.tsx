import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  Clock,
  Brain,
  Download,
} from 'lucide-react';
import { createEmptyCard, fsrs, Rating, State, type Card, type Grade } from 'ts-fsrs';
import { ALL_MODULES } from '../data/curriculum';
import { KHILAF_ISSUES } from '../data/khilafIssues';
import { MUGHNI_PARTICLES } from '../data/mughniParticles';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';
import { FSRS_KEY } from '../utils/activityStore';
import { exportFlashcardsToAnkiTsv } from '../utils/ankiExporter';

type DeckFilter = 'all' | 'due' | 'l1' | 'l2' | 'l3' | 'khilaf' | 'mughni';

interface FlashcardItem {
  id: string;
  deck: Exclude<DeckFilter, 'all' | 'due'>;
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

interface SerializedCard {
  due: string;
  stability: number;
  difficulty: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  state: State;
  learning_steps?: number;
  last_review?: string;
}

const scheduler = fsrs();

function serializeCard(card: Card): SerializedCard {
  return {
    due: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    scheduled_days: card.scheduled_days,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    learning_steps: card.learning_steps,
    last_review: card.last_review ? card.last_review.toISOString() : undefined,
  };
}

function hydrateCard(raw?: SerializedCard): Card {
  if (!raw) return createEmptyCard();
  return {
    due: new Date(raw.due),
    stability: raw.stability,
    difficulty: raw.difficulty,
    scheduled_days: raw.scheduled_days,
    reps: raw.reps,
    lapses: raw.lapses,
    state: raw.state,
    learning_steps: raw.learning_steps ?? 0,
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

function loadFsrsMap(): Record<string, Card> {
  try {
    const raw = localStorage.getItem(FSRS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, SerializedCard>;
    const map: Record<string, Card> = {};
    for (const [id, c] of Object.entries(parsed)) {
      if (c && typeof c.due === 'string') {
        map[id] = hydrateCard(c);
      }
    }
    return map;
  } catch {
    return {};
  }
}

function saveFsrsMap(map: Record<string, Card>): void {
  try {
    const serialized: Record<string, SerializedCard> = {};
    for (const [id, c] of Object.entries(map)) {
      serialized[id] = serializeCard(c);
    }
    localStorage.setItem(FSRS_KEY, JSON.stringify(serialized));
  } catch {
    // ignore storage errors
  }
}

function formatInterval(due: Date, now: Date): string {
  const diffMin = Math.max(1, Math.round((due.getTime() - now.getTime()) / 60000));
  if (diffMin < 60) return `${diffMin} mnt`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam`;
  const diffDays = Math.round(diffHr / 24);
  if (diffDays < 30) return `${diffDays} hari`;
  const diffMo = Math.round(diffDays / 30);
  return `${diffMo} bln`;
}

function buildFlashcards(): FlashcardItem[] {
  const cards: FlashcardItem[] = [];
  for (const mod of ALL_MODULES) {
    const deck: Exclude<DeckFilter, 'all' | 'due'> =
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
      badge: `Khilaf • ${kh.masalahNumber}`,
      frontTitle: kh.titleId,
      frontArabic: kh.exampleAr,
      frontHint: 'Bagaimana perbedaan Bashrah vs Kufah pada contoh ini?',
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
      badge: `Mughni • ${p.types.length} Fungsi`,
      frontTitle: `Partikel «${p.transliteration}»`,
      frontArabic: p.arabic,
      frontHint: 'Sebutkan jenis fungsi & trik membedakannya di kitab gundul!',
      backHeadline: p.types.map((t) => t.nameId).join(' • '),
      backBody: p.quickDistinctionTipId,
      backExtra: `Contoh: ${p.types[0]?.exampleAr ?? ''}`,
      sourceLabel: p.mughniCitation,
      sourceUrl: p.mughniUrl,
    });
  }
  return cards;
}

const DECK_LABELS: Record<DeckFilter, string> = {
  all: 'Semua',
  due: 'Jatuh Tempo',
  l1: 'Level 1',
  l2: 'Level 2',
  l3: 'Level 3',
  khilaf: 'Khilaf',
  mughni: 'Mughni',
};

interface FlashcardDrillViewProps {
  onEarnXp: (key: string, amount: number) => void;
}

export function FlashcardDrillView({ onEarnXp }: FlashcardDrillViewProps) {
  const allCards = useMemo(() => buildFlashcards(), []);
  const [fsrsMap, setFsrsMap] = useState<Record<string, Card>>(() => loadFsrsMap());
  const [filter, setFilter] = useState<DeckFilter>('all');
  const [sessionQueue, setSessionQueue] = useState<string[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedToday, setReviewedToday] = useState(0);
  const canSpeak = useHasArabicAudio();

  const now = new Date();

  const dueCount = useMemo(
    () =>
      allCards.filter((c) => {
        const state = fsrsMap[c.id];
        return !state || state.due.getTime() <= Date.now();
      }).length,
    [allCards, fsrsMap]
  );

  const masteredCount = useMemo(
    () =>
      allCards.filter((c) => {
        const state = fsrsMap[c.id];
        return state && state.state === State.Review && state.scheduled_days >= 1;
      }).length,
    [allCards, fsrsMap]
  );

  const filteredBase = useMemo(() => {
    if (filter === 'all') return allCards;
    if (filter === 'due') {
      return allCards.filter((c) => {
        const st = fsrsMap[c.id];
        return !st || st.due.getTime() <= Date.now();
      });
    }
    return allCards.filter((c) => c.deck === filter);
  }, [allCards, filter, fsrsMap]);

  useEffect(() => {
    setSessionQueue(filteredBase.map((c) => c.id));
    setIsFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const currentCard = useMemo(
    () => allCards.find((c) => c.id === sessionQueue[0]) ?? null,
    [allCards, sessionQueue]
  );

  const currentFsrsCard: Card = currentCard
    ? fsrsMap[currentCard.id] ?? createEmptyCard()
    : createEmptyCard();

  const previewSchedule = useMemo(() => {
    if (!currentCard) return null;
    const t = new Date();
    return { now: t, log: scheduler.repeat(currentFsrsCard, t) };
  }, [currentCard, currentFsrsCard]);

  const handleGrade = (grade: Grade) => {
    if (!currentCard) return;
    const t = new Date();
    const record = scheduler.repeat(currentFsrsCard, t);
    const updated = record[grade].card;

    setFsrsMap((prev) => {
      const next = { ...prev, [currentCard.id]: updated };
      saveFsrsMap(next);
      return next;
    });

    setReviewedToday((r) => {
      const nextR = r + 1;
      if (nextR === 1) onEarnXp('fsrs-first-review', 10);
      else if (nextR % 5 === 0) onEarnXp(`fsrs-batch-${nextR}`, 15);
      return nextR;
    });

    // If Again, re-queue at end of current session so user reinforces immediately
    setSessionQueue((prev) =>
      grade === Rating.Again
        ? [...prev.slice(1), currentCard.id]
        : prev.slice(1)
    );
    setIsFlipped(false);
  };

  // Keyboard shortcuts: Space = flip, 1..4 = Again/Hard/Good/Easy
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (!currentCard) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (isFlipped) {
        if (e.key === '1') handleGrade(Rating.Again);
        else if (e.key === '2') handleGrade(Rating.Hard);
        else if (e.key === '3') handleGrade(Rating.Good);
        else if (e.key === '4') handleGrade(Rating.Easy);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleShuffle = () => {
    setSessionQueue((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
    setIsFlipped(false);
  };

  const handleResetDeck = () => {
    setSessionQueue(filteredBase.map((c) => c.id));
    setIsFlipped(false);
  };

  const ratingButtons: {
    grade: Grade;
    label: string;
    shortcut: string;
    cls: string;
  }[] = [
    {
      grade: Rating.Again,
      label: 'Lupa',
      shortcut: '1',
      cls: 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300',
    },
    {
      grade: Rating.Hard,
      label: 'Sulit',
      shortcut: '2',
      cls: 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300',
    },
    {
      grade: Rating.Good,
      label: 'Baik',
      shortcut: '3',
      cls: 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300',
    },
    {
      grade: Rating.Easy,
      label: 'Mudah',
      shortcut: '4',
      cls: 'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300',
    },
  ];

  const percent = allCards.length
    ? Math.round((masteredCount / allCards.length) * 100)
    : 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">
              <Brain className="h-3.5 w-3.5" />
              Flashcard FSRS v6 (Spaced Repetition)
            </span>
            <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Muroja’ah Pintar ({allCards.length} Kartu)
            </h1>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
              Algoritma <span className="font-bold">FSRS</span> menghitung jadwal ulang optimal setiap kartu. Klik kartu (atau <kbd className="rounded bg-stone-100 px-1 py-0.5 text-[11px] font-bold dark:bg-slate-800">Space</kbd>), lalu beri nilai <span className="font-semibold">1–4</span>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                exportFlashcardsToAnkiTsv(
                  filteredBase.map((c) => ({
                    frontHtml: `<div style="font-size:11px;color:#4f46e5;font-weight:bold;">${c.badge} — ${c.frontTitle}</div><div dir="rtl" style="font-size:26px;font-family:Amiri,serif;margin-top:8px;">${c.frontArabic}</div>`,
                    backHtml: `<b>${c.backHeadline}</b><br/><br/>${c.backBody}${c.backExtra ? `<br/><br/><i>${c.backExtra}</i>` : ''}<br/><br/><small>${c.sourceLabel}</small>`,
                    tags: `nahwu-lab::${c.deck}`,
                  })),
                  `nahwu-lab-fsrs-${filter}-anki.txt`
                )
              }
              title="Unduh dek ini dalam format impor Anki (.txt TSV)"
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              <Download className="h-3.5 w-3.5" />
              Anki
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Acak
            </button>
            <button
              type="button"
              onClick={handleResetDeck}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulang
            </button>
          </div>
        </div>

        {/* Compact Stats */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-center dark:border-amber-900 dark:bg-amber-950/40">
            <div className="text-base font-extrabold text-amber-900 sm:text-xl dark:text-amber-300">
              {dueCount}
            </div>
            <div className="text-[10px] font-semibold text-amber-800 dark:text-amber-400">
              Jatuh Tempo
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
            <div className="text-base font-extrabold text-emerald-900 sm:text-xl dark:text-emerald-300">
              {masteredCount}
            </div>
            <div className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-400">
              Terjadwal ({percent}%)
            </div>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-center dark:border-indigo-900 dark:bg-indigo-950/40">
            <div className="text-base font-extrabold text-indigo-900 sm:text-xl dark:text-indigo-300">
              {reviewedToday}
            </div>
            <div className="text-[10px] font-semibold text-indigo-800 dark:text-indigo-400">
              Diulas Sesi Ini
            </div>
          </div>
        </div>

        {/* Deck Filter Strip */}
        <div className="mt-4 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
          {(['all', 'due', 'l1', 'l2', 'l3', 'khilaf', 'mughni'] as const).map((dk) => (
            <button
              key={dk}
              type="button"
              onClick={() => setFilter(dk)}
              className={`cursor-pointer shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                filter === dk
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:bg-indigo-50/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {DECK_LABELS[dk]}
              {dk === 'due' ? ` (${dueCount})` : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Card Stage */}
      {currentCard ? (
        <div className="mx-auto max-w-3xl space-y-3.5">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setIsFlipped((prev) => !prev);
            }}
            className={`cursor-pointer rounded-3xl border-2 p-5 shadow-sm transition-all duration-200 sm:p-8 ${
              isFlipped
                ? 'border-emerald-400 bg-gradient-to-br from-emerald-50/80 via-white to-indigo-50/40 dark:border-emerald-700 dark:from-emerald-950/40 dark:via-slate-900 dark:to-indigo-950/30'
                : 'border-indigo-200 bg-white hover:border-indigo-400 dark:border-indigo-800/80 dark:bg-slate-900 dark:hover:border-indigo-600'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    isFlipped
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                  }`}
                >
                  {isFlipped ? 'JAWABAN & KAIDAH' : currentCard.badge}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                  <Layers className="h-3 w-3" />
                  Sisa {sessionQueue.length}
                </span>
              </div>
              {canSpeak && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakArabic(currentCard.frontArabic);
                  }}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-800 dark:text-indigo-300"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Dengar
                </button>
              )}
            </div>

            {!isFlipped ? (
              <div className="py-6 text-center sm:py-8">
                <div className="text-xs font-bold text-slate-500 sm:text-sm dark:text-slate-400">
                  {currentCard.frontTitle}
                </div>
                <div
                  dir="rtl"
                  className="font-arabic arabic-scalable mt-4 whitespace-pre-line text-center text-2xl font-bold leading-[2.15] text-slate-900 sm:text-3xl dark:text-white"
                >
                  {currentCard.frontArabic}
                </div>
                <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3.5 py-1.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  {currentCard.frontHint}
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-left">
                <div className="rounded-2xl border border-emerald-200 bg-white p-3.5 dark:border-emerald-900/70 dark:bg-slate-900">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Inti Jawaban
                  </div>
                  <p className="mt-1 text-xs font-bold leading-relaxed text-slate-900 sm:text-sm dark:text-white">
                    {currentCard.backHeadline}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                    {currentCard.backBody}
                  </p>
                  {currentCard.backExtra && (
                    <p className="mt-2 border-t border-stone-200 pt-2 text-[11px] font-semibold text-indigo-800 dark:border-slate-800 dark:text-indigo-300">
                      {currentCard.backExtra}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <a
                    href={currentCard.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {currentCard.sourceLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400">
                    <Clock className="h-3 w-3" />
                    Status: {currentFsrsCard.state === State.New ? 'Kartu Baru' : `Ulas ke-${currentFsrsCard.reps + 1}`}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* FSRS Grading Buttons (compact 2x2 on mobile, 4-col on sm+) */}
          {isFlipped && previewSchedule ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
              {ratingButtons.map((btn) => {
                const nextDue = previewSchedule.log[btn.grade].card.due;
                const intervalText = formatInterval(nextDue, previewSchedule.now);
                return (
                  <button
                    key={btn.grade}
                    type="button"
                    onClick={() => handleGrade(btn.grade)}
                    className={`cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 px-2.5 py-2.5 transition-all ${btn.cls}`}
                  >
                    <span className="text-xs font-extrabold sm:text-sm">
                      {btn.label}
                      <span className="ml-1 hidden text-[10px] opacity-60 sm:inline">
                        [{btn.shortcut}]
                      </span>
                    </span>
                    <span className="mt-0.5 text-[10px] font-semibold opacity-80">
                      {intervalText}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="cursor-pointer w-full rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-indigo-700 sm:text-sm"
            >
              Tampilkan Jawaban & Kaidah
            </button>
          )}
        </div>
      ) : (
        <div className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-white p-7 text-center shadow-sm dark:border-emerald-900 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-lg font-extrabold text-slate-900 dark:text-white">
            MasyāAllāh! Semua Kartu di Dek Ini Selesai
          </h2>
          <p className="mt-1.5 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
            Jadwal ulas berikutnya sudah tersimpan otomatis oleh FSRS ({now.toLocaleDateString('id-ID')}).
          </p>
          <button
            type="button"
            onClick={handleResetDeck}
            className="cursor-pointer mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ulangi Dek
          </button>
        </div>
      )}
    </div>
  );
}
