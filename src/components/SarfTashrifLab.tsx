import { useEffect, useMemo, useState } from 'react';
import { Languages, Volume2, Sparkles, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import {
  DHAMIR_14,
  VERB_PRESETS,
  detectTsulatsiBab,
  generateCustomShahih,
  type MazidBabId,
  type VerbPreset,
} from '../utils/sarfEngine';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

type SubView = 'istilahi' | 'lughawi' | 'quiz';

interface SarfTashrifLabProps {
  onEarnXp: (key: string, amount: number) => void;
}

const BAB_OPTIONS: { id: MazidBabId; label: string }[] = [
  { id: 'bab1-u', label: 'فَعَلَ - يَفْعُلُ (Tsulatsi Bab 1)' },
  { id: 'bab2-i', label: 'فَعَلَ - يَفْعِلُ (Tsulatsi Bab 2)' },
  { id: 'bab3-a', label: 'فَعَلَ - يَفْعَلُ (Tsulatsi Bab 3)' },
  { id: 'bab4-ia', label: 'فَعِلَ - يَفْعَلُ (Tsulatsi Bab 4)' },
  { id: 'bab5-uu', label: 'فَعُلَ - يَفْعُلُ (Tsulatsi Bab 5 • Lazim)' },
  { id: 'bab6-ii', label: 'فَعِلَ - يَفْعِلُ (Tsulatsi Bab 6)' },
  { id: 'faala', label: 'فَعَّلَ - يُفَعِّلُ (Mazid II)' },
  { id: 'faaala', label: 'فَاعَلَ - يُفَاعِلُ (Mazid III)' },
  { id: 'afala', label: 'أَفْعَلَ - يُفْعِلُ (Mazid IV)' },
  { id: 'tafaala', label: 'تَفَعَّلَ - يَتَفَعَّلُ (Mazid V)' },
  { id: 'tafaaala', label: 'تَفَاعَلَ - يَتَفَاعَلُ (Mazid VI)' },
  { id: 'infala', label: 'اِنْفَعَلَ - يَنْفَعِلُ (Mazid VII • Lazim)' },
  { id: 'iftala', label: 'اِفْتَعَلَ - يَفْتَعِلُ (Mazid VIII)' },
  { id: 'istafala', label: 'اِسْتَفْعَلَ - يَسْتَفْعِلُ (Mazid X)' },
];

export function SarfTashrifLab({ onEarnXp }: SarfTashrifLabProps) {
  const [catFilter, setCatFilter] = useState<'all' | VerbPreset['category']>('all');
  const [selectedId, setSelectedId] = useState<string>(VERB_PRESETS[0].id);
  const [useCustom, setUseCustom] = useState(false);
  const [rootF, setRootF] = useState('ف');
  const [rootA, setRootA] = useState('ت');
  const [rootL, setRootL] = useState('ح');
  const [customBab, setCustomBab] = useState<MazidBabId>('bab3-a');
  const [view, setView] = useState<SubView>('istilahi');
  const canSpeak = useHasArabicAudio();

  const detectedBab = useMemo(
    () => detectTsulatsiBab(rootF, rootA, rootL),
    [rootF, rootA, rootL]
  );

  useEffect(() => {
    if (useCustom && detectedBab) {
      setCustomBab(detectedBab.bab);
    }
  }, [useCustom, detectedBab]);

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<string | null>(null);

  const filteredPresets = useMemo(
    () => (catFilter === 'all' ? VERB_PRESETS : VERB_PRESETS.filter((v) => v.category === catFilter)),
    [catFilter]
  );

  const verb: VerbPreset = useMemo(() => {
    if (useCustom) return generateCustomShahih(rootF, rootA, rootL, customBab);
    return VERB_PRESETS.find((v) => v.id === selectedId) ?? VERB_PRESETS[0];
  }, [useCustom, rootF, rootA, rootL, customBab, selectedId]);

  const istilahiCards = [
    { label: 'Fi’il Madhi Ma’ruf', ar: verb.istilahi.madhiMaruf, desc: 'Lampau (aktif)' },
    { label: 'Fi’il Mudhari’ Ma’ruf', ar: verb.istilahi.mudhariMaruf, desc: 'Kini/depan (aktif)' },
    { label: 'Fi’il Madhi Majhul', ar: verb.istilahi.madhiMajhul, desc: 'Lampau (pasif)' },
    { label: 'Fi’il Mudhari’ Majhul', ar: verb.istilahi.mudhariMajhul, desc: 'Kini/depan (pasif)' },
    { label: 'Mashdar', ar: verb.istilahi.mashdar, desc: 'Kata benda abstrak' },
    { label: 'Isim Fa’il', ar: verb.istilahi.isimFail, desc: 'Pelaku' },
    { label: 'Isim Maf’ul', ar: verb.istilahi.isimMaful, desc: 'Yang dikenai' },
    { label: 'Fi’il Amr', ar: verb.istilahi.amr, desc: 'Perintah' },
    { label: 'Fi’il Nahyi', ar: verb.istilahi.nahyi, desc: 'Larangan' },
    { label: 'Isim Makan/Zaman', ar: verb.istilahi.isimMakan, desc: 'Tempat / waktu' },
    {
      label: 'Isim Alat',
      ar: verb.istilahi.isimAlat ?? '—',
      desc: verb.istilahi.isimAlat ? 'Alat perbuatan' : (verb.istilahi.isimAlatNote ?? 'Tidak ada pada bab ini'),
      disabled: !verb.istilahi.isimAlat,
    },
  ];

  // Deterministic quiz question from current verb
  const quizItem = useMemo(() => {
    const dIdx = (quizSeed * 5 + 2) % 14;
    const isMudhari = quizSeed % 2 === 1;
    const answer = isMudhari ? verb.mudhari14[dIdx] : verb.madhi14[dIdx];
    const pool = isMudhari ? verb.mudhari14 : verb.madhi14;
    const distractors: string[] = [];
    for (let offset = 1; distractors.length < 3 && offset < 14; offset++) {
      const cand = pool[(dIdx + offset * 2) % 14];
      if (cand !== answer && !distractors.includes(cand)) distractors.push(cand);
    }
    const options = [answer, ...distractors].sort((a, b) =>
      ((a.charCodeAt(0) + quizSeed) % 7) - ((b.charCodeAt(0) + quizSeed) % 7)
    );
    return {
      prompt: `Bentuk ${isMudhari ? 'Fi’il Mudhari’' : 'Fi’il Madhi'} dari «${verb.label}» untuk dhamir:`,
      dhamir: DHAMIR_14[dIdx],
      answer,
      options,
    };
  }, [verb, quizSeed]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Languages className="h-3 w-3" />
              Lab Sharaf & Mesin Tashrif (Shahih • Mu’tal • Mazid)
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              Tashrif Istilahi & 14 Dhamir Lughawi
            </h2>
          </div>

          <div className="flex gap-1 rounded-xl bg-stone-100 p-1 dark:bg-slate-800">
            {([
              { id: 'istilahi', label: 'Istilahi' },
              { id: 'lughawi', label: '14 Dhamir' },
              { id: 'quiz', label: 'Kuis' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold whitespace-nowrap transition-colors ${
                  view === tab.id
                    ? 'bg-white text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-3.5 flex gap-1 overflow-x-auto no-scrollbar pb-0.5">
          {([
            { id: 'all', label: `Semua (${VERB_PRESETS.length})` },
            { id: 'shahih', label: 'Shahih' },
            { id: 'mutal', label: 'Mu’tal' },
            { id: 'mahmuz-lafif', label: 'Mahmuz & Lafif' },
            { id: 'mazid', label: 'Mazid' },
            { id: 'rubai', label: 'Ruba’i' },
          ] as const).map((cf) => (
            <button
              key={cf.id}
              type="button"
              onClick={() => {
                setCatFilter(cf.id);
                setUseCustom(false);
                const first = cf.id === 'all' ? VERB_PRESETS[0] : VERB_PRESETS.find((v) => v.category === cf.id);
                if (first) setSelectedId(first.id);
              }}
              className={`cursor-pointer shrink-0 rounded-lg border px-2.5 py-1 text-[10px] font-bold whitespace-nowrap transition-colors ${
                catFilter === cf.id
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                  : 'border-stone-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cf.label}
            </button>
          ))}
        </div>

        {/* Preset Verbs Strip */}
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
          {filteredPresets.map((v) => {
            const active = !useCustom && selectedId === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setUseCustom(false);
                  setSelectedId(v.id);
                  setChosenOpt(null);
                }}
                className={`cursor-pointer inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <span dir="rtl" className="font-arabic text-base font-bold leading-none">
                  {v.label}
                </span>
                <span className="text-[10px] opacity-80">{v.meaningId.split('/')[0].trim()}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setUseCustom((c) => !c)}
            className={`cursor-pointer inline-flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold whitespace-nowrap ${
              useCustom
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-dashed border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Akar Kustom
          </button>
        </div>

        {/* Custom 3-letter root builder */}
        {useCustom && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900 dark:bg-emerald-950/30">
            <span className="text-[11px] font-bold text-emerald-900 dark:text-emerald-300">
              Akar (ف - ع - ل):
            </span>
            <div dir="rtl" className="flex items-center gap-1.5">
              <input
                value={rootF}
                onChange={(e) => setRootF(e.target.value.slice(0, 1))}
                aria-label="Huruf Fa Fi'il"
                className="font-arabic h-9 w-9 rounded-lg border border-emerald-300 bg-white text-center text-lg font-bold dark:border-emerald-800 dark:bg-slate-900 dark:text-white"
              />
              <input
                value={rootA}
                onChange={(e) => setRootA(e.target.value.slice(0, 1))}
                aria-label="Huruf Ain Fi'il"
                className="font-arabic h-9 w-9 rounded-lg border border-emerald-300 bg-white text-center text-lg font-bold dark:border-emerald-800 dark:bg-slate-900 dark:text-white"
              />
              <input
                value={rootL}
                onChange={(e) => setRootL(e.target.value.slice(0, 1))}
                aria-label="Huruf Lam Fi'il"
                className="font-arabic h-9 w-9 rounded-lg border border-emerald-300 bg-white text-center text-lg font-bold dark:border-emerald-800 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <select
              value={customBab}
              onChange={(e) => setCustomBab(e.target.value as MazidBabId)}
              aria-label="Pilih wazan Bab Sharaf"
              className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:border-emerald-800 dark:bg-slate-900 dark:text-slate-100"
            >
              {BAB_OPTIONS.map((b) => (
                <option key={b.id} value={b.id}>{b.label}</option>
              ))}
            </select>
            {detectedBab && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-extrabold text-white">
                <Sparkles className="h-3 w-3" />
                Otomatis: {detectedBab.label} ({detectedBab.confidence === 'kamus' ? 'Kamus' : 'Huruf Halq'})
              </span>
            )}
          </div>
        )}

        {/* Active Verb Info Strip */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAF9F6] px-3.5 py-2.5 ring-1 ring-stone-200/80 dark:bg-slate-950 dark:ring-slate-800">
          <div>
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              {verb.babLabel}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Arti: {verb.meaningId} • Akar: <span dir="rtl" className="font-arabic font-bold">{verb.rootAr}</span>
            </div>
          </div>
          {canSpeak && (
            <button
              type="button"
              onClick={() => speakArabic(`${verb.istilahi.madhiMaruf} ${verb.istilahi.mudhariMaruf} ${verb.istilahi.mashdar}`)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
            >
              <Volume2 className="h-3.5 w-3.5" /> Dengar
            </button>
          )}
        </div>

        {/* Jembatan Sharf -> Nahwu (shows on EVERY verb) */}
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs dark:border-emerald-900/70 dark:bg-emerald-950/30">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
              Jembatan Sharf → Nahwu
            </span>
            <span className="font-bold text-emerald-900 dark:text-emerald-300">
              {verb.nahwuBridge?.transitivity ?? (verb.category === 'mazid' ? 'Cenderung Muta’addi (Butuh Maf’ul)' : 'Kaidah Fi’il & Isim Musytaq')}
            </span>
          </div>
          <div dir="rtl" className="font-arabic mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
            {verb.nahwuBridge?.isimFailExampleAr ?? `${verb.istilahi.madhiMaruf} — ${verb.istilahi.isimFail} — ${verb.istilahi.mashdar}`}
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
            {verb.nahwuBridge
              ? `${verb.nahwuBridge.isimFailNoteId} • Tip: ${verb.nahwuBridge.syntaxTipId}`
              : `Isim Fa’il (${verb.istilahi.isimFail}) dapat beramal merafa’kan fa’il/menashabkan maf’ul bila bertanwin atau ber-ال, sedangkan Mashdar (${verb.istilahi.mashdar}) sering berperan sebagai Maf’ul Mutlaq.`}
          </p>
        </div>
      </div>

      {/* ISTILAHI VIEW */}
      {view === 'istilahi' && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {istilahiCards.map((c) => {
            const isMissing = c.ar === '—';
            return (
              <button
                key={c.label}
                type="button"
                disabled={isMissing || !canSpeak}
                onClick={() => !isMissing && speakArabic(c.ar)}
                className={`rounded-2xl border p-3 text-center shadow-xs transition-all ${
                  isMissing
                    ? 'cursor-default border-dashed border-stone-300 bg-stone-50/70 dark:border-slate-700 dark:bg-slate-900/50'
                    : 'cursor-pointer border-stone-200 bg-white hover:border-indigo-300 hover:shadow-sm disabled:cursor-default dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  {c.label}
                </div>
                <div dir="rtl" className={`font-arabic arabic-scalable mt-1.5 text-xl font-bold sm:text-2xl ${isMissing ? 'text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white'}`}>
                  {c.ar}
                </div>
                <div className="mt-1 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                  {c.desc}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* 14-DHAMIR LUGHAWI VIEW */}
      {view === 'lughawi' && (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[460px] border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF9F6] text-[11px] font-extrabold uppercase text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                <th className="border-b border-stone-200 px-3 py-2.5 text-left dark:border-slate-800">Dhamir</th>
                <th className="border-b border-stone-200 px-3 py-2.5 text-right dark:border-slate-800">Fi’il Madhi</th>
                <th className="border-b border-stone-200 px-3 py-2.5 text-right dark:border-slate-800">Fi’il Mudhari’</th>
                <th className="border-b border-stone-200 px-3 py-2.5 text-right dark:border-slate-800">Fi’il Amr</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
              {DHAMIR_14.map((d, i) => {
                const amrRow = verb.amr6.find((a) => i >= 6 && i <= 11 && (
                  (i === 6 && a.dhamir === 'أَنْتَ') ||
                  (i === 7 && a.dhamir === 'أَنْتُمَا') ||
                  (i === 8 && a.dhamir === 'أَنْتُمْ') ||
                  (i === 9 && a.dhamir === 'أَنْتِ') ||
                  (i === 10 && a.dhamir === 'أَنْتُمَا (ث)') ||
                  (i === 11 && a.dhamir === 'أَنْتُنَّ')
                ));
                return (
                  <tr key={d.key} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20">
                    <td className="px-3 py-2">
                      <span dir="rtl" className="font-arabic text-base font-bold text-indigo-800 dark:text-indigo-300">
                        {d.ar}
                      </span>
                      <span className="ml-2 text-[10px] text-slate-500 dark:text-slate-400">
                        {d.id}
                      </span>
                    </td>
                    <td dir="rtl" className="font-arabic px-3 py-2 text-right text-lg font-bold text-slate-900 dark:text-white">
                      {verb.madhi14[i]}
                    </td>
                    <td dir="rtl" className="font-arabic px-3 py-2 text-right text-lg font-bold text-emerald-800 dark:text-emerald-300">
                      {verb.mudhari14[i]}
                    </td>
                    <td dir="rtl" className="font-arabic px-3 py-2 text-right text-lg font-bold text-amber-800 dark:text-amber-300">
                      {amrRow ? amrRow.form : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* QUIZ VIEW */}
      {view === 'quiz' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              Uji Cepat Tashrif (+10 XP)
            </span>
            <button
              type="button"
              onClick={() => {
                setQuizSeed((s) => s + 1);
                setChosenOpt(null);
              }}
              className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RefreshCw className="h-3 w-3" /> Soal Baru
            </button>
          </div>
          <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
            {quizItem.prompt}{' '}
            <span dir="rtl" className="font-arabic rounded-md bg-indigo-50 px-2 py-0.5 text-lg text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
              {quizItem.dhamir.ar}
            </span>{' '}
            <span className="text-xs font-medium text-slate-500">({quizItem.dhamir.id})</span>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {quizItem.options.map((opt) => {
              const isSelected = chosenOpt === opt;
              const isCorrect = opt === quizItem.answer;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setChosenOpt(opt);
                    if (isCorrect) {
                      onEarnXp(`sarf-quiz-${verb.id}-${quizSeed}`, 10);
                      speakArabic(opt);
                    }
                  }}
                  className={`cursor-pointer flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 font-arabic text-2xl font-bold transition-all ${
                    chosenOpt && isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : isSelected && !isCorrect
                        ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-stone-200 bg-[#FAF9F6] text-slate-900 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                  }`}
                >
                  <span>{opt}</span>
                  {chosenOpt && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  {isSelected && !isCorrect && <XCircle className="h-4 w-4 text-rose-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
