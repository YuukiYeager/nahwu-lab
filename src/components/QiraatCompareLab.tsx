import { useState } from 'react';
import { BookMarked, ExternalLink, Headphones } from 'lucide-react';
import { playQuranOrSpeak } from '../utils/arabic';

interface QiraatItem {
  id: string;
  surahLabel: string;
  topicId: string;
  shamelaUrl: string;
  a: {
    name: string;
    arabic: string;
    focusWord: string;
    irabId: string;
    meaningId: string;
  };
  b: {
    name: string;
    arabic: string;
    focusWord: string;
    irabId: string;
    meaningId: string;
  };
  insightId: string;
}

const QIRAAT_DATA: QiraatItem[] = [
  {
    id: 'qr-fatihah4',
    surahLabel: 'QS. Al-Fatihah: 4',
    topicId: 'Isim Fa’il vs Shifah — Makna Kepemilikan vs Kekuasaan',
    shamelaUrl: 'https://shamela.ws/book/1271/93',
    a: {
      name: 'Hafsh / ‘Ashim / Al-Kisa’i',
      arabic: 'مَالِكِ يَوْمِ الدِّينِ',
      focusWord: 'مَالِكِ (dengan Alif panjang)',
      irabId: 'Isim Fa’il (Na’at/Badal Majrur) — Yang Memiliki.',
      meaningId: 'Pemilik mutlak hari pembalasan.',
    },
    b: {
      name: 'Nafi’ / Ibnu Katsir / Abu ‘Amr',
      arabic: 'مَلِكِ يَوْمِ الدِّينِ',
      focusWord: 'مَلِكِ (pendek tanpa Alif)',
      irabId: 'Shifah Musyabbahah (Na’at/Badal Majrur) — Raja.',
      meaningId: 'Raja penguasa mutlak pada hari pembalasan.',
    },
    insightId: 'Dua Qira’at mutawatirah ini saling menyempurnakan: Allah bukan hanya Raja (مَلِك), tetapi juga Pemilik (مَالِك) hakiki hari kiamat!',
  },
  {
    id: 'qr-baqarah254',
    surahLabel: 'QS. Al-Baqarah: 254',
    topicId: 'La Nafiyah lil-Jins (Ilgha’ vs ‘Amal Mabni Fathah)',
    shamelaUrl: 'https://shamela.ws/book/17916/352',
    a: {
      name: 'Hafsh / Jumhur',
      arabic: 'يَوْمٌ لَّا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَاعَةٌ',
      focusWord: 'بَيْعٌ / خُلَّةٌ / شَفَاعَةٌ (Rafa’)',
      irabId: 'Mubtada’ Marfu’ (amal لَا dibatalkan / dialek Bani Tamim).',
      meaningId: 'Tidak berlaku padanya jual beli, persahabatan, maupun syafaat.',
    },
    b: {
      name: 'Ibnu Katsir & Abu ‘Amr',
      arabic: 'يَوْمٌ لَّا بَيْعَ فِيهِ وَلَا خُلَّةَ وَلَا شَفَاعَةَ',
      focusWord: 'بَيْعَ / خُلَّةَ / شَفَاعَةَ (Mabni Fathah)',
      irabId: 'Isim La Nafiyah lil-Jins (Mabni atas Fathah tanpa tanwin).',
      meaningId: 'Ditiadakan sama sekali segala jenis jual beli, persahabatan, dan syafaat.',
    },
    insightId: 'Bukti langsung bahwa dua wajah pengulangan «لَا» dalam Audah al-Masalik sama-sama abadi dalam Al-Qur’an!',
  },
  {
    id: 'qr-baqarah284',
    surahLabel: 'QS. Al-Baqarah: 284',
    topicId: '‘Athaf pada Jawab Syarth (Jazm vs Rafa’)',
    shamelaUrl: 'https://shamela.ws/book/9985/1161',
    a: {
      name: 'Hafsh / Nafi’ / Abu ‘Amr',
      arabic: 'يُحَاسِبْكُم بِهِ اللَّهُ ۖ فَيَغْفِرُ لِمَن يَشَاءُ',
      focusWord: 'فَيَغْفِرُ (Rafa’ Dhammah)',
      irabId: 'Isti’nafiyyah (kalimat baru: «maka Dia mengampuni...»).',
      meaningId: 'Allah menghitungnya; lalu Dia (secara mutlak) mengampuni siapa yang Dia kehendaki.',
    },
    b: {
      name: 'Ibnu ‘Amir & ‘Ashim (Syu’bah)',
      arabic: 'يُحَاسِبْكُم بِهِ اللَّهُ ۖ فَيَغْفِرْ لِمَن يَشَاءُ',
      focusWord: 'فَيَغْفِرْ (Jazm Sukun)',
      irabId: 'Ma’thuf langsung pada Jawab Syarth Majzum (يُحَاسِبْكُم).',
      meaningId: 'Allah menghitungnya lalu mengampuni siapa yang Dia kehendaki (rangkaian langsung syarat).',
    },
    insightId: 'Inilah aplikasi nyata bab ‘Athaf setelah Jawab Syarth (boleh Jazm, Rafa’, bahkan qira’at Ibnu ‘Abbas Nashab!).',
  },
  {
    id: 'qr-nisa66',
    surahLabel: 'QS. An-Nisa’: 66',
    topicId: 'Istitsna’ Taamm Manfi (Badal Rafa’ vs Nashab)',
    shamelaUrl: 'https://shamela.ws/book/11825/587',
    a: {
      name: 'Hafsh / Jumhur',
      arabic: 'مَّا فَعَلُوهُ إِلَّا قَلِيلٌ مِّنْهُمْ',
      focusWord: 'قَلِيلٌ (Rafa’ — Badal)',
      irabId: 'Badal dari Wawu Jama’ah (فَعَلُوهُ) yang Marfu’ sebagai Fa’il.',
      meaningId: 'Mereka tidak akan melakukannya kecuali sedikit di antara mereka.',
    },
    b: {
      name: 'Ibnu ‘Amir',
      arabic: 'مَّا فَعَلُوهُ إِلَّا قَلِيلًا مِّنْهُمْ',
      focusWord: 'قَلِيلًا (Nashab — Istitsna’)',
      irabId: 'Mustatsna Manshub (pilihan kedua yang sah pada Tamm Manfi Muttashil!).',
      meaningId: 'Makna sama: pengecualian kelompok kecil dengan penekanan pada Mustatsna.',
    },
    insightId: 'Contoh paling terkenal dalam seluruh kitab Nahwu untuk 2 wajah hukum Tamm Manfi Muttashil.',
  },
  {
    id: 'qr-yasin39',
    surahLabel: 'QS. Yasin: 39',
    topicId: 'Bab Isytighal (Rajih Nashab vs Mubtada’ Rafa’)',
    shamelaUrl: 'https://shamela.ws/book/12024/619',
    a: {
      name: 'Hafsh / Hamzah / Al-Kisa’i',
      arabic: 'وَالْقَمَرَ قَدَّرْنَاهُ مَنَازِلَ',
      focusWord: 'الْقَمَرَ (Nashab — Isytighal)',
      irabId: 'Dinashabkan oleh Fi’il mahdzuf (قَدَّرْنَا الْقَمَرَ قَدَّرْنَاهُ) agar selaras dengan jumlah sebelumnya.',
      meaningId: 'Dan bulan telah Kami tetapkan manzilah-manzilahnya.',
    },
    b: {
      name: 'Nafi’ / Ibnu Katsir / Abu ‘Amr',
      arabic: 'وَالْقَمَرُ قَدَّرْنَاهُ مَنَازِلَ',
      focusWord: 'الْقَمَرُ (Rafa’ — Mubtada’)',
      irabId: 'Mubtada’ Marfu’, dan jumlah قَدَّرْنَاهُ di posisi Rafa’ Khabarnya.',
      meaningId: 'Adapun bulan, Kami telah menetapkan baginya manzilah-manzilah.',
    },
    insightId: 'Menunjukkan mengapa menguasai 5 hukum Isytighal langsung membuka pemahaman Qira’at Sab’ah!',
  },
];

export function QiraatCompareLab() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [mode, setMode] = useState<'a' | 'b'>('a');
  const item = QIRAAT_DATA[selectedIdx] ?? QIRAAT_DATA[0];
  const active = item[mode];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
          <BookMarked className="h-3 w-3" />
          Komparator Qira’at Mutawatir & Dampak Nahwu
        </span>
        <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl dark:text-white">
          Satu Huruf Berubah, Satu Bab Nahwu Hidup!
        </h2>
        <div className="mt-4 flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
          {QIRAAT_DATA.map((q, i) => (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setSelectedIdx(i);
                setMode('a');
              }}
              className={`cursor-pointer shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                i === selectedIdx
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {q.surahLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold text-indigo-700 dark:text-indigo-400">
              {item.surahLabel} — {item.topicId}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => playQuranOrSpeak(active.arabic, item.surahLabel)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
            >
              <Headphones className="h-3.5 w-3.5" /> Putar Ayat
            </button>
            <a
              href={item.shamelaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Syamilah <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Toggle Qira'at A vs B */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-stone-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode('a')}
            className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              mode === 'a'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Qira’at A: {item.a.name}
          </button>
          <button
            type="button"
            onClick={() => setMode('b')}
            className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              mode === 'b'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Qira’at B: {item.b.name}
          </button>
        </div>

        {/* Active Verse Display */}
        <div
          dir="rtl"
          className={`font-arabic arabic-scalable mt-5 rounded-2xl border-2 px-4 py-7 text-center text-3xl font-bold leading-loose transition-colors sm:text-4xl ${
            mode === 'a'
              ? 'border-emerald-300 bg-emerald-50/40 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100'
              : 'border-indigo-300 bg-indigo-50/40 text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-100'
          }`}
        >
          {active.arabic}
        </div>

        {/* Side-by-side Analysis */}
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Fokus Perubahan Harakat & I’rab
            </div>
            <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
              {active.focusWord}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {active.irabId}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Nuansa Makna
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
              “{active.meaningId}”
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-200">
          <span className="font-extrabold">Hikmah Nahwu: </span>
          {item.insightId}
        </div>
      </div>
    </div>
  );
}
