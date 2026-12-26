import { useMemo, useState } from 'react';
import { Bug, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { speakArabic } from '../utils/arabic';

interface DetectiveCase {
  id: string;
  level: 1 | 2 | 3;
  titleId: string;
  words: string[];
  wrongIndex: number;
  fixOptions: { arabic: string; label: string; isCorrect: boolean }[];
  explanationId: string;
}

const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'det-1', level: 1, titleId: 'Jebakan Fa’il Marfu’',
    words: ['كَتَبَ', 'الطَّالِبَ', 'الدَّرْسَ', 'فِي', 'الْفَصْلِ'],
    wrongIndex: 1,
    fixOptions: [
      { arabic: 'الطَّالِبُ', label: 'Dhammah (Fa’il Marfu’)', isCorrect: true },
      { arabic: 'الطَّالِبِ', label: 'Kasrah (Majrur)', isCorrect: false },
      { arabic: 'الطَّالِبًا', label: 'Fathatain', isCorrect: false },
    ],
    explanationId: 'Kata «الطَّالِبُ» adalah pelaku (Fa’il) dari كَتَبَ sehingga wajib Marfu’ dengan Dhammah.',
  },
  {
    id: 'det-2', level: 1, titleId: 'Jebakan Mudhaf Ilaih',
    words: ['بَابُ', 'الْمَسْجِدَ', 'مَفْتُوحٌ'],
    wrongIndex: 1,
    fixOptions: [
      { arabic: 'الْمَسْجِدِ', label: 'Kasrah (Mudhaf Ilaih)', isCorrect: true },
      { arabic: 'الْمَسْجِدُ', label: 'Dhammah', isCorrect: false },
      { arabic: 'الْمَسْجِدٍ', label: 'Kasratain (salah karena ada ال)', isCorrect: false },
    ],
    explanationId: 'Mudhaf Ilaih wajib Majrur; karena ada Alif-Lam, tandanya Kasrah tunggal tanpa tanwin (الْمَسْجِدِ).',
  },
  {
    id: 'det-3', level: 1, titleId: 'Jebakan Jamak Mudzakkar setelah Huruf Jar',
    words: ['سَلَّمْتُ', 'عَلَى', 'الْمُعَلِّمُونَ'],
    wrongIndex: 2,
    fixOptions: [
      { arabic: 'الْمُعَلِّمِينَ', label: 'Ya’ (Majrur)', isCorrect: true },
      { arabic: 'الْمُعَلِّمُونِ', label: 'Wawu + Kasrah', isCorrect: false },
      { arabic: 'الْمُعَلِّمَ', label: 'Fathah', isCorrect: false },
    ],
    explanationId: 'Jamak Mudzakkar Salim ketika dijarkan oleh عَلَى wajib memakai huruf Ya’ (الْمُعَلِّمِينَ).',
  },
  {
    id: 'det-4', level: 2, titleId: 'Jebakan Inna + Ma Kaffah',
    words: ['إِنَّمَا', 'الْمُؤْمِنِينَ', 'إِخْوَةٌ'],
    wrongIndex: 1,
    fixOptions: [
      { arabic: 'الْمُؤْمِنُونَ', label: 'Wawu (Mubtada’ Marfu’)', isCorrect: true },
      { arabic: 'الْمُؤْمِنَانِ', label: 'Alif (Mutsanna)', isCorrect: false },
      { arabic: 'الْمُؤْمِنَ', label: 'Fathah', isCorrect: false },
    ],
    explanationId: 'Masuknya مَا Kaffah pada إِنَّمَا menahan amal Nashab Inna, sehingga الْمُؤْمِنُونَ kembali Marfu’ sebagai Mubtada’!',
  },
  {
    id: 'det-5', level: 2, titleId: 'Jebakan Khabar Kana',
    words: ['كَانَ', 'الْجَوُّ', 'بَارِدٌ', 'الْيَوْمَ'],
    wrongIndex: 2,
    fixOptions: [
      { arabic: 'بَارِدًا', label: 'Fathatain (Khabar Kana Manshub)', isCorrect: true },
      { arabic: 'بَارِدٍ', label: 'Kasratain', isCorrect: false },
      { arabic: 'بَارِدَ', label: 'Fathah tanpa tanwin', isCorrect: false },
    ],
    explanationId: 'كَانَ merafa’kan Isimnya (الْجَوُّ) dan menashabkan Khabarnya (بَارِدًا).',
  },
  {
    id: 'det-6', level: 2, titleId: 'Jebakan La Nafiyah lil-Jins',
    words: ['لَا', 'رَجُلًا', 'فِي', 'الدَّارِ'],
    wrongIndex: 1,
    fixOptions: [
      { arabic: 'رَجُلَ', label: 'Mabni Fathah TANPA tanwin', isCorrect: true },
      { arabic: 'رَجُلٌ', label: 'Dhammatain', isCorrect: false },
      { arabic: 'رَجُلٍ', label: 'Kasratain', isCorrect: false },
    ],
    explanationId: 'Isim La Nafiyah lil-Jins yang mufrad (bukan Mudhaf/Syabih) Mabni atas Fathah tanpa Tanwin!',
  },
  {
    id: 'det-7', level: 2, titleId: 'Jebakan Istitsna’ Mufarragh',
    words: ['مَا', 'حَضَرَ', 'إِلَّا', 'زَيْدًا'],
    wrongIndex: 3,
    fixOptions: [
      { arabic: 'زَيْدٌ', label: 'Dhammatain (Fa’il Marfu’)', isCorrect: true },
      { arabic: 'زَيْدٍ', label: 'Kasratain', isCorrect: false },
      { arabic: 'زَيْدُ', label: 'Dhammah tanpa tanwin', isCorrect: false },
    ],
    explanationId: 'Pada Istitsna’ Naqish Manfi, tutup مَا dan إِلَّا → tersisa «حَضَرَ زَيْدٌ» (Fa’il Marfu’!).',
  },
  {
    id: 'det-8', level: 2, titleId: 'Jebakan Jazm Fi’il Mu’tall Akhir',
    words: ['لَمْ', 'يَدْعُو', 'المُسْلِمُ', 'غَيْرَ', 'اللَّهِ'],
    wrongIndex: 1,
    fixOptions: [
      { arabic: 'يَدْعُ', label: 'Buang huruf ‘Illat Wawu', isCorrect: true },
      { arabic: 'يَدْعُوَ', label: 'Fathah pada Wawu', isCorrect: false },
      { arabic: 'يَدْعُوْ', label: 'Sukun pada Wawu', isCorrect: false },
    ],
    explanationId: 'Tanda Jazm bagi Fi’il Mudhari’ Mu’tall Akhir adalah membuang huruf ‘Illat (لَمْ يَدْعُ).',
  },
  {
    id: 'det-9', level: 2, titleId: 'Jebakan Fi’il Syuru’ + An',
    words: ['شَرَعَ', 'الطَّالِبُ', 'أَنْ', 'يَقْرَأَ'],
    wrongIndex: 2,
    fixOptions: [
      { arabic: '(Hapus أَنْ → يَقْرَأُ)', label: 'Af’al Syuru’ haram pakai أَنْ!', isCorrect: true },
      { arabic: 'لَنْ', label: 'Ganti dengan لَنْ', isCorrect: false },
      { arabic: 'كَيْ', label: 'Ganti dengan كَيْ', isCorrect: false },
    ],
    explanationId: 'Seluruh Af’al asy-Syuru’ (شَرَعَ، بَدَأَ، جَعَلَ، أَخَذَ، طَفِقَ) melarang masuknya أَنْ pada Khabarnya.',
  },
  {
    id: 'det-10', level: 3, titleId: 'Jebakan Mamnu’ min ash-Sharf',
    words: ['صَلَّيْنَا', 'فِي', 'مَسَاجِدٍ', 'كَثِيرَةٍ'],
    wrongIndex: 2,
    fixOptions: [
      { arabic: 'مَسَاجِدَ', label: 'Fathah tanpa tanwin (Shighah Muntaha)', isCorrect: true },
      { arabic: 'مَسَاجِدِ', label: 'Kasrah (hanya bila ada الـ/Idhafah)', isCorrect: false },
      { arabic: 'مَسَاجِدُ', label: 'Dhammah', isCorrect: false },
    ],
    explanationId: 'مَسَاجِد adalah Shighah Muntaha al-Jumu’ (Mamnu’ min ash-Sharf) tanpa الـ dan tanpa Idhafah, maka tanda Jarnya Fathah.',
  },
  {
    id: 'det-11', level: 3, titleId: 'Jebakan Munada Mudhaf',
    words: ['يَا', 'عَبْدُ', 'اللَّهِ،', 'اجْتَهِدْ!'],
    wrongIndex: 1,
    fixOptions: [
      { arabic: 'عَبْدَ', label: 'Fathah (Munada Mudhaf Manshub)', isCorrect: true },
      { arabic: 'عَبْدِ', label: 'Kasrah', isCorrect: false },
      { arabic: 'عَبْدًا', label: 'Tanwin (salah karena Mudhaf)', isCorrect: false },
    ],
    explanationId: 'Munada Mudhaf seperti «يَا عَبْدَ اللَّهِ» dan «يَا رَبَّنَا» wajib Manshub (Fathah tanpa tanwin).',
  },
  {
    id: 'det-12', level: 3, titleId: 'Jebakan Ikhtishash',
    words: ['نَحْنُ', 'طُلَّابُ', 'الْعِلْمِ', 'نُحِبُّ', 'النَّحْوَ'],
    wrongIndex: 1,
    fixOptions: [
      { arabic: 'طُلَّابَ', label: 'Fathah (Ikhtishash Manshub)', isCorrect: true },
      { arabic: 'طُلَّابِ', label: 'Kasrah', isCorrect: false },
      { arabic: 'طُلَّابًا', label: 'Tanwin', isCorrect: false },
    ],
    explanationId: 'Karena Khabar dari نَحْنُ sudah hadir (نُحِبُّ النَّحْوَ), maka «طُلَّابَ الْعِلْمِ» adalah sisipan Ikhtishash yang dinashabkan oleh «أَخُصُّ» mahdzuf.',
  },
];

interface IrabDetectiveLabProps {
  onEarnXp: (key: string, amount: number) => void;
}

export function IrabDetectiveLab({ onEarnXp }: IrabDetectiveLabProps) {
  const [levelFilter, setLevelFilter] = useState<1 | 2 | 3 | 'all'>('all');
  const [idx, setIdx] = useState(0);
  const [pickedWordIdx, setPickedWordIdx] = useState<number | null>(null);
  const [pickedFix, setPickedFix] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const cases = useMemo(
    () => (levelFilter === 'all' ? DETECTIVE_CASES : DETECTIVE_CASES.filter((c) => c.level === levelFilter)),
    [levelFilter]
  );

  const current = cases[idx % cases.length] ?? DETECTIVE_CASES[0];
  const foundBug = pickedWordIdx === current.wrongIndex;
  const fixedCorrectly = Boolean(current.fixOptions.find((f) => f.arabic === pickedFix && f.isCorrect));

  const handleNext = () => {
    setIdx((i) => (i + 1) % cases.length);
    setPickedWordIdx(null);
    setPickedFix(null);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
              <Bug className="h-3 w-3" />
              Mini-Game Detektif Kesalahan I’rab
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
              Temukan Jebakan Harakat & Perbaiki!
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Di setiap kalimat di bawah tersembunyi <span className="font-bold">1 kata salah I’rab</span>. Klik kata yang keliru, lalu pilih perbaikannya!
            </p>
          </div>
          <div className="flex items-center gap-1">
            {(['all', 1, 2, 3] as const).map((lv) => (
              <button
                key={String(lv)}
                type="button"
                onClick={() => {
                  setLevelFilter(lv);
                  setIdx(0);
                  setPickedWordIdx(null);
                  setPickedFix(null);
                }}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                  levelFilter === lv
                    ? 'border-rose-600 bg-rose-600 text-white'
                    : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {lv === 'all' ? 'Semua' : `L${lv}`}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          Kasus {(idx % cases.length) + 1}/{cases.length} • Berhasil dipecahkan: <span className="text-emerald-700 dark:text-emerald-400">{solvedIds.length}/{DETECTIVE_CASES.length}</span>
        </div>
      </div>

      {/* Stage */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
            Level {current.level} • {current.titleId}
          </span>
          <button
            type="button"
            onClick={() => {
              setPickedWordIdx(null);
              setPickedFix(null);
            }}
            className="cursor-pointer inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-indigo-600"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>

        <div dir="rtl" className="flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-stone-200 bg-[#FAF9F6] px-3 py-7 sm:gap-3.5 dark:border-slate-800 dark:bg-slate-950">
          {current.words.map((w, i) => {
            const isPicked = pickedWordIdx === i;
            const isBug = i === current.wrongIndex;
            return (
              <button
                key={`${current.id}-${i}`}
                type="button"
                onClick={() => {
                  if (!foundBug) setPickedWordIdx(i);
                }}
                className={`cursor-pointer rounded-2xl border-2 px-3.5 py-2.5 font-arabic arabic-scalable text-2xl font-bold transition-all sm:text-3xl ${
                  isPicked && isBug
                    ? fixedCorrectly
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-amber-500 bg-amber-50 text-amber-900 ring-2 ring-amber-300 dark:bg-amber-950/60 dark:text-amber-200'
                    : isPicked && !isBug
                      ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                      : 'border-stone-200 bg-white text-slate-900 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
                }`}
              >
                {fixedCorrectly && isBug
                  ? current.fixOptions.find((f) => f.isCorrect)?.arabic.split(' ')[0] ?? w
                  : w}
              </button>
            );
          })}
        </div>

        {pickedWordIdx !== null && !foundBug && (
          <div className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
            Kata itu sudah benar! Coba klik kata lain yang harakat/tanda I’rabnya janggal.
          </div>
        )}

        {foundBug && (
          <div className="mt-4 space-y-3">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              Ketemu! Kata «<span dir="rtl" className="font-arabic text-base">{current.words[current.wrongIndex]}</span>» memang keliru. Pilih perbaikan yang sahih:
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {current.fixOptions.map((opt) => {
                const chosen = pickedFix === opt.arabic;
                return (
                  <button
                    key={opt.arabic}
                    type="button"
                    onClick={() => {
                      setPickedFix(opt.arabic);
                      if (opt.isCorrect) {
                        if (!solvedIds.includes(current.id)) {
                          setSolvedIds((prev) => [...prev, current.id]);
                        }
                        onEarnXp(`detective-${current.id}`, 15);
                        speakArabic(
                          current.words
                            .map((w, i) => (i === current.wrongIndex ? opt.arabic.replace(/\(.*\)/g, '').trim() : w))
                            .join(' ')
                        );
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border-2 p-3 text-center transition-all ${
                      pickedFix && opt.isCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : chosen && !opt.isCorrect
                          ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                          : 'border-stone-200 bg-[#FAF9F6] hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                    }`}
                  >
                    <div dir="rtl" className="font-arabic text-xl font-bold">
                      {opt.arabic}
                    </div>
                    <div className="mt-0.5 text-[10px] font-semibold opacity-80">
                      {opt.label}
                    </div>
                  </button>
                );
              })}
            </div>

            {fixedCorrectly && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span><span className="font-bold">Tepat!</span> {current.explanationId}</span>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="cursor-pointer inline-flex shrink-0 items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Kasus Berikutnya <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
            {pickedFix && !fixedCorrectly && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                <XCircle className="h-4 w-4 shrink-0" />
                Perbaikan belum tepat — ingat kaidah ‘Amil dan tanda I’rabnya!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
