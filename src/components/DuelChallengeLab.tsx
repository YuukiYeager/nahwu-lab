import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Copy, Share2, Swords, Trophy, RotateCcw, ArrowRight } from 'lucide-react';
import {
  decodeDuelPayload,
  encodeDuelPayload,
  generateDuelQuestions,
  type DuelPayload,
  type DuelTopic,
} from '../utils/duelCodec';

interface DuelChallengeLabProps {
  incomingDuelCode?: string | null;
  onEarnXp: (key: string, amount: number) => void;
}

const TOPIC_LABELS: Record<DuelTopic, string> = {
  mix: 'Campuran',
  l1: 'Level 1',
  l2: 'Level 2',
  l3: 'Level 3',
  khilaf: 'Khilaf Mazhab',
};

export function DuelChallengeLab({ incomingDuelCode, onEarnXp }: DuelChallengeLabProps) {
  const [incoming, setIncoming] = useState<DuelPayload | null>(() =>
    incomingDuelCode ? decodeDuelPayload(incomingDuelCode) : null
  );
  const [name, setName] = useState('Santri');
  const [topic, setTopic] = useState<DuelTopic>('mix');
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 999999));
  const [phase, setPhase] = useState<'setup' | 'playing' | 'result'>('setup');
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (incomingDuelCode) {
      const dec = decodeDuelPayload(incomingDuelCode);
      if (dec) {
        setIncoming(dec);
        setTopic(dec.topic);
        setSeed(dec.seed);
        setPhase('setup');
      }
    }
  }, [incomingDuelCode]);

  const questions = useMemo(
    () => generateDuelQuestions(incoming ? incoming.topic : topic, incoming ? incoming.seed : seed, 5),
    [incoming, topic, seed]
  );

  const activeQ = questions[qIdx];

  const shareUrl = useMemo(() => {
    const code = encodeDuelPayload({
      v: 1,
      challenger: (name.trim() || 'Santri').slice(0, 24),
      topic: incoming ? incoming.topic : topic,
      seed: incoming ? incoming.seed : seed,
      challengerScore: score,
      total: questions.length,
    });
    const base = typeof window !== 'undefined' ? window.location.origin : 'https://nahwu-lab.pages.dev';
    return `${base}/?duel=${code}`;
  }, [name, incoming, topic, seed, score, questions.length]);

  const startDuel = (asNew = false) => {
    if (asNew) {
      setIncoming(null);
      setSeed(Math.floor(Math.random() * 999999));
    }
    setQIdx(0);
    setPicked(null);
    setScore(0);
    setCopied(false);
    setPhase('playing');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const waHref = `https://wa.me/?text=${encodeURIComponent(
    `🔥 Tantangan Duel Nahwu dari ${name || 'Santri'}! Aku dapat skor ${score}/${questions.length} (${TOPIC_LABELS[topic]}). Berani kalahkan skor ini?\n${shareUrl}`
  )}`;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
          <Swords className="h-3 w-3" />
          Mode Duel / Tantang Teman (Zero-Backend URL)
        </span>
        <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Adu Skor 5 Soal Nahwu via WhatsApp & Telegram
        </h2>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
          Link otomatis menyimpan seed soal & skor penantang — tanpa perlu login atau server!
        </p>
      </div>

      {/* SETUP */}
      {phase === 'setup' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {incoming && (
            <div className="mb-4 rounded-2xl border border-amber-300 bg-amber-50/80 p-3.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <div className="font-extrabold">
                🔥 {incoming.challenger} menantangmu!
              </div>
              <p className="mt-0.5">
                Topik: <strong>{TOPIC_LABELS[incoming.topic]}</strong> • Skor target yang harus dikalahkan: <strong>{incoming.challengerScore}/{incoming.total}</strong>
              </p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-200">
                Nama Panggilanmu
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 24))}
                placeholder="Mis. Ahmad / Fatimah"
                className="w-full max-w-xs rounded-xl border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {!incoming && (
              <div>
                <div className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                  Pilih Topik Duel (5 Soal)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(TOPIC_LABELS) as DuelTopic[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold ${
                        topic === t
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {TOPIC_LABELS[t]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => startDuel(false)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-indigo-700"
            >
              <Swords className="h-4 w-4" />
              {incoming ? 'Terima Tantangan!' : 'Mulai & Buat Link Duel'}
            </button>
          </div>
        </div>
      )}

      {/* PLAYING */}
      {phase === 'playing' && activeQ && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {activeQ.badge}
            </span>
            <span>Soal {qIdx + 1}/{questions.length} • Skor: {score}</span>
          </div>

          <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
            {activeQ.promptId}
          </h3>
          {activeQ.arabicSnippet && (
            <div dir="rtl" className="font-arabic arabic-scalable mt-3 rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-center text-2xl font-bold text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
              {activeQ.arabicSnippet}
            </div>
          )}

          <div className="mt-4 grid gap-2">
            {activeQ.options.map((opt, oi) => {
              const isCorrect = oi === activeQ.correctIndex;
              const isPicked = picked === oi;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(oi);
                    if (isCorrect) setScore((s) => s + 1);
                  }}
                  className={`cursor-pointer rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition-colors ${
                    picked !== null && isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : isPicked && !isCorrect
                        ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-stone-200 bg-[#FAF9F6] text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-4 space-y-2.5 rounded-xl bg-stone-100 p-3 text-xs dark:bg-slate-800">
              <p className="text-slate-700 dark:text-slate-200">{activeQ.explanationId}</p>
              <button
                type="button"
                onClick={() => {
                  if (qIdx + 1 < questions.length) {
                    setQIdx((i) => i + 1);
                    setPicked(null);
                  } else {
                    setPhase('result');
                    onEarnXp(`duel-finish-${seed}`, 20);
                  }
                }}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-1.5 font-bold text-white"
              >
                {qIdx + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil Duel'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* RESULT & SHARE */}
      {phase === 'result' && (
        <div className="rounded-2xl border border-indigo-200 bg-white p-5 text-center shadow-sm sm:p-7 dark:border-indigo-900 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-xl font-extrabold text-slate-900 dark:text-white">
            Skor {name}: {score} / {questions.length}
          </h3>
          {incoming && (
            <p className="mt-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              {score > incoming.challengerScore
                ? `🎉 Menang! Kamu mengalahkan ${incoming.challenger} (${incoming.challengerScore}/${incoming.total})`
                : score === incoming.challengerScore
                  ? `🤝 Seri dengan ${incoming.challenger}!`
                  : `💪 Tipis! ${incoming.challenger} masih unggul (${incoming.challengerScore}/${incoming.total}).`}
            </p>
          )}

          <div className="mt-4 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2.5 text-[10px] font-mono break-all text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            {shareUrl}
          </div>

          <div className="mt-3.5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              {copied ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Link Disalin!' : 'Salin Link'}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Share2 className="h-3.5 w-3.5" /> Bagikan WA
            </a>
            <button
              type="button"
              onClick={() => startDuel(true)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-stone-300 px-3.5 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Duel Baru
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
