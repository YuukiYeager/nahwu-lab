import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Mic,
  MicOff,
  Volume2,
  Wand2,
  Cpu,
  Camera,
  Upload,
  MessageSquareText,
  BookA,
  Send,
  ScanText,
  RotateCcw,
} from 'lucide-react';
import { analyzeArabicSentence, type ParsedFreeWord } from '../utils/freeArabicParser';
import { IRAB_STYLES, speakArabic, stripTashkeel, useHasArabicAudio } from '../utils/arabic';

const SAMPLES = [
  'إِنَّ الْعِلْمَ نُورٌ فِي الْقَلْبِ',
  'لَمْ يَذْهَبِ الطُّلَّابُ إِلَى الْمَكْتَبَةِ',
  'كَانَ الْمُؤْمِنُونَ صَابِرِينَ',
  'بِسْمِ اللَّهِ نَبْدَأُ الدَّرْسَ',
];

type Mode = 'parser' | 'socratic' | 'ocr' | 'voice';

interface ChatMsg {
  role: 'ustadh' | 'santri';
  text: string;
}

interface FreeIrabAnalyzerProps {
  initialText?: string | null;
  onLookupWord?: (word: string) => void;
}

function buildOfflineSocraticReply(sentence: string, step: number): string {
  const words = analyzeArabicSentence(sentence);
  const first = words[0];
  const rawFirst = stripTashkeel(first?.raw ?? '');
  const isNasikh = ['ان', 'إن', 'كان', 'ليس', 'لعل', 'ليت', 'لكن'].some((n) =>
    stripTashkeel(n) === rawFirst
  );

  if (step === 0) {
    if (isNasikh) {
      return `Bagus! Perhatikan kata pertama «${first?.raw}» — ia adalah ‘Āmil Nasikh (saudara إِنَّ/كَانَ). Pertanyaan 1: Apakah «${first?.raw}» merafa’kan isimnya atau menashabkannya?`;
    }
    if (first?.roleGuess.includes('Fi’il') || first?.roleGuess.includes('Jazm') || first?.roleGuess.includes('Nashab')) {
      return `Perhatikan kata awal kalimat ini («${first?.raw}»). Pertanyaan 1: Apakah kalimat ini cenderung Jumlah Fi’liyyah (diawali fi’il/‘amil fi’il) atau Jumlah Ismiyyah?`;
    }
    return `Mari kita bedah pelan-pelan merujuk kaidah Al-Ajurrumiyyah. Pertanyaan 1: Kata «${first?.raw}» di awal kalimat termasuk Isim, Fi’il, atau Harf?`;
  }
  if (step === 1) {
    const second = words[1];
    return `Lanjut! Sekarang fokus pada kata kedua: «${second?.raw ?? first?.raw}». Menurutmu ia berperan sebagai ${second?.roleGuess ?? 'subjek'}, atau ada ‘āmil lain sebelumnya yang mengubah harakat akhirnya?`;
  }
  const summary = words
    .map((w) => `• ${w.raw} → ${w.roleGuess} (${IRAB_STYLES[w.irabCase].labelId.split(' ')[0]})`)
    .join('\n');
  return `Mumtaz! Berikut rangkuman bedah I’rab kalimat ini (rujukan Audah al-Masalik & Al-Ajurrumiyyah):\n${summary}`;
}

export function FreeIrabAnalyzer({ initialText, onLookupWord }: FreeIrabAnalyzerProps) {
  const [mode, setMode] = useState<Mode>('parser');
  const [input, setInput] = useState(initialText?.trim() || SAMPLES[0]);
  const [parsed, setParsed] = useState<ParsedFreeWord[]>(() =>
    analyzeArabicSentence(initialText?.trim() || SAMPLES[0])
  );
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [engineUsed, setEngineUsed] = useState<'local' | 'ai'>('local');
  const [loading, setLoading] = useState(false);
  const canSpeak = useHasArabicAudio();

  // Socratic Ustadh state
  const [chat, setChat] = useState<ChatMsg[]>(() => [
    { role: 'ustadh', text: buildOfflineSocraticReply(initialText?.trim() || SAMPLES[0], 0) },
  ]);
  const [socraticStep, setSocraticStep] = useState(0);
  const [replyInput, setReplyInput] = useState('');
  const [socraticLoading, setSocraticLoading] = useState(false);

  // OCR Camera state (#29)
  const [ocrPreview, setOcrPreview] = useState<string | null>(null);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrStatus, setOcrStatus] = useState('');
  const [ocrText, setOcrText] = useState('');
  const [ocrBusy, setOcrBusy] = useState(false);
  const camInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Voice practice state (#31)
  const [targetPhrase, setTargetPhrase] = useState('الْعِلْمُ نُورٌ وَالْجَهْلُ ظُلْمَةٌ');
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [wordDiffs, setWordDiffs] = useState<{ word: string; ok: boolean }[]>([]);
  const [recordingBlobUrl, setRecordingBlobUrl] = useState<string | null>(null);
  const [isRecordingFallback, setIsRecordingFallback] = useState(false);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const mediaRecRef = useRef<MediaRecorder | null>(null);

  const handleAnalyze = async (override?: string) => {
    const text = (override ?? input).trim();
    if (!text) return;
    setLoading(true);
    setAiResponse(null);
    setParsed(analyzeArabicSentence(text));
    setEngineUsed('local');

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const res = await fetch('/api/irab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, mode: 'irab' }),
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
      // Static deploy / offline -> local parser seamlessly
    } finally {
      setLoading(false);
    }
  };

  // Support Bookmarklet (?irab=...)
  useEffect(() => {
    if (initialText && initialText.trim()) {
      const cleaned = initialText.trim();
      setInput(cleaned);
      setMode('parser');
      handleAnalyze(cleaned);
      setChat([{ role: 'ustadh', text: buildOfflineSocraticReply(cleaned, 0) }]);
      setSocraticStep(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialText]);

  const sendSocraticReply = async (customText?: string) => {
    const msg = (customText ?? replyInput).trim();
    if (!msg || socraticLoading) return;
    const nextStep = socraticStep + 1;
    setChat((prev) => [...prev, { role: 'santri', text: msg }]);
    setReplyInput('');
    setSocraticLoading(true);
    setSocraticStep(nextStep);

    let ustadhText = buildOfflineSocraticReply(input, nextStep);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const res = await fetch('/api/irab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, mode: 'socratic', step: nextStep, userReply: msg }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = (await res.json()) as { result?: { response?: string } };
        if (data.result?.response) ustadhText = data.result.response;
      }
    } catch {
      // Fallback to offline classical tutor
    } finally {
      setChat((prev) => [...prev, { role: 'ustadh', text: ustadhText }]);
      setSocraticLoading(false);
    }
  };

  // Client-side OCR with dynamic import so initial bundle pays 0 KB!
  const handleOcrFile = async (file?: File | null) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setOcrPreview(url);
    setOcrBusy(true);
    setOcrProgress(5);
    setOcrStatus('Memuat mesin OCR Arab (Tesseract.js)...');
    setOcrText('');

    try {
      const { createWorker } = await import('tesseract.js');
      const worker = await createWorker('ara', 1, {
        logger: (m) => {
          if (typeof m.progress === 'number') {
            setOcrProgress(Math.max(8, Math.round(m.progress * 100)));
          }
          if (m.status) setOcrStatus(`OCR: ${m.status}`);
        },
      });
      const { data } = await worker.recognize(file);
      await worker.terminate();
      setOcrText(data.text.trim());
      setOcrProgress(100);
      setOcrStatus(data.text.trim() ? 'Selesai! Periksa & edit teks sebelum dibedah.' : 'Tidak ada teks Arab terdeteksi.');
    } catch {
      setOcrStatus('Gagal menjalankan OCR (pastikan koneksi tersedia saat pertama kali mengunduh model bahasa Arab).');
    } finally {
      setOcrBusy(false);
    }
  };

  const evaluateTranscript = (spoken: string) => {
    setTranscript(spoken);
    const tWords = targetPhrase.trim().split(/\s+/).filter(Boolean);
    const normSpoken = stripTashkeel(spoken).replace(/\s+/g, ' ').trim();
    const diffs = tWords.map((tw) => ({
      word: tw,
      ok: normSpoken.includes(stripTashkeel(tw)),
    }));
    setWordDiffs(diffs);
    const matched = diffs.filter((d) => d.ok).length;
    const pct = Math.round((matched / Math.max(1, diffs.length)) * 100);
    setVoiceFeedback(
      pct >= 80
        ? `Mumtaz! Kecocokan kata ${pct}% — pelafalan sangat baik.`
        : `Kecocokan kata ${pct}%. Dengarkan contoh lalu coba ulangi perlahan.`
    );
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
      setVoiceFeedback('Browser ini belum mendukung SpeechRecognition; gunakan tombol "Rekam & Bandingkan" di sebelahnya (jalan di semua browser!).');
      return;
    }

    const rec = new SpeechRec();
    rec.lang = 'ar-SA';
    rec.interimResults = false;
    rec.onresult = (e) => evaluateTranscript(e.results[0]?.[0]?.transcript ?? '');
    rec.onerror = () => {
      setVoiceFeedback('Tidak dapat mengakses mikrofon atau suara belum terdengar jelas.');
      setListening(false);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    setTranscript('');
    setWordDiffs([]);
    setVoiceFeedback(null);
    rec.start();
  };

  const toggleRecordFallback = async () => {
    if (isRecordingFallback && mediaRecRef.current) {
      mediaRecRef.current.stop();
      setIsRecordingFallback(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordingBlobUrl(url);
        setVoiceFeedback('Rekaman tersimpan! Putar ulang untuk membandingkan pelafalan.');
        // Optional Whisper API upgrade if Workers AI bound
        try {
          const res = await fetch('/api/transcribe', { method: 'POST', body: blob });
          if (res.ok) {
            const data = (await res.json()) as { result?: { text?: string } };
            if (data.result?.text) evaluateTranscript(data.result.text);
          }
        } catch {
          // ignore if Whisper unbound
        }
      };
      mediaRecRef.current = mr;
      setIsRecordingFallback(true);
      mr.start();
    } catch {
      setVoiceFeedback('Izin mikrofon ditolak atau perangkat tidak memiliki mikrofon.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Wand2 className="h-3 w-3" />
              Bedah Bebas • AI Sokratik • Kamera OCR • Suara
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              Laboratorium Teks Arab Bebas
            </h2>
          </div>

          <div className="grid w-full grid-cols-4 gap-1 rounded-xl bg-stone-100 p-1 sm:flex sm:w-auto dark:bg-slate-800">
            {([
              { id: 'parser', label: 'Bedah', icon: Sparkles },
              { id: 'socratic', label: 'Ustadh', icon: MessageSquareText },
              { id: 'ocr', label: 'OCR', icon: ScanText },
              { id: 'voice', label: 'Suara', icon: Mic },
            ] as const).map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setMode(t.id)}
                  className={`cursor-pointer inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[11px] font-bold sm:px-2.5 sm:py-1 sm:text-xs ${
                    mode === t.id
                      ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PARSER MODE */}
        {mode === 'parser' && (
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
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap">
                {SAMPLES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setInput(s);
                      handleAnalyze(s);
                      setChat([{ role: 'ustadh', text: buildOfflineSocraticReply(s, 0) }]);
                      setSocraticStep(0);
                    }}
                    className="cursor-pointer shrink-0 rounded-lg border border-stone-200 bg-[#FAF9F6] px-2 py-1 font-arabic text-xs font-bold text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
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
        )}

        {/* SOCRATIC USTADH MODE (#31) */}
        {mode === 'socratic' && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/50 px-3.5 py-2.5 dark:border-indigo-900 dark:bg-indigo-950/30">
              <div dir="rtl" className="font-arabic text-xl font-bold text-indigo-950 dark:text-white">
                {input}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSocraticStep(0);
                  setChat([{ role: 'ustadh', text: buildOfflineSocraticReply(input, 0) }]);
                }}
                className="cursor-pointer inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-slate-700 ring-1 ring-stone-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>

            <div className="max-h-72 space-y-2 overflow-y-auto rounded-2xl border border-stone-200 bg-[#FAF9F6] p-3 dark:border-slate-800 dark:bg-slate-950">
              {chat.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'santri' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.role === 'santri'
                        ? 'bg-indigo-600 font-semibold text-white'
                        : 'border border-stone-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {socraticLoading && (
                <div className="text-[11px] italic text-slate-400">Ustadh sedang menyiapkan tanggapan…</div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['Isim di awal (Mubtada’)', 'Diawali ‘Āmil Nasikh', 'Jumlah Fi’liyyah', 'Tunjukkan rangkuman'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendSocraticReply(chip)}
                  className="cursor-pointer rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={replyInput}
                onChange={(e) => setReplyInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') sendSocraticReply();
                }}
                placeholder="Tulis jawaban analisismu..."
                className="flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="button"
                onClick={() => sendSocraticReply()}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white"
              >
                <Send className="h-3.5 w-3.5" /> Kirim
              </button>
            </div>
          </div>
        )}

        {/* CAMERA OCR MODE (#29) */}
        {mode === 'ocr' && (
          <div className="mt-4 space-y-3">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Foto halaman <strong>kitab kuning</strong> atau pilih gambar teks Arab → mesin <strong>Tesseract.js</strong> mengekstrak teks langsung di browser (tanpa mengunggah gambar ke server mana pun).
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={ocrBusy}
                onClick={() => camInputRef.current?.click()}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                <Camera className="h-3.5 w-3.5" /> Buka Kamera
              </button>
              <button
                type="button"
                disabled={ocrBusy}
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-indigo-400 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Upload className="h-3.5 w-3.5" /> Pilih Foto Kitab
              </button>
              <input
                ref={camInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => handleOcrFile(e.target.files?.[0])}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleOcrFile(e.target.files?.[0])}
              />
            </div>

            {ocrPreview && (
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 p-2 dark:border-slate-800 dark:bg-slate-950">
                <img src={ocrPreview} alt="Preview scan kitab" className="mx-auto max-h-48 rounded-xl object-contain" />
              </div>
            )}

            {ocrStatus && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  <span>{ocrStatus}</span>
                  <span>{ocrProgress}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${ocrProgress}%` }} />
                </div>
              </div>
            )}

            <textarea
              dir="rtl"
              rows={3}
              value={ocrText}
              onChange={(e) => setOcrText(e.target.value)}
              placeholder="Hasil teks Arab OCR akan muncul di sini dan bisa Anda rapikan..."
              className="font-arabic w-full rounded-2xl border border-stone-300 bg-[#FAF9F6] p-3 text-right text-xl font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {ocrText.trim() && (
              <button
                type="button"
                onClick={() => {
                  setInput(ocrText.trim());
                  setMode('parser');
                  handleAnalyze(ocrText.trim());
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Sparkles className="h-3.5 w-3.5" /> Bedah I’rab Hasil Scan
              </button>
            )}
          </div>
        )}

        {/* VOICE MODE (#31) */}
        {mode === 'voice' && (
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
                {canSpeak && (
                  <button
                    type="button"
                    onClick={() => speakArabic(targetPhrase)}
                    className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Dengar Contoh
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleVoicePractice}
                  className={`cursor-pointer inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white ${
                    listening ? 'bg-rose-600 animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  {listening ? 'Hentikan' : 'Cek Pelafalan'}
                </button>
                <button
                  type="button"
                  onClick={toggleRecordFallback}
                  className={`cursor-pointer inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                    isRecordingFallback
                      ? 'border-rose-500 bg-rose-50 text-rose-700 animate-pulse'
                      : 'border-stone-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <Mic className="h-3.5 w-3.5" />
                  {isRecordingFallback ? 'Stop Rekam' : 'Rekam & Bandingkan'}
                </button>
              </div>
            </div>

            {recordingBlobUrl && (
              <div className="rounded-xl border border-stone-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="mb-1.5 text-[10px] font-bold text-slate-500">Rekaman Suara Anda:</div>
                <audio controls src={recordingBlobUrl} className="h-9 w-full" />
              </div>
            )}

            {wordDiffs.length > 0 && (
              <div dir="rtl" className="flex flex-wrap justify-center gap-2">
                {wordDiffs.map((d, i) => (
                  <span
                    key={`${d.word}-${i}`}
                    className={`rounded-xl border px-3 py-1 font-arabic text-xl font-bold ${
                      d.ok
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                    }`}
                  >
                    {d.word}
                  </span>
                ))}
              </div>
            )}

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
                    <div className="flex items-center gap-1">
                      {onLookupWord && (
                        <button
                          type="button"
                          onClick={() => onLookupWord(w.raw)}
                          title="Lihat akar kata di Mu’jam"
                          className="cursor-pointer inline-flex items-center gap-0.5 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 hover:bg-white dark:bg-slate-900/80 dark:text-amber-300"
                        >
                          <BookA className="h-2.5 w-2.5" /> Akar
                        </button>
                      )}
                      <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-extrabold text-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
                        {st.labelId.split(' ')[0]}
                      </span>
                    </div>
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
