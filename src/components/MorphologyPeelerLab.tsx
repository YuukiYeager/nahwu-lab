import { useState } from 'react';
import { Layers, Volume2, Sparkles } from 'lucide-react';
import { speakArabic, useHasArabicAudio } from '../utils/arabic';

interface Morpheme {
  segmentAr: string;
  labelId: string;
  role: 'prefix' | 'stem' | 'inflection' | 'suffix';
  detailId: string;
}

interface CuratedWord {
  id: string;
  arabic: string;
  source: string;
  meaningId: string;
  morphemes: Morpheme[];
}

const ROLE_STYLES: Record<Morpheme['role'], string> = {
  prefix: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200',
  stem: 'border-indigo-300 bg-indigo-50 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200',
  inflection: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200',
  suffix: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200',
};

const ROLE_LABEL: Record<Morpheme['role'], string> = {
  prefix: 'Awalan / Huruf',
  stem: 'Akar / Batang Kata',
  inflection: 'Tanda I’rab / Jamak',
  suffix: 'Dhamir Akhiran',
};

const CURATED_WORDS: CuratedWord[] = [
  {
    id: 'fasayakfikahumu',
    arabic: 'فَسَيَكْفِيكَهُمُ',
    source: 'QS. Al-Baqarah: 137',
    meaningId: 'Maka Allah akan memeliharamu dari mereka',
    morphemes: [
      { segmentAr: 'فَـ', labelId: 'Fa’ Ta’qib/Fashihah', role: 'prefix', detailId: 'Huruf penghubung akibat langsung (mabni fathah).' },
      { segmentAr: 'سَـ', labelId: 'Sin Istiqbal', role: 'prefix', detailId: 'Penanda khusus Fi’il Mudhari’ bermakna masa depan dekat.' },
      { segmentAr: 'يَكْفِي', labelId: 'Fi’il Mudhari’ (كَفَى)', role: 'stem', detailId: 'Marfu’ dengan Dhammah Muqaddarah (Tsiqal) pada Ya’.' },
      { segmentAr: 'كَ', labelId: 'Kaf Mukhathab', role: 'suffix', detailId: 'Dhamir Muttashil di posisi Nashab sebagai Maf’ul Bih ke-1.' },
      { segmentAr: 'هُمُ', labelId: 'Hum (Mereka)', role: 'suffix', detailId: 'Dhamir Muttashil di posisi Nashab sebagai Maf’ul Bih ke-2 (didhammah karena iltiqa’ as-sakinain).' },
    ],
  },
  {
    id: 'anulzimukumuha',
    arabic: 'أَنُلْزِمُكُمُوهَا',
    source: 'QS. Hud: 28',
    meaningId: 'Apakah kami akan memaksamu menerimanya?',
    morphemes: [
      { segmentAr: 'أَ', labelId: 'Hamzah Istifham', role: 'prefix', detailId: 'Huruf tanya pengingkaran (mabni fathah).' },
      { segmentAr: 'نُلْزِمُ', labelId: 'Fi’il Mudhari’ (أَلْزَمَ)', role: 'stem', detailId: 'Marfu’ Dhammah; Fa’ilnya Dhamir Mustatir نَحْنُ.' },
      { segmentAr: 'كُمُ', labelId: 'Kum (Kalian)', role: 'suffix', detailId: 'Maf’ul Bih ke-1 (di posisi Nashab).' },
      { segmentAr: 'و', labelId: 'Wawu Isyba’', role: 'inflection', detailId: 'Wawu pemanjang bunyi Dhammah Mim sebelum Dhamir ke-2.' },
      { segmentAr: 'هَا', labelId: 'Ha (Dia/Hidayah)', role: 'suffix', detailId: 'Maf’ul Bih ke-2 (di posisi Nashab).' },
    ],
  },
  {
    id: 'wabilmuminina',
    arabic: 'وَبِالْمُؤْمِنِينَ',
    source: 'QS. At-Taubah: 128',
    meaningId: 'dan terhadap orang-orang mukmin',
    morphemes: [
      { segmentAr: 'وَ', labelId: 'Wawu ‘Athaf', role: 'prefix', detailId: 'Huruf penyambung.' },
      { segmentAr: 'بِـ', labelId: 'Ba’ Huruf Jar', role: 'prefix', detailId: 'Menjarkan Isim sesudahnya.' },
      { segmentAr: 'الْـ', labelId: 'Alif-Lam Ta’rif', role: 'prefix', detailId: 'Penanda kata benda definitif (Ma’rifah).' },
      { segmentAr: 'مُؤْمِنِ', labelId: 'Isim Fa’il (آمَنَ)', role: 'stem', detailId: 'Akar أ م ن, pola مُفْعِل.' },
      { segmentAr: 'ينَ', labelId: 'Ya’ & Nun Jamak', role: 'inflection', detailId: 'Ya’ menjadi tanda Jar karena Jamak Mudzakkar Salim!' },
    ],
  },
  {
    id: 'yastakhrijunaha',
    arabic: 'يَسْتَخْرِجُونَهَا',
    source: 'Kitab / Tafsir',
    meaningId: 'mereka mengeluarkannya',
    morphemes: [
      { segmentAr: 'يَسْتَـ', labelId: 'Mudhara’ah + Bab X (Istaf’ala)', role: 'prefix', detailId: 'Pola permintaan/upaya mengeluarkan (اِسْتَفْعَلَ).' },
      { segmentAr: 'خْرِجُ', labelId: 'Akar خ ر ج', role: 'stem', detailId: 'Inti makna: keluar.' },
      { segmentAr: 'و', labelId: 'Wawu Jama’ah', role: 'suffix', detailId: 'Dhamir Muttashil di posisi Rafa’ sebagai Fa’il.' },
      { segmentAr: 'نَ', labelId: 'Nun Rafa’ (Tsubut an-Nun)', role: 'inflection', detailId: 'Tanda Rafa’ bagi Af’alul Khamsah!' },
      { segmentAr: 'هَا', labelId: 'Ha’ Gha’ibah', role: 'suffix', detailId: 'Dhamir Muttashil di posisi Nashab sebagai Maf’ul Bih.' },
    ],
  },
  {
    id: 'layusjananna',
    arabic: 'لَيُسْجَنَنَّ',
    source: 'QS. Yusuf: 32',
    meaningId: 'pasti ia akan dipenjara',
    morphemes: [
      { segmentAr: 'لَـ', labelId: 'Lam Jawab Qasam', role: 'prefix', detailId: 'Lam penguat jawab sumpah.' },
      { segmentAr: 'يُسْجَنَ', labelId: 'Fi’il Mudhari’ Majhul', role: 'stem', detailId: 'Pasif (Mabni Fathah karena langsung bertemu Nun Taukid!).' },
      { segmentAr: 'نَّ', labelId: 'Nun Taukid Tsaqilah', role: 'suffix', detailId: 'Penguat sumpah berat (harf mabni fathah).' },
    ],
  },
  {
    id: 'liyuaadzibahum',
    arabic: 'لِيُعَذِّبَهُمْ',
    source: 'QS. Al-Anfal: 33',
    meaningId: 'untuk mengazab mereka',
    morphemes: [
      { segmentAr: 'لِـ', labelId: 'Lam al-Juhud', role: 'prefix', detailId: 'Didahului Kaun Manfi (مَا كَانَ); menyembunyikan أَنْ wajib!' },
      { segmentAr: 'يُعَذِّبَ', labelId: 'Mudhari’ Manshub', role: 'stem', detailId: 'Manshub oleh An Mudhmarah Wujuban (tanda: Fathah).' },
      { segmentAr: 'هُمْ', labelId: 'Hum (Mereka)', role: 'suffix', detailId: 'Maf’ul Bih (di posisi Nashab).' },
    ],
  },
];

export function MorphologyPeelerLab() {
  const [selectedId, setSelectedId] = useState(CURATED_WORDS[0].id);
  const canSpeak = useHasArabicAudio();
  const [revealedCount, setRevealedCount] = useState(CURATED_WORDS[0].morphemes.length);

  const word = CURATED_WORDS.find((w) => w.id === selectedId) ?? CURATED_WORDS[0];

  const handleSelect = (w: CuratedWord) => {
    setSelectedId(w.id);
    setRevealedCount(w.morphemes.length);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
          <Layers className="h-3 w-3" />
          Pengupas Morfologi (Morphological Peeler)
        </span>
        <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Bedah Kata Panjang Berlapis seperti Kupas Bawang
        </h2>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
          Satu kata panjang dalam Al-Qur’an & Kitab Kuning sering kali sebenarnya adalah <span className="font-bold">1 kalimat utuh</span>! Geser slider untuk mengupas setiap unsurnya satu per satu.
        </p>

        {/* Word Chips */}
        <div className="mt-4 flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
          {CURATED_WORDS.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => handleSelect(w)}
              className={`cursor-pointer shrink-0 rounded-xl border px-3 py-1.5 font-arabic text-lg font-bold whitespace-nowrap transition-colors ${
                w.id === word.id
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-800 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
              }`}
            >
              {w.arabic}
            </button>
          ))}
        </div>
      </div>

      {/* Big Stage */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400">
              {word.source}
            </span>
            <p className="text-xs italic text-slate-600 dark:text-slate-300">
              “{word.meaningId}”
            </p>
          </div>
          {canSpeak && (
            <button
              type="button"
              onClick={() => speakArabic(word.arabic)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"
            >
              <Volume2 className="h-3.5 w-3.5" /> Dengar
            </button>
          )}
        </div>

        <div dir="rtl" className="font-arabic my-5 text-center text-4xl font-bold tracking-wide text-slate-900 sm:text-5xl dark:text-white">
          {word.arabic}
        </div>

        {/* Interactive Peel Slider */}
        <div className="mx-auto mb-5 max-w-md rounded-2xl bg-[#FAF9F6] p-3 ring-1 ring-stone-200 dark:bg-slate-950 dark:ring-slate-800">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-indigo-500" />
              Kupas Lapisan Kata
            </span>
            <span className="text-indigo-700 dark:text-indigo-400">
              {revealedCount} / {word.morphemes.length} bagian
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={word.morphemes.length}
            value={revealedCount}
            onChange={(e) => setRevealedCount(Number(e.target.value))}
            aria-label="Jumlah lapisan kata yang dikupas"
            className="w-full cursor-pointer accent-indigo-600"
          />
        </div>

        {/* Peeled Layers RTL */}
        <div dir="rtl" className="flex flex-wrap items-stretch justify-center gap-2.5">
          {word.morphemes.slice(0, revealedCount).map((m, idx) => (
            <div
              key={`${word.id}-${idx}`}
              className={`flex min-w-[115px] max-w-[180px] flex-1 flex-col items-center rounded-2xl border-2 p-3 text-center transition-all ${ROLE_STYLES[m.role]}`}
            >
              <span dir="ltr" className="text-[9px] font-extrabold uppercase tracking-wider opacity-75">
                {ROLE_LABEL[m.role]}
              </span>
              <span className="font-arabic mt-1 text-2xl font-bold leading-snug sm:text-3xl">
                {m.segmentAr}
              </span>
              <span dir="ltr" className="mt-1 text-[11px] font-extrabold">
                {m.labelId}
              </span>
              <p dir="ltr" className="mt-1 text-[10px] leading-snug opacity-90">
                {m.detailId}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
