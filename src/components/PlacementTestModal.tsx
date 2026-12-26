import { useState } from 'react';
import { X, CheckCircle2, XCircle, Compass, ArrowRight, RotateCcw } from 'lucide-react';
import type { LevelId } from '../types/nahwu';

interface PlacementQuestion {
  level: LevelId;
  prompt: string;
  arabic?: string;
  options: string[];
  correctIndex: number;
}

const QUESTIONS: PlacementQuestion[] = [
  {
    level: 1,
    prompt: 'Manakah di antara berikut yang merupakan tanda KHUSUS bagi Isim (bukan Fi’il/Harf)?',
    options: ['Menerima huruf سَـ dan سَوْفَ', 'Menerima Tanwin & Alif-Lam (الـ)', 'Menerima لَمْ penjazm', 'Berakhiran Ta’ Ta’nits Sakinah'],
    correctIndex: 1,
  },
  {
    level: 1,
    prompt: 'Pada kalimat «كَتَبَ الطَّالِبُ الدَّرْسَ», apakah kedudukan dan tanda I’rab kata «الطَّالِبُ»?',
    arabic: 'كَتَبَ الطَّالِبُ الدَّرْسَ',
    options: ['Maf’ul Bih — Manshub', 'Fa’il — Marfu’ Dhammah', 'Mubtada’ — Marfu’', 'Mudhaf Ilaih — Majrur'],
    correctIndex: 1,
  },
  {
    level: 1,
    prompt: 'Apa hukum kata kedua pada susunan Idhafah seperti «بَابُ الْمَسْجِدِ»?',
    arabic: 'بَابُ الْمَسْجِدِ',
    options: ['Selalu Marfu’', 'Selalu Manshub', 'Selalu Majrur', 'Mengikuti kata pertama'],
    correctIndex: 2,
  },
  {
    level: 2,
    prompt: 'Mengapa «الْمُؤْمِنُونَ» pada ayat «إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ» dibaca Marfu’ (dengan Wawu)?',
    arabic: 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ',
    options: ['Karena مَا Kaffah membatalkan amal Nashab إِنَّ', 'Karena ia Isim Kana', 'Karena bentuk Jamak tidak bisa Nashab', 'Karena berada sesudah Fi’il'],
    correctIndex: 0,
  },
  {
    level: 2,
    prompt: 'Apakah harakat yang tepat untuk «زَيْد» pada Istitsna’ Mufarragh «مَا حَضَرَ إِلَّا ...»?',
    arabic: 'مَا حَضَرَ إِلَّا زَيْد...',
    options: ['زَيْدًا (Wajib Nashab)', 'زَيْدٌ (Fa’il Marfu’)', 'زَيْدٍ (Majrur)', 'زَيْدَ (Mabni Fathah)'],
    correctIndex: 1,
  },
  {
    level: 2,
    prompt: 'Pada «خَمْسَةُ كُتُبٍ», mengapa bilangan 5 memakai Ta’ Marbuthah (خَمْسَةُ)?',
    arabic: 'خَمْسَةُ كُتُبٍ',
    options: ['Karena mufradnya كِتَاب (Mudzakkar), dan bilangan 3–10 berkebalikan gender', 'Karena semua bilangan ganjil pakai ة', 'Karena bentuk jamak selalu dianggap Mudzakkar', 'Karena berkedudukan Nashab'],
    correctIndex: 0,
  },
  {
    level: 2,
    prompt: 'Mengapa Fi’il pada «وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ» dibaca Fathah (Nashab)?',
    arabic: 'وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ',
    options: ['Karena didahului Lam Ta’lil biasa', 'Karena Lam al-Juhud menyembunyikan أَنْ wajib', 'Karena Lam Amr', 'Karena termasuk Af’alul Khamsah'],
    correctIndex: 1,
  },
  {
    level: 3,
    prompt: 'Pada «رَبَّنَا أَخْرِجْنَا مِنْ هَٰذِهِ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا», mengapa «الظَّالِمِ» berbentuk Mudzakkar?',
    arabic: 'الْقَرْيَةِ الظَّالِمِ أَهْلُهَا',
    options: ['Karena Na’at Sababi mengikuti gender Fa’il sesudahnya (أَهْلُهَا)', 'Karena salah ketik mushaf', 'Karena mengikuti هَٰذِهِ', 'Karena bersifat Jama’'],
    correctIndex: 0,
  },
  {
    level: 3,
    prompt: 'Pada «صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ», mengapa «مَسَاجِدَ» dijarkan dengan Fathah?',
    arabic: 'فِي مَسَاجِدَ كَثِيرَةٍ',
    options: ['Karena Jamak Mu’annats Salim', 'Karena Shighah Muntaha al-Jumu’ (Mamnu’ min ash-Sharf) tanpa الـ/Idhafah', 'Karena Isim Maushul', 'Karena Isim Fi’il'],
    correctIndex: 1,
  },
  {
    level: 3,
    prompt: 'Pada perdebatan Al-Inshaf tentang «نِعْمَ» dan «بِئْسَ», apa dalil terkuat Bashrah bahwa keduanya Fi’il?',
    options: ['Keduanya menerima Ta’ Ta’nits Sakinah (نِعْمَتْ)', 'Keduanya menerima Tanwin', 'Keduanya bisa dijarkan', 'Keduanya selalu di awal kalimat'],
    correctIndex: 0,
  },
];

interface PlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRecommendLevel: (level: LevelId) => void;
}

export function PlacementTestModal({
  isOpen,
  onClose,
  onRecommendLevel,
}: PlacementTestModalProps) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  if (!isOpen) return null;

  const done = idx >= QUESTIONS.length;
  const q = QUESTIONS[idx];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
  };

  const handleNext = () => {
    if (selected === null) return;
    setAnswers((prev) => [...prev, selected]);
    setSelected(null);
    setIdx((i) => i + 1);
  };

  const handleRestart = () => {
    setIdx(0);
    setAnswers([]);
    setSelected(null);
  };

  let recLevel: LevelId = 1;
  let scoreL1 = 0;
  let scoreL2 = 0;
  let scoreL3 = 0;
  if (done) {
    QUESTIONS.forEach((item, i) => {
      if (answers[i] === item.correctIndex) {
        if (item.level === 1) scoreL1++;
        if (item.level === 2) scoreL2++;
        if (item.level === 3) scoreL3++;
      }
    });
    if (scoreL1 >= 2 && scoreL2 >= 3 && scoreL3 >= 2) recLevel = 3;
    else if (scoreL1 >= 2 && scoreL2 >= 2) recLevel = 2;
    else recLevel = 1;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Tes Penempatan Level Nahwu"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-stone-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Tes Penempatan Level (10 Soal)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tes penempatan"
            className="cursor-pointer rounded-xl p-1.5 text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!done && q ? (
          <div className="mt-4 space-y-4">
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                <span>Soal {idx + 1} dari {QUESTIONS.length}</span>
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  Cek Level {q.level}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${((idx + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-sm font-bold leading-snug text-slate-900 dark:text-white">
              {q.prompt}
            </p>
            {q.arabic && (
              <div dir="rtl" className="font-arabic rounded-2xl bg-[#FAF9F6] px-4 py-3 text-center text-2xl font-bold text-indigo-950 dark:bg-slate-950 dark:text-indigo-200">
                {q.arabic}
              </div>
            )}

            <div className="space-y-2">
              {q.options.map((opt, i) => {
                const isSel = selected === i;
                const isCor = i === q.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleChoose(i)}
                    className={`cursor-pointer flex w-full items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                      selected !== null && isCor
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : isSel && !isCor
                          ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                          : 'border-stone-200 bg-[#FAF9F6] text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isCor && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                    {isSel && !isCor && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={selected === null}
                onClick={handleNext}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-40"
              >
                {idx + 1 === QUESTIONS.length ? 'Lihat Rekomendasi' : 'Lanjut'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4 text-center">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900 dark:bg-indigo-950/40">
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Rekomendasi Titik Mulai Anda
              </div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                Level {recLevel} — {recLevel === 1 ? 'Mubtadi’' : recLevel === 2 ? 'Mutawassith' : 'Mutaqaddim'}
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Skor Total: {scoreL1 + scoreL2 + scoreL3} / 10
              </p>
            </div>

            <div className="space-y-2 text-left text-xs">
              {[
                { label: 'Level 1 (Pondasi)', s: scoreL1, t: 3 },
                { label: 'Level 2 (Menengah)', s: scoreL2, t: 4 },
                { label: 'Level 3 (Lanjutan)', s: scoreL3, t: 3 },
              ].map((b) => (
                <div key={b.label}>
                  <div className="flex justify-between font-bold text-slate-700 dark:text-slate-200">
                    <span>{b.label}</span>
                    <span>{b.s}/{b.t}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${Math.round((b.s / b.t) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ulangi
              </button>
              <button
                type="button"
                onClick={() => {
                  onRecommendLevel(recLevel);
                  onClose();
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                Mulai di Level {recLevel} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
