import { useCallback, useMemo, useState } from 'react';
import { Eye, EyeOff, Loader2, Sparkles, Crown, AlertCircle } from 'lucide-react';
import {
  LOCAL_IRAB_DATASET,
  analyzeIrabSentence,
  findLocalIrab,
  getCachedIrab,
} from '../../lib/irab/localEngine';
import type { IrabResult } from '../../lib/irab/types';
import { SyntaxTree } from './SyntaxTree';

const QUOTA_KEY = 'nahwulab_irab_quota_v1';
const DAILY_LIMIT = 3;
const MAYAR_URL = 'https://mayar.to/kansolab';

function today(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function readUsed(): number {
  try {
    const raw = localStorage.getItem(QUOTA_KEY);
    if (!raw) return 0;
    const p = JSON.parse(raw) as { date?: string; count?: number };
    return p.date === today() && typeof p.count === 'number' ? p.count : 0;
  } catch {
    return 0;
  }
}

function writeUsed(count: number) {
  try {
    localStorage.setItem(QUOTA_KEY, JSON.stringify({ date: today(), count }));
  } catch {
    /* storage unavailable: ignore */
  }
}

const SENTENCE_TYPE_LABEL: Record<IrabResult['sentenceType'], string> = {
  jumlah_filiyyah: "Jumlah Fi'liyyah",
  jumlah_ismiyyah: 'Jumlah Ismiyyah',
};

export function IrabAnalyzerView() {
  const examples = useMemo(
    () => [0, 1, 2, 4].map((i) => LOCAL_IRAB_DATASET[i]).filter(Boolean),
    []
  );
  const [text, setText] = useState(examples[0]?.sentence ?? '');
  const [result, setResult] = useState<IrabResult | null>(examples[0] ?? null);
  const [showHarakat, setShowHarakat] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [used, setUsed] = useState<number>(() => readUsed());
  const [quotaBlocked, setQuotaBlocked] = useState(false);

  const run = useCallback(async (sentence: string) => {
    const clean = sentence.trim().replace(/\s+/g, ' ');
    if (!clean) {
      setError('Tulis atau tempel kalimat Arab terlebih dahulu.');
      return;
    }
    setError(null);

    // Local examples and cached results are free & unlimited.
    const free = findLocalIrab(clean) ?? getCachedIrab(clean);
    if (free) {
      setQuotaBlocked(false);
      setResult(free);
      return;
    }

    const current = readUsed();
    setUsed(current);
    if (current >= DAILY_LIMIT) {
      setQuotaBlocked(true);
      return;
    }

    setLoading(true);
    try {
      const r = await analyzeIrabSentence(clean);
      setResult(r);
      setQuotaBlocked(false);
      if (r.source === 'ai') {
        const next = readUsed() + 1;
        writeUsed(next);
        setUsed(next);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Terjadi kesalahan saat menganalisis.');
    } finally {
      setLoading(false);
    }
  }, []);

  const remaining = Math.max(0, DAILY_LIMIT - used);

  return (
    <section className="mx-auto w-full max-w-[1100px] space-y-5">
      <header>
        <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
          Bedah I'rab &amp; Pohon Sintaksis
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Tempel kalimat Arab, lalu lihat kedudukan i'rab tiap kata dan relasi 'amil → ma'mul secara visual.
        </p>
      </header>

      <div className="rounded-2xl border border-stone-200 bg-white p-3 shadow-sm sm:p-4 dark:border-slate-800 dark:bg-slate-900">
        <label htmlFor="irab-input" className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300">
          Kalimat Arab
        </label>
        <textarea
          id="irab-input"
          dir="rtl"
          lang="ar"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="اكتب جملة عربية هنا…"
          className="w-full resize-y rounded-xl border border-stone-300 bg-stone-50 p-3 text-2xl leading-[2] text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-indigo-900"
          style={{ fontFamily: 'var(--font-arabic)' }}
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void run(text)}
            disabled={loading}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? 'Menganalisis…' : 'Bedah Kalimat'}
          </button>

          <button
            type="button"
            onClick={() => setShowHarakat((v) => !v)}
            aria-pressed={showHarakat}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {showHarakat ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showHarakat ? 'Sembunyikan Harakat' : 'Tampilkan Harakat'}
          </button>

          <span className="ml-auto text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Kalimat bebas: sisa {remaining}/{DAILY_LIMIT} hari ini
          </span>
        </div>

        <div className="mt-3 border-t border-stone-100 pt-3 dark:border-slate-800">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
            Contoh cepat (gratis tanpa batas)
          </p>
          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button
                key={ex.sentence}
                type="button"
                dir="rtl"
                lang="ar"
                onClick={() => {
                  setText(ex.sentence);
                  void run(ex.sentence);
                }}
                className="max-w-full cursor-pointer truncate rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-lg leading-[1.8] text-indigo-900 transition hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
                style={{ fontFamily: 'var(--font-arabic)' }}
              >
                {ex.sentence}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {quotaBlocked && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40">
          <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
            Kuota gratis hari ini sudah habis ({DAILY_LIMIT}/{DAILY_LIMIT})
          </p>
          <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
            Terima kasih sudah mencoba! Kuota kalimat bebas akan tersedia lagi besok. Contoh kalimat di atas tetap
            gratis tanpa batas. Ingin membedah kalimat apa saja tanpa batas harian?
          </p>
          <a
            href={MAYAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700"
          >
            <Crown className="h-4 w-4" />
            Upgrade Pro di Mayar
          </a>
        </div>
      )}

      {result && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
              {SENTENCE_TYPE_LABEL[result.sentenceType]}
            </span>
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {result.source === 'ai' ? 'Analisis AI' : 'Parser Lokal'}
            </span>
          </div>
          <SyntaxTree tokens={result.tokens} showHarakat={showHarakat} />
        </div>
      )}
    </section>
  );
}
