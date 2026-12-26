import { useState } from 'react';
import {
  BookA,
  BookOpen,
  BookOpenText,
  CheckCircle2,
  Eye,
  EyeOff,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GRADED_STORIES, type StoryWord } from '../data/gradedStories';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

interface GradedStoryReaderLabProps {
  onEarnXp: (key: string, amount: number) => void;
  onLookupWord?: (word: string) => void;
}

export function GradedStoryReaderLab({ onEarnXp, onLookupWord }: GradedStoryReaderLabProps) {
  const [storyIdx, setStoryIdx] = useState(0);
  const [gundul, setGundul] = useState(false);
  const [showPegon, setShowPegon] = useState(true);
  const [showTrans, setShowTrans] = useState(true);
  const [selectedWord, setSelectedWord] = useState<StoryWord | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const canSpeak = useHasArabicAudio();

  const story = GRADED_STORIES[storyIdx] ?? GRADED_STORIES[0];

  const handleSelectStory = (idx: number) => {
    setStoryIdx(idx);
    setSelectedWord(null);
  };

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <BookOpen className="h-3 w-3" />
              Pembaca Cerita Klasik Bertingkat (Graded Reader)
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              {story.titleId}
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {story.sourceStyle} • Fokus: {story.grammarFocus}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setGundul((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-bold ${
                gundul
                  ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {gundul ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              Gundul
            </button>
            <button
              type="button"
              onClick={() => setShowPegon((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-bold ${
                showPegon
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <BookOpenText className="h-3 w-3" /> Pegon
            </button>
            <button
              type="button"
              onClick={() => setShowTrans((v) => !v)}
              className={`cursor-pointer rounded-xl border px-2.5 py-1 text-[11px] font-bold ${
                showTrans
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-900 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Terjemah
            </button>
          </div>
        </div>

        {/* Story selector pills */}
        <div className="mt-3.5 flex gap-1.5 overflow-x-auto no-scrollbar">
          {GRADED_STORIES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectStory(idx)}
              className={`cursor-pointer shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap ${
                idx === storyIdx
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              L{s.level} • {s.titleId}
            </button>
          ))}
        </div>
      </div>

      {/* Story Paragraphs */}
      <div className="space-y-3">
        {story.paragraphs.map((p, pIdx) => (
          <div
            key={p.id}
            className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>Paragraf {pIdx + 1}</span>
              {canSpeak && (
                <button
                  type="button"
                  onClick={() => speakArabic(p.words.map((w) => w.ar).join(' '))}
                  className="cursor-pointer inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Dengar
                </button>
              )}
            </div>

            <div dir="rtl" className="flex flex-wrap items-start gap-x-2 gap-y-3">
              {p.words.map((w, wIdx) => {
                const isSelected = selectedWord?.ar === w.ar && selectedWord?.roleId === w.roleId;
                return (
                  <button
                    key={`${p.id}-${wIdx}`}
                    type="button"
                    onClick={() => {
                      setSelectedWord(w);
                      onEarnXp(`story-read-${story.id}`, 10);
                    }}
                    className={`cursor-pointer flex flex-col items-center rounded-xl border px-2.5 py-1.5 transition-all ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50 shadow-xs dark:border-indigo-500 dark:bg-indigo-950/70'
                        : 'border-transparent hover:border-stone-300 hover:bg-[#FAF9F6] dark:hover:border-slate-700 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <span className="font-arabic arabic-scalable text-2xl font-bold leading-snug text-slate-900 sm:text-3xl dark:text-white">
                      {gundul ? w.gundul : w.ar}
                    </span>
                    {showPegon && w.pegon && (
                      <span dir="ltr" className="mt-0.5 text-[9px] font-semibold italic text-emerald-700 dark:text-emerald-400">
                        {w.pegon}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {showTrans && (
              <p className="mt-3 border-t border-stone-100 pt-2.5 text-xs italic text-slate-600 dark:border-slate-800 dark:text-slate-300">
                {p.translationId}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Inline Word Inspector */}
      {selectedWord && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span dir="rtl" className="font-arabic text-2xl font-bold text-indigo-950 dark:text-white">
                {selectedWord.ar}
              </span>
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                {selectedWord.roleId}
              </span>
            </div>
            <div className="flex gap-1.5">
              {canSpeak && (
                <button
                  type="button"
                  onClick={() => speakArabic(selectedWord.ar)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-800"
                >
                  <Volume2 className="h-3 w-3" /> Lafal
                </button>
              )}
              {onLookupWord && (
                <button
                  type="button"
                  onClick={() => onLookupWord(selectedWord.ar)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200 dark:bg-slate-900 dark:text-amber-300 dark:ring-amber-800"
                >
                  <BookA className="h-3 w-3" /> Akar Kata
                </button>
              )}
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {selectedWord.irabNote}
          </p>
        </div>
      )}

      {/* Mini Story Quiz */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
          Uji I’rab Cerita (3 Soal)
        </h3>
        <div className="mt-3 space-y-3">
          {story.quiz.map((q, idx) => {
            const key = `${story.id}-${idx}`;
            const picked = answers[key];
            const answered = picked !== undefined;
            const correct = picked === q.correctIndex;
            return (
              <div key={key} className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {idx + 1}. {q.promptId}
                </p>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-3">
                  {q.options.map((opt, oi) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [key]: oi }));
                        if (oi === q.correctIndex) {
                          onEarnXp(`story-quiz-${key}`, 10);
                        }
                      }}
                      className={`cursor-pointer rounded-lg border px-2.5 py-2 text-left text-[11px] font-bold transition-colors ${
                        answered && oi === q.correctIndex
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : answered && oi === picked
                            ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                            : 'border-stone-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {answered && (
                  <p className="mt-2 flex items-start gap-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                    )}
                    {q.explanationId}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
