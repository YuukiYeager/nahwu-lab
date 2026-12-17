import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Trophy,
  ExternalLink,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import type { QuizQuestion } from '../types/nahwu';

interface ModuleQuizProps {
  questions: QuizQuestion[];
  xpReward: number;
  alreadyCompleted: boolean;
  onCompleteModule: (score: number, total: number) => void;
  onNextModule?: () => void;
}

export function ModuleQuiz({
  questions,
  xpReward,
  alreadyCompleted,
  onCompleteModule,
  onNextModule,
}: ModuleQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const firstQuestionId = questions[0]?.id;

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setFinished(false);
  }, [firstQuestionId]);

  const q = questions[currentIdx];
  if (!q) return null;

  const isAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === q.correctIndex;

  const handleChoose = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedIdx(optIdx);
    if (optIdx === q.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
      onCompleteModule(correctCount, questions.length);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const percentage = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-emerald-900 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          <Trophy className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
          Kuis Mini-Boss Selesai!
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Skor Anda:{' '}
          <span className="font-bold text-emerald-700 dark:text-emerald-400">
            {correctCount}/{questions.length} ({percentage}%)
          </span>
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
          {alreadyCompleted
            ? 'Modul ini sudah selesai sebelumnya'
            : `Selamat! Modul ditandai selesai (+${xpReward} XP)`}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            Ulangi Kuis
          </button>
          {onNextModule && (
            <button
              type="button"
              onClick={onNextModule}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Lanjut Modul Berikutnya
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      {/* Progress */}
      <div className="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>
          Soal {currentIdx + 1} dari {questions.length}
        </span>
        <span className="text-emerald-700 dark:text-emerald-400">Benar: {correctCount}</span>
      </div>
      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
        {q.questionId}
      </h3>

      {q.arabicSnippet && (
        <div
          dir="rtl"
          className="font-arabic my-4 rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-4 text-center text-3xl font-bold text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
        >
          {q.arabicSnippet}
        </div>
      )}

      <div className="mt-4 space-y-2.5">
        {q.options.map((opt, idx) => {
          const isThisSelected = selectedIdx === idx;
          const isThisCorrect = idx === q.correctIndex;

          let btnStyle =
            'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-indigo-600';
          if (isAnswered) {
            if (isThisCorrect) {
              btnStyle =
                'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold dark:bg-emerald-950/60 dark:text-emerald-200';
            } else if (isThisSelected && !isThisCorrect) {
              btnStyle =
                'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200';
            } else {
              btnStyle =
                'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-600';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={isAnswered}
              onClick={() => handleChoose(idx)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition-all duration-150 disabled:cursor-default ${btnStyle}`}
            >
              <span>{opt}</span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`mt-5 rounded-xl border p-4 text-sm ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50/80 text-rose-950 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
          }`}
        >
          <div className="font-bold">
            {isCorrect ? 'Jawaban Tepat!' : 'Kurang tepat — simak kaidahnya:'}
          </div>
          <p className="mt-1 leading-relaxed">{q.explanationId}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <a
              href={q.citationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
            >
              Sumber Syamilah: {q.citationTitle}
              <ExternalLink className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={handleNext}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-indigo-700"
            >
              {currentIdx + 1 < questions.length
                ? 'Soal Berikutnya'
                : 'Selesaikan Kuis'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
