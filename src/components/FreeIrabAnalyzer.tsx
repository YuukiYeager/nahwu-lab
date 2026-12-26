import { useRef, useState } from 'react';
import { Sparkles, Mic, MicOff, Volume2, Wand2, Cpu } from 'lucide-react';
import { analyzeArabicSentence, type ParsedFreeWord } from '../utils/freeArabicParser';
import { IRAB_STYLES, speakArabic, stripTashkeel } from '../utils/arabic';

const SAMPLES = [
  'إِنَّ الْعِلْمَ نُورٌ فِي الْقَلْبِ',
  'لَمْ يَذْهَبِ الطُّلَّابُ إِلَى الْمَكْتَبَةِ',
  'كَانَ الْمُؤْمِنُونَ صَابِرِينَ',
  'بِسْمِ اللَّهِ نَبْدَأُ الدَّرْسَ',
];

type Mode = 'parser' | 'voice';

export function FreeIrabAnalyzer() {
  const [mode, setMode] = useState<Mode>('parser');
  const [input, setInput] = useState(SAMPLES[0]);
  const [parsed, setParsed] = useState<ParsedFreeWord[]>(() => analyzeArabicSentence(SAMPLES[0]));
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [engineUsed, setEngineUsed] = useState<'local' | 'ai'>('local');
  const [loading, setLoading] = useState(false);

  // Voice practice state
  const [targetPhrase, setTargetPhrase] = useState('الْعِلْمُ نُورٌ وَالْجَهْلُ ظُلْمَةٌ');
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const recRef = useRef<{ stop: () => void } | null>(null);

  const handleAnalyze = async (override?: string) => {
    const text = (override ?? input).trim();
    if (!text) return;
    setLoading(true);
    setAiResponse(null);
    setParsed(analyzeArabicSentence(text));
    setEngineUsed('local');

    // Attempt Cloudflare Workers AI endpoint if available; gracefully fall back to client rule engine
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const res = await fetch('/api/irab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = (await res.json()) as { result?: { response?: string } };
        if (data.result?.response) {
          setAiResponse(data.result.response);
          setEngineUsed('ai');
        }
      }
    } catch {
      // Static deploy / offline -> local rule parser stays active seamlessly
    } finally {
      setLoading(false);
    }
  };

  const toggleVoicePractice = () => {
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }
    const SpeechRec =
      (window as unknown as Record<string, new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      }>).SpeechRecognition ||
      (window as unknown as Record<string, new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      }>).webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceFeedback('Browser ini belum mendukung pengenalan suara Arab (gunakan Chrome/Edge terbaru).');
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'ar-SA';
    rec.interimResults = false;
    rec.onresult = (e) => {
      const spoken = e.results[0]?.[0]?.transcript ?? '';
      setTranscript(spoken);
      const normTarget = stripTashkeel(targetPhrase).replace(/\s+/g, ' ').trim();
      const normSpoken = stripTashkeel(spoken).replace(/\s+/g, ' ').trim();
      const tWords = normTarget.split(' ');
      const matched = tWords.filter((tw) => normSpoken.includes(tw)).length;
      const pct = Math.round((matched / Math.max(1, tWords.length)) * 100);
      setVoiceFeedback(
        pct >= 80
          ? `Mumtaz! Kecocokan kata ${pct}% — pelafalan sangat baik.`
          : `Kecocokan kata ${pct}%. Dengarkan contoh lalu coba ulangi perlahan.`
      );
    };
    rec.onerror = () => {
      setVoiceFeedback('Tidak dapat mengakses mikrofon atau suara belum terdengar jelas.');
      setListening(false);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    setTranscript('');
    setVoiceFeedback(null);
    rec.start();
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Wand2 className="h-3 w-3" />
              Bedah I’rab Bebas (Rule Engine + Siap Cloudflare AI)
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              Tempel Kalimat Arab & Latihan Baca Suara
            </h2>
          </div>

          <div className="flex gap-1 rounded-xl bg-stone-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('parser')}
              className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold ${
                mode === 'parser'
                  ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Bedah Kalimat
            </button>
            <button
              type="button"
              onClick={() => setMode('voice')}
              className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold ${
                mode === 'voice'
                  ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Baca Suara
            </button>
          </div>
        </div>

        {mode === 'parser' ? (
          <div className="mt-4 space-y-3">
            <textarea
              dir="rtl"
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب أو الصق جملة عربية هنا..."
              aria-label="Masukkan kalimat Arab untuk dibedah"
              className="font-arabic w-full rounded-2xl border border-stone-300 bg-[#FAF9F6] p-3.5 text-right text-2xl font-bold text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {SAMPLES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setInput(s);
                      handleAnalyze(s);
                    }}
                    className="cursor-pointer rounded-lg border border-stone-200 bg-[#FAF9F6] px-2 py-1 font-arabic text-xs font-bold text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={() => handleAnalyze()}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {loading ? 'Menganalisis…' : 'Bedah Kalimat'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 text-center dark:border-slate-800 dark:bg-slate-950">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Ucapkan kalimat berikut (boleh ganti sesuai latihan):
              </div>
              <input
                dir="rtl"
                value={targetPhrase}
                onChange={(e) => setTargetPhrase(e.target.value)}
                aria-label="Target kalimat latihan baca"
                className="font-arabic mt-2 w-full bg-transparent text-center text-2xl font-bold text-slate-900 focus:outline-none sm:text-3xl dark:text-white"
              />
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => speakArabic(targetPhrase)}
                  className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Dengar Contoh
                </button>
                <button
                  type="button"
                  onClick={toggleVoicePractice}
                  className={`cursor-pointer inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white ${
                    listening ? 'bg-rose-600 animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  {listening ? 'Hentikan' : 'Mulai Baca'}
                </button>
              </div>
            </div>
            {transcript && (
              <div className="rounded-xl border border-stone-200 bg-white p-3 text-center dark:border-slate-800 dark:bg-slate-950">
                <div className="text-[10px] font-bold text-slate-400">Terdeteksi:</div>
                <div dir="rtl" className="font-arabic mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {transcript}
                </div>
              </div>
            )}
            {voiceFeedback && (
              <div className="rounded-xl bg-indigo-50 px-3.5 py-2.5 text-xs font-bold text-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200">
                {voiceFeedback}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Results for Parser Mode */}
      {mode === 'parser' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5 text-indigo-500" />
              Mesin: {engineUsed === 'ai' ? 'Cloudflare Workers AI' : 'Parser Kaidah Lokal (100% Offline)'}
            </span>
            <span>{parsed.length} kata dianalisis</span>
          </div>

          {aiResponse && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs leading-relaxed whitespace-pre-line text-slate-800 dark:border-indigo-900 dark:bg-indigo-950/30 dark:text-slate-200">
              {aiResponse}
            </div>
          )}

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {parsed.map((w, i) => {
              const st = IRAB_STYLES[w.irabCase];
              return (
                <div
                  key={`${w.raw}-${i}`}
                  className={`rounded-2xl border-2 p-3.5 ${st.chipBg} ${st.chipBorder}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span dir="rtl" className={`font-arabic text-2xl font-bold ${st.chipText}`}>
                      {w.raw}
                    </span>
                    <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
                      {st.labelId.split(' ')[0]}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                    {w.roleGuess}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-700 dark:text-slate-300">
                    {w.reason}
                  </p>
                  {(w.prefixes.length > 0 || w.suffixes.length > 0) && (
                    <div className="mt-2 flex flex-wrap gap-1 border-t border-black/10 pt-1.5 text-[10px] font-semibold text-slate-700 dark:border-white/10 dark:text-slate-300">
                      {w.prefixes.map((p) => (
                        <span key={p} className="rounded bg-white/70 px-1.5 py-0.5 dark:bg-slate-900/70">
                          +{p}
                        </span>
                      ))}
                      {w.suffixes.map((s) => (
                        <span key={s} className="rounded bg-white/70 px-1.5 py-0.5 dark:bg-slate-900/70">
                          {s}+
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
