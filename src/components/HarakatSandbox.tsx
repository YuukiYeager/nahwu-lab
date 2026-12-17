import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, ExternalLink, Sparkles } from 'lucide-react';
import type { HarakatChallenge } from '../types/nahwu';
import { speakArabic } from '../utils/arabic';

interface HarakatSandboxProps {
  challenges: HarakatChallenge[];
  onSolved?: (challengeId: string) => void;
}

export function HarakatSandbox({ challenges, onSolved }: HarakatSandboxProps) {
  const [idx, setIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const firstChallengeId = challenges[0]?.id;

  useEffect(() => {
    setIdx(0);
    setSelectedOptionId(null);
  }, [firstChallengeId]);

  const challenge = challenges[idx] ?? challenges[0];
  if (!challenge) return null;

  const selectedOption = challenge.options.find((o) => o.id === selectedOptionId);
  const isCorrect = selectedOption?.isCorrect ?? false;

  const handleChoose = (optionId: string, correct: boolean) => {
    setSelectedOptionId(optionId);
    if (correct) {
      onSolved?.(challenge.id);
      speakArabic(
        `${challenge.beforeArabic} ${challenge.targetFullCorrect} ${challenge.afterArabic}`.trim()
      );
    }
  };

  return (
    <div className="space-y-5">
      {challenges.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {challenges.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setIdx(i);
                setSelectedOptionId(null);
              }}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                i === idx
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Tantangan {i + 1}
            </button>
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Lab Harakat (Simulasi Kitab Gundul)
            </span>
            <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              {challenge.promptId}
            </h3>
          </div>
          {selectedOptionId && (
            <button
              type="button"
              onClick={() => setSelectedOptionId(null)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi
            </button>
          )}
        </div>

        {/* Live Arabic Sentence Preview with interactive slot */}
        <div
          dir="rtl"
          className="my-5 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-8 text-center dark:border-slate-800 dark:bg-slate-950"
        >
          {challenge.beforeArabic && (
            <span className="font-arabic text-3xl font-bold text-slate-800 sm:text-4xl dark:text-slate-100">
              {challenge.beforeArabic}
            </span>
          )}

          <motion.span
            key={selectedOption?.previewWord ?? 'blank'}
            initial={{ scale: 0.94, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.18 }}
            className={`font-arabic inline-block rounded-2xl border-2 px-5 py-2 text-3xl font-bold sm:text-4xl ${
              !selectedOption
                ? 'border-dashed border-indigo-400 bg-indigo-50/70 text-indigo-800 dark:border-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-200'
                : isCorrect
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
            }`}
          >
            {selectedOption ? selectedOption.previewWord : challenge.targetStem}
          </motion.span>

          {challenge.afterArabic && (
            <span className="font-arabic text-3xl font-bold text-slate-800 sm:text-4xl dark:text-slate-100">
              {challenge.afterArabic}
            </span>
          )}
        </div>

        {/* Harakat Button Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {challenge.options.map((opt) => {
            const chosen = selectedOptionId === opt.id;
            let stateClasses =
              'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/50 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-indigo-600';
            if (chosen && opt.isCorrect) {
              stateClasses =
                'border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-200 dark:shadow-emerald-950';
            } else if (chosen && !opt.isCorrect) {
              stateClasses =
                'border-rose-500 bg-rose-600 text-white shadow-md shadow-rose-200 dark:shadow-rose-950';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleChoose(opt.id, opt.isCorrect)}
                className={`cursor-pointer rounded-2xl border-2 p-4 text-center transition-all duration-200 ${stateClasses}`}
              >
                <div className="font-arabic text-3xl font-bold leading-snug">
                  {opt.labelAr}
                </div>
                <div
                  className={`mt-1 text-xs font-semibold ${
                    chosen ? 'text-white/95' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {opt.harakatName}
                </div>
              </button>
            );
          })}
        </div>

        {/* Instant Feedback Panel */}
        {selectedOption && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-5 rounded-2xl border p-4 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                : 'border-rose-200 bg-rose-50/80 text-rose-950 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
            }`}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <div className="flex-1 space-y-2">
                <div className="font-bold">
                  {isCorrect
                    ? 'Ahsanta! Harakat akhir tepat (+25 XP)'
                    : 'Belum tepat — coba amati ‘Amil di sebelum/sekitarnya!'}
                </div>
                <p className="text-sm leading-relaxed">
                  {isCorrect
                    ? challenge.explanationId
                    : 'Perhatikan kedudukan kata dalam kalimat dan ‘Amil yang mempengaruhinya, lalu klik tombol harakat lain untuk mencoba lagi.'}
                </p>
                {isCorrect && (
                  <div className="rounded-xl border border-emerald-200/80 bg-white/80 p-3 dark:border-emerald-900 dark:bg-slate-900">
                    <div
                      dir="rtl"
                      className="font-arabic text-lg font-bold text-slate-900 dark:text-white"
                    >
                      {challenge.ruleAr}
                    </div>
                    <a
                      href={challenge.citationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                    >
                      Rujukan Syamilah: {challenge.citationTitle}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
