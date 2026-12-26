export interface NahwuBridgeInfo {
  transitivity: 'Muta’addi (Butuh Maf’ul)' | 'Lazim (Tanpa Maf’ul)' | 'Muta’addi 2 Maf’ul';
  isimFailExampleAr: string;
  isimFailNoteId: string;
  syntaxTipId: string;
}

export interface VerbPreset {
  id: string;
  label: string;
  babLabel: string;
  category: 'shahih' | 'mutal' | 'mahmuz-lafif' | 'mazid' | 'rubai';
  meaningId: string;
  rootAr: string;
  nahwuBridge?: NahwuBridgeInfo;
  istilahi: {
    madhiMaruf: string;
    mudhariMaruf: string;
    madhiMajhul: string;
    mudhariMajhul: string;
    mashdar: string;
    isimFail: string;
    isimMaful: string;
    amr: string;
    nahyi: string;
    isimMakan: string;
    isimAlat: string | null;
    isimAlatNote?: string;
    majhulNote?: string;
  };
  madhi14: string[];
  mudhari14: string[];
  amr6: { dhamir: string; form: string }[];
}

export const DHAMIR_14 = [
  { key: 'huwa', ar: 'هُوَ', id: 'Dia (lk 1)' },
  { key: 'huma-m', ar: 'هُمَا (م)', id: 'Mereka (lk 2)' },
  { key: 'hum', ar: 'هُمْ', id: 'Mereka (lk 3+)' },
  { key: 'hiya', ar: 'هِيَ', id: 'Dia (pr 1)' },
  { key: 'huma-f', ar: 'هُمَا (ث)', id: 'Mereka (pr 2)' },
  { key: 'hunna', ar: 'هُنَّ', id: 'Mereka (pr 3+)' },
  { key: 'anta', ar: 'أَنْتَ', id: 'Kamu (lk 1)' },
  { key: 'antuma-m', ar: 'أَنْتُمَا (م)', id: 'Kalian (lk 2)' },
  { key: 'antum', ar: 'أَنْتُمْ', id: 'Kalian (lk 3+)' },
  { key: 'anti', ar: 'أَنْتِ', id: 'Kamu (pr 1)' },
  { key: 'antuma-f', ar: 'أَنْتُمَا (ث)', id: 'Kalian (pr 2)' },
  { key: 'antunna', ar: 'أَنْتُنَّ', id: 'Kalian (pr 3+)' },
  { key: 'ana', ar: 'أَنَا', id: 'Aku' },
  { key: 'nahnu', ar: 'نَحْنُ', id: 'Kami / Kita' },
];

export type MazidBabId =
  | 'bab1-u'
  | 'bab2-i'
  | 'bab3-a'
  | 'bab4-ia'
  | 'bab5-uu'
  | 'bab6-ii'
  | 'faala'
  | 'faaala'
  | 'afala'
  | 'tafaala'
  | 'tafaaala'
  | 'infala'
  | 'iftala'
  | 'istafala';

const ROOT_BAB_MAP: Record<string, MazidBabId> = {
  // Bab 1: فَعَلَ - يَفْعُلُ
  'نصر': 'bab1-u', 'كتب': 'bab1-u', 'خرج': 'bab1-u', 'دخل': 'bab1-u', 'سجد': 'bab1-u',
  'شكر': 'bab1-u', 'عبد': 'bab1-u', 'قتل': 'bab1-u', 'خلق': 'bab1-u', 'رزق': 'bab1-u',
  'ذكر': 'bab1-u', 'طلب': 'bab1-u', 'حكم': 'bab1-u', 'نظر': 'bab1-u', 'قعد': 'bab1-u',
  'سكن': 'bab1-u', 'بلغ': 'bab1-u', 'درس': 'bab1-u', 'حضر': 'bab1-u', 'صدق': 'bab1-u',
  'كفر': 'bab1-u', 'أكل': 'bab1-u', 'أمر': 'bab1-u', 'أخذ': 'bab1-u', 'ترك': 'bab1-u',
  'نشر': 'bab1-u', 'حشر': 'bab1-u', 'سكت': 'bab1-u', 'طبخ': 'bab1-u', 'كنس': 'bab1-u',
  // Bab 2: فَعَلَ - يَفْعِلُ
  'ضرب': 'bab2-i', 'جلس': 'bab2-i', 'غفر': 'bab2-i', 'صبر': 'bab2-i', 'رجع': 'bab2-i',
  'عرف': 'bab2-i', 'نزل': 'bab2-i', 'ملك': 'bab2-i', 'كذب': 'bab2-i', 'حمل': 'bab2-i',
  'غسل': 'bab2-i', 'كسر': 'bab2-i', 'قسم': 'bab2-i', 'ظلم': 'bab2-i', 'هزم': 'bab2-i',
  'عقد': 'bab2-i', 'حلف': 'bab2-i', 'فصل': 'bab2-i', 'قدر': 'bab2-i', 'صرف': 'bab2-i',
  'عزم': 'bab2-i', 'جزم': 'bab2-i', 'نطق': 'bab2-i', 'عطف': 'bab2-i', 'وعد': 'bab2-i',
  'وجد': 'bab2-i', 'وصل': 'bab2-i', 'وقف': 'bab2-i', 'ختم': 'bab2-i', 'فقد': 'bab2-i',
  // Bab 3: فَعَلَ - يَفْعَلُ
  'فتح': 'bab3-a', 'ذهب': 'bab3-a', 'جمع': 'bab3-a', 'منع': 'bab3-a', 'نفع': 'bab3-a',
  'رفع': 'bab3-a', 'قطع': 'bab3-a', 'صنع': 'bab3-a', 'شرح': 'bab3-a', 'سأل': 'bab3-a',
  'قرأ': 'bab3-a', 'بدأ': 'bab3-a', 'جعل': 'bab3-a', 'سمح': 'bab3-a', 'بعث': 'bab3-a',
  'شفع': 'bab3-a', 'وضع': 'bab3-a', 'وقع': 'bab3-a', 'نصح': 'bab3-a', 'زرع': 'bab3-a',
  'فعل': 'bab3-a', 'ركع': 'bab3-a', 'ظهر': 'bab3-a', 'مدح': 'bab3-a', 'ذبح': 'bab3-a',
  'مسح': 'bab3-a', 'نجح': 'bab3-a', 'سبح': 'bab3-a', 'قرع': 'bab3-a', 'سمع': 'bab4-ia',
  // Bab 4: فَعِلَ - يَفْعَلُ
  'علم': 'bab4-ia', 'فهم': 'bab4-ia', 'شرب': 'bab4-ia', 'عمل': 'bab4-ia', 'حفظ': 'bab4-ia',
  'رحم': 'bab4-ia', 'سلم': 'bab4-ia', 'فرح': 'bab4-ia', 'حزن': 'bab4-ia', 'غضب': 'bab4-ia',
  'مرض': 'bab4-ia', 'تعب': 'bab4-ia', 'لعب': 'bab4-ia', 'ركب': 'bab4-ia', 'شبع': 'bab4-ia',
  'لبس': 'bab4-ia', 'شهد': 'bab4-ia', 'أمن': 'bab4-ia', 'ندم': 'bab4-ia', 'بخل': 'bab4-ia',
  'جهل': 'bab4-ia', 'تبع': 'bab4-ia', 'نسي': 'bab4-ia', 'لقي': 'bab4-ia', 'خشي': 'bab4-ia',
  'حمد': 'bab4-ia', 'ضحك': 'bab4-ia', 'قبل': 'bab4-ia', 'عجل': 'bab4-ia', 'سهر': 'bab4-ia',
  // Bab 5: فَعُلَ - يَفْعُلُ (Lazim!)
  'حسن': 'bab5-uu', 'كرم': 'bab5-uu', 'عظم': 'bab5-uu', 'كبر': 'bab5-uu', 'صغر': 'bab5-uu',
  'قرب': 'bab5-uu', 'بعد': 'bab5-uu', 'سهل': 'bab5-uu', 'صعب': 'bab5-uu', 'شرف': 'bab5-uu',
  'ضعف': 'bab5-uu', 'كثر': 'bab5-uu', 'جمل': 'bab5-uu', 'طهر': 'bab5-uu', 'فصح': 'bab5-uu',
  'فقر': 'bab5-uu', 'شجع': 'bab5-uu', 'جبن': 'bab5-uu', 'ثقل': 'bab5-uu', 'بصر': 'bab5-uu',
  'فقه': 'bab5-uu', 'عذب': 'bab5-uu', 'صلح': 'bab5-uu', 'قبح': 'bab5-uu', 'ثبت': 'bab5-uu',
  // Bab 6: فَعِلَ - يَفْعِلُ
  'حسب': 'bab6-ii', 'ورث': 'bab6-ii', 'وثق': 'bab6-ii', 'ولي': 'bab6-ii', 'نعم': 'bab6-ii',
  'ومق': 'bab6-ii', 'وفق': 'bab6-ii', 'ورم': 'bab6-ii', 'ورع': 'bab6-ii',
};

const BAB_META: Record<MazidBabId, { label: string; wazanAr: string }> = {
  'bab1-u': { label: 'Bab 1: Fathu Dhammin', wazanAr: 'فَعَلَ - يَفْعُلُ' },
  'bab2-i': { label: 'Bab 2: Fathu Kasrin', wazanAr: 'فَعَلَ - يَفْعِلُ' },
  'bab3-a': { label: 'Bab 3: Fathatani', wazanAr: 'فَعَلَ - يَفْعَلُ' },
  'bab4-ia': { label: 'Bab 4: Kasru Fathin', wazanAr: 'فَعِلَ - يَفْعَلُ' },
  'bab5-uu': { label: 'Bab 5: Dhammu Dhammin (Lazim)', wazanAr: 'فَعُلَ - يَفْعُلُ' },
  'bab6-ii': { label: 'Bab 6: Kasratani', wazanAr: 'فَعِلَ - يَفْعِلُ' },
  faala: { label: 'Mazid II', wazanAr: 'فَعَّلَ - يُفَعِّلُ' },
  faaala: { label: 'Mazid III', wazanAr: 'فَاعَلَ - يُفَاعِلُ' },
  afala: { label: 'Mazid IV', wazanAr: 'أَفْعَلَ - يُفْعِلُ' },
  tafaala: { label: 'Mazid V', wazanAr: 'تَفَعَّلَ - يَتَفَعَّلُ' },
  tafaaala: { label: 'Mazid VI', wazanAr: 'تَفَاعَلَ - يَتَفَاعَلُ' },
  infala: { label: 'Mazid VII', wazanAr: 'اِنْفَعَلَ - يَنْفَعِلُ' },
  iftala: { label: 'Mazid VIII', wazanAr: 'اِفْتَعَلَ - يَفْتَعِلُ' },
  istafala: { label: 'Mazid X', wazanAr: 'اِسْتَفْعَلَ - يَسْتَفْعِلُ' },
};

const HALQ_LETTERS = new Set(['ء', 'أ', 'إ', 'ه', 'ع', 'ح', 'غ', 'خ']);

export function detectTsulatsiBab(
  f: string,
  a: string,
  l: string
): { bab: MazidBabId; label: string; exampleAr: string; confidence: 'kamus' | 'kaidah' } | null {
  const F = f.trim();
  const A = a.trim();
  const L = l.trim();
  if (!F || !A || !L) return null;
  const key = `${F}${A}${L}`;
  const exact = ROOT_BAB_MAP[key];
  if (exact) {
    return {
      bab: exact,
      label: BAB_META[exact].label,
      exampleAr: BAB_META[exact].wazanAr,
      confidence: 'kamus',
    };
  }
  if (HALQ_LETTERS.has(A) || HALQ_LETTERS.has(L)) {
    return {
      bab: 'bab3-a',
      label: `${BAB_META['bab3-a'].label} (Huruf Halq)`,
      exampleAr: BAB_META['bab3-a'].wazanAr,
      confidence: 'kaidah',
    };
  }
  return null;
}

export function generateCustomShahih(f: string, a: string, l: string, bab: MazidBabId): VerbPreset {
  const F = f.trim() || 'ف';
  const A = a.trim() || 'ع';
  const L = l.trim() || 'ل';

  const makeMadhi14 = (stem: string, sukunStem = stem) => [
    `${stem}َ`, `${stem}َا`, `${stem}ُوا`,
    `${stem}َتْ`, `${stem}َتَا`, `${sukunStem}ْنَ`,
    `${sukunStem}ْتَ`, `${sukunStem}ْتُمَا`, `${sukunStem}ْتُمْ`,
    `${sukunStem}ْتِ`, `${sukunStem}ْتُمَا`, `${sukunStem}ْتُنَّ`,
    `${sukunStem}ْتُ`, `${sukunStem}ْنَا`,
  ];

  const makeMudhari14 = (pre: string, mid: string, base: string, baseSukun?: string) => {
    const p = pre === 'يُ'
      ? { y: 'يُ', t: 'تُ', a: 'أُ', n: 'نُ' }
      : { y: 'يَ', t: 'تَ', a: 'أَ', n: 'نَ' };
    const bS = baseSukun ?? base;
    return [
      `${p.y}${mid}${base}ُ`, `${p.y}${mid}${base}َانِ`, `${p.y}${mid}${base}ُونَ`,
      `${p.t}${mid}${base}ُ`, `${p.t}${mid}${base}َانِ`, `${p.y}${mid}${bS}ْنَ`,
      `${p.t}${mid}${base}ُ`, `${p.t}${mid}${base}َانِ`, `${p.t}${mid}${base}ُونَ`,
      `${p.t}${mid}${base}ِينَ`, `${p.t}${mid}${base}َانِ`, `${p.t}${mid}${bS}ْنَ`,
      `${p.a}${mid}${base}ُ`, `${p.n}${mid}${base}ُ`,
    ];
  };

  if (bab === 'afala') {
    const m = `أَ${F}ْ${A}${L}`;
    const mu = `${F}ْ${A}ِ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab IV: أَفْعَلَ - يُفْعِلُ', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Af’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يُ${mu}${L}ُ`, madhiMajhul: `أُ${F}ْ${A}ِ${L}َ`, mudhariMajhul: `يُ${F}ْ${A}َ${L}ُ`,
        mashdar: `إِ${F}ْ${A}َا${L}ًا`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُ${F}ْ${A}َ${L}ٌ`,
        amr: `${m}ْ`, nahyi: `لَا تُ${mu}${L}ْ`, isimMakan: `مُ${F}ْ${A}َ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Isim Alat qiyasi hanya dibentuk dari Tsulatsi Mujarrad Muta’addi.',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يُ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${m}ْ` }, { dhamir: 'أَنْتُمَا', form: `${m}َا` }, { dhamir: 'أَنْتُمْ', form: `${m}ُوا` },
        { dhamir: 'أَنْتِ', form: `${m}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${m}َا` }, { dhamir: 'أَنْتُنَّ', form: `${m}ْنَ` },
      ],
    };
  }

  if (bab === 'faala') {
    const m = `${F}َ${A}َّ${L}`;
    const mu = `${F}َ${A}ِّ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab II: فَعَّلَ - يُفَعِّلُ', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Fa’’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يُ${mu}${L}ُ`, madhiMajhul: `${F}ُ${A}ِّ${L}َ`, mudhariMajhul: `يُ${F}َ${A}َّ${L}ُ`,
        mashdar: `تَ${F}ْ${A}ِي${L}ًا`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُ${F}َ${A}َّ${L}ٌ`,
        amr: `${mu}${L}ْ`, nahyi: `لَا تُ${mu}${L}ْ`, isimMakan: `مُ${F}َ${A}َّ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Tidak ada Isim Alat qiyasi untuk wazan Tsulatsi Mazid.',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يُ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${mu}${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُمْ', form: `${mu}${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `${mu}${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `${mu}${L}ْنَ` },
      ],
    };
  }

  if (bab === 'faaala') {
    const m = `${F}َا${A}َ${L}`;
    const mu = `${F}َا${A}ِ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab III: فَاعَلَ - يُفَاعِلُ', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Fā’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يُ${mu}${L}ُ`, madhiMajhul: `${F}ُو${A}ِ${L}َ`, mudhariMajhul: `يُ${F}َا${A}َ${L}ُ`,
        mashdar: `مُ${F}َا${A}َ${L}َةً`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُ${F}َا${A}َ${L}ٌ`,
        amr: `${mu}${L}ْ`, nahyi: `لَا تُ${mu}${L}ْ`, isimMakan: `مُ${F}َا${A}َ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Tidak ada Isim Alat qiyasi untuk wazan Tsulatsi Mazid.',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يُ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${mu}${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُمْ', form: `${mu}${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `${mu}${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${mu}${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `${mu}${L}ْنَ` },
      ],
    };
  }

  if (bab === 'tafaala') {
    const m = `تَ${F}َ${A}َّ${L}`;
    const mu = `تَ${F}َ${A}َّ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab V: تَفَعَّلَ - يَتَفَعَّلُ', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Tafa’’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يَ${mu}${L}ُ`, madhiMajhul: `تُ${F}ُ${A}ِّ${L}َ`, mudhariMajhul: `يُ${mu}${L}ُ`,
        mashdar: `تَ${F}َ${A}ُّ${L}ًا`, isimFail: `مُ${F}َ${A}ِّ${L}ٌ`, isimMaful: `مُ${F}َ${A}َّ${L}ٌ`,
        amr: `${m}ْ`, nahyi: `لَا تَ${mu}${L}ْ`, isimMakan: `مُ${F}َ${A}َّ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Tidak ada Isim Alat untuk wazan Mazid V.',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يَ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${m}ْ` }, { dhamir: 'أَنْتُمَا', form: `${m}َا` }, { dhamir: 'أَنْتُمْ', form: `${m}ُوا` },
        { dhamir: 'أَنْتِ', form: `${m}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${m}َا` }, { dhamir: 'أَنْتُنَّ', form: `${m}ْنَ` },
      ],
    };
  }

  if (bab === 'tafaaala') {
    const m = `تَ${F}َا${A}َ${L}`;
    const mu = `تَ${F}َا${A}َ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab VI: تَفَاعَلَ - يَتَفَاعَلُ', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Tafā’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يَ${mu}${L}ُ`, madhiMajhul: `تُ${F}ُو${A}ِ${L}َ`, mudhariMajhul: `يُ${mu}${L}ُ`,
        mashdar: `تَ${F}َا${A}ُ${L}ًا`, isimFail: `مُتَ${F}َا${A}ِ${L}ٌ`, isimMaful: `مُتَ${F}َا${A}َ${L}ٌ`,
        amr: `${m}ْ`, nahyi: `لَا تَ${mu}${L}ْ`, isimMakan: `مُتَ${F}َا${A}َ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Tidak ada Isim Alat untuk wazan Mazid VI.',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يَ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `${m}ْ` }, { dhamir: 'أَنْتُمَا', form: `${m}َا` }, { dhamir: 'أَنْتُمْ', form: `${m}ُوا` },
        { dhamir: 'أَنْتِ', form: `${m}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `${m}َا` }, { dhamir: 'أَنْتُنَّ', form: `${m}ْنَ` },
      ],
    };
  }

  if (bab === 'infala') {
    const m = `اِنْ${F}َ${A}َ${L}`;
    const mu = `نْ${F}َ${A}ِ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab VII: اِنْفَعَلَ - يَنْفَعِلُ (Lazim)', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Infa’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يَ${mu}${L}ُ`, madhiMajhul: '—', mudhariMajhul: '—',
        mashdar: `اِنْ${F}ِ${A}َا${L}ًا`, isimFail: `مُنْ${F}َ${A}ِ${L}ٌ`, isimMaful: '—',
        amr: `اِنْ${F}َ${A}ِ${L}ْ`, nahyi: `لَا تَ${mu}${L}ْ`, isimMakan: `مُنْ${F}َ${A}َ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Mazid VII bersifat Lazim sehingga tidak memiliki majhul, isim maf’ul, maupun isim alat.',
        majhulNote: 'Wazan اِنْفَعَلَ selalu Lazim (tidak butuh objek).',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يَ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `اِنْ${F}َ${A}ِ${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `اِنْ${F}َ${A}ِ${L}َا` }, { dhamir: 'أَنْتُمْ', form: `اِنْ${F}َ${A}ِ${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `اِنْ${F}َ${A}ِ${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `اِنْ${F}َ${A}ِ${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `اِنْ${F}َ${A}ِ${L}ْنَ` },
      ],
    };
  }

  if (bab === 'iftala') {
    const m = `اِ${F}ْتَ${A}َ${L}`;
    const mu = `${F}ْتَ${A}ِ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab VIII: اِفْتَعَلَ - يَفْتَعِلُ', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Ifta’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يَ${mu}${L}ُ`, madhiMajhul: `اُ${F}ْتُ${A}ِ${L}َ`, mudhariMajhul: `يُ${F}ْتَ${A}َ${L}ُ`,
        mashdar: `اِ${F}ْتِ${A}َا${L}ًا`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُ${F}ْتَ${A}َ${L}ٌ`,
        amr: `اِ${F}ْتَ${A}ِ${L}ْ`, nahyi: `لَا تَ${mu}${L}ْ`, isimMakan: `مُ${F}ْتَ${A}َ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Tidak ada Isim Alat qiyasi untuk wazan Mazid VIII.',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يَ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `اِ${F}ْتَ${A}ِ${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `اِ${F}ْتَ${A}ِ${L}َا` }, { dhamir: 'أَنْتُمْ', form: `اِ${F}ْتَ${A}ِ${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `اِ${F}ْتَ${A}ِ${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `اِ${F}ْتَ${A}ِ${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `اِ${F}ْتَ${A}ِ${L}ْنَ` },
      ],
    };
  }

  if (bab === 'istafala') {
    const m = `اِسْتَ${F}ْ${A}َ${L}`;
    const mu = `سْتَ${F}ْ${A}ِ`;
    return {
      id: `custom-${bab}`, label: `${m}َ`, babLabel: 'Mazid Bab X: اِسْتَفْعَلَ - يَسْتَفْعِلُ', category: 'mazid',
      meaningId: `Akar (${F}-${A}-${L}) pola Istaf’ala`, rootAr: `${F} ${A} ${L}`,
      istilahi: {
        madhiMaruf: `${m}َ`, mudhariMaruf: `يَ${mu}${L}ُ`, madhiMajhul: `اُسْتُ${F}ْ${A}ِ${L}َ`, mudhariMajhul: `يُسْتَ${F}ْ${A}َ${L}ُ`,
        mashdar: `اِسْتِ${F}ْ${A}َا${L}ًا`, isimFail: `مُ${mu}${L}ٌ`, isimMaful: `مُسْتَ${F}ْ${A}َ${L}ٌ`,
        amr: `اِسْتَ${F}ْ${A}ِ${L}ْ`, nahyi: `لَا تَ${mu}${L}ْ`, isimMakan: `مُسْتَ${F}ْ${A}َ${L}ٌ`,
        isimAlat: null, isimAlatNote: 'Tidak ada Isim Alat qiyasi untuk wazan Mazid X.',
      },
      madhi14: makeMadhi14(m),
      mudhari14: makeMudhari14('يَ', mu, L),
      amr6: [
        { dhamir: 'أَنْتَ', form: `اِسْتَ${F}ْ${A}ِ${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `اِسْتَ${F}ْ${A}ِ${L}َا` }, { dhamir: 'أَنْتُمْ', form: `اِسْتَ${F}ْ${A}ِ${L}ُوا` },
        { dhamir: 'أَنْتِ', form: `اِسْتَ${F}ْ${A}ِ${L}ِي` }, { dhamir: 'أَنْتُمَا (ث)', form: `اِسْتَ${F}ْ${A}ِ${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `اِسْتَ${F}ْ${A}ِ${L}ْنَ` },
      ],
    };
  }

  // Tsulatsi Mujarrad (Bab 1 sampai Bab 6 lengkap!)
  const aynMadhi = bab === 'bab5-uu' ? 'ُ' : bab === 'bab4-ia' || bab === 'bab6-ii' ? 'ِ' : 'َ';
  const aynMudhari = bab === 'bab1-u' || bab === 'bab5-uu' ? 'ُ' : bab === 'bab2-i' || bab === 'bab6-ii' ? 'ِ' : 'َ';
  const amrHamzah = bab === 'bab1-u' || bab === 'bab5-uu' ? 'اُ' : 'اِ';
  const isBab5 = bab === 'bab5-uu';
  const m = `${F}َ${A}${aynMadhi}${L}`;
  const mu = `${F}ْ${A}${aynMudhari}`;

  const meta = BAB_META[bab];
  const isimFailForm = isBab5 ? `${F}َ${A}ِي${L}ٌ` : `${F}َا${A}ِ${L}ٌ`;
  const mashdarForm = isBab5 ? `${F}ُ${A}ْ${L}ًا` : `${F}َ${A}ْ${L}ًا`;
  const isimMakanForm = bab === 'bab2-i' || bab === 'bab6-ii' ? `مَ${F}ْ${A}ِ${L}ٌ` : `مَ${F}ْ${A}َ${L}ٌ`;

  return {
    id: `custom-${bab}`,
    label: `${m}َ`,
    babLabel: `Tsulatsi ${meta.label}: ${meta.wazanAr}`,
    category: 'shahih',
    meaningId: `Akar (${F}-${A}-${L}) ${meta.label}`,
    rootAr: `${F} ${A} ${L}`,
    istilahi: {
      madhiMaruf: `${m}َ`,
      mudhariMaruf: `يَ${mu}${L}ُ`,
      madhiMajhul: isBab5 ? '—' : `${F}ُ${A}ِ${L}َ`,
      mudhariMajhul: isBab5 ? '—' : `يُ${F}ْ${A}َ${L}ُ`,
      mashdar: mashdarForm,
      isimFail: isimFailForm,
      isimMaful: isBab5 ? '—' : `مَ${F}ْ${A}ُو${L}ٌ`,
      amr: `${amrHamzah}${mu}${L}ْ`,
      nahyi: `لَا تَ${mu}${L}ْ`,
      isimMakan: isimMakanForm,
      isimAlat: isBab5 ? null : `مِ${F}ْ${A}َ${L}ٌ / مِ${F}ْ${A}َا${L}ٌ`,
      isimAlatNote: isBab5 ? 'Bab 5 (فَعُلَ) selalu Lazim (sifat tetap), sehingga tidak memiliki Majhul, Isim Maf’ul, maupun Isim Alat.' : undefined,
      majhulNote: isBab5 ? 'Bab 5 selalu Lazim sehingga tidak memiliki bentuk pasif (majhul).' : undefined,
    },
    madhi14: makeMadhi14(m),
    mudhari14: makeMudhari14('يَ', mu, L),
    amr6: [
      { dhamir: 'أَنْتَ', form: `${amrHamzah}${mu}${L}ْ` }, { dhamir: 'أَنْتُمَا', form: `${amrHamzah}${mu}${L}َا` },
      { dhamir: 'أَنْتُمْ', form: `${amrHamzah}${mu}${L}ُوا` }, { dhamir: 'أَنْتِ', form: `${amrHamzah}${mu}${L}ِي` },
      { dhamir: 'أَنْتُمَا (ث)', form: `${amrHamzah}${mu}${L}َا` }, { dhamir: 'أَنْتُنَّ', form: `${amrHamzah}${mu}${L}ْنَ` },
    ],
  };
}

export const VERB_PRESETS: VerbPreset[] = [
  {
    ...generateCustomShahih('ن', 'ص', 'ر', 'bab1-u'),
    id: 'nasara', label: 'نَصَرَ', meaningId: 'Menolong', babLabel: 'Shahih Bab 1: فَعَلَ - يَفْعُلُ',
    istilahi: { ...generateCustomShahih('ن', 'ص', 'ر', 'bab1-u').istilahi, isimAlat: 'مِنْصَرٌ' },
  },
  {
    ...generateCustomShahih('ك', 'ت', 'ب', 'bab1-u'),
    id: 'kataba', label: 'كَتَبَ', meaningId: 'Menulis', babLabel: 'Shahih Bab 1: فَعَلَ - يَفْعُلُ',
    istilahi: {
      madhiMaruf: 'كَتَبَ', mudhariMaruf: 'يَكْتُبُ', madhiMajhul: 'كُتِبَ', mudhariMajhul: 'يُكْتَبُ',
      mashdar: 'كِتَابَةً / كَتْبًا', isimFail: 'كَاتِبٌ', isimMaful: 'مَكْتُوبٌ',
      amr: 'اُكْتُبْ', nahyi: 'لَا تَكْتُبْ', isimMakan: 'مَكْتَبٌ', isimAlat: 'مِكْتَبٌ',
    },
  },
  {
    ...generateCustomShahih('ض', 'ر', 'ب', 'bab2-i'),
    id: 'daraba', label: 'ضَرَبَ', meaningId: 'Memukul / Memberi contoh', babLabel: 'Shahih Bab 2: فَعَلَ - يَفْعِلُ',
    istilahi: { ...generateCustomShahih('ض', 'ر', 'ب', 'bab2-i').istilahi, isimAlat: 'مِضْرَبٌ' },
  },
  {
    ...generateCustomShahih('ف', 'ت', 'ح', 'bab3-a'),
    id: 'fataha', label: 'فَتَحَ', meaningId: 'Membuka', babLabel: 'Shahih Bab 3: فَعَلَ - يَفْعَلُ',
    istilahi: { ...generateCustomShahih('ف', 'ت', 'ح', 'bab3-a').istilahi, isimAlat: 'مِفْتَاحٌ' },
  },
  {
    ...generateCustomShahih('ع', 'ل', 'م', 'bab4-ia'),
    id: 'alima', label: 'عَلِمَ', meaningId: 'Mengetahui', babLabel: 'Shahih Bab 4: فَعِلَ - يَفْعَلُ',
    istilahi: {
      madhiMaruf: 'عَلِمَ', mudhariMaruf: 'يَعْلَمُ', madhiMajhul: 'عُلِمَ', mudhariMajhul: 'يُعْلَمُ',
      mashdar: 'عِلْمًا', isimFail: 'عَالِمٌ', isimMaful: 'مَعْلُومٌ',
      amr: 'اِعْلَمْ', nahyi: 'لَا تَعْلَمْ', isimMakan: 'مَعْلَمٌ',
      isimAlat: null, isimAlatNote: 'Perbuatan hati/ilmu tidak memakai alat fisik (sama’i).',
    },
  },
  {
    ...generateCustomShahih('ح', 'س', 'ن', 'bab5-uu'),
    id: 'hasuna', label: 'حَسُنَ', meaningId: 'Baik / Indah', babLabel: 'Shahih Bab 5: فَعُلَ - يَفْعُلُ (Lazim)',
    nahwuBridge: {
      transitivity: 'Lazim (Tanpa Maf’ul)',
      isimFailExampleAr: 'حَسُنَ خُلُقُ الطَّالِبِ',
      isimFailNoteId: 'Seluruh fi’il Bab 5 adalah Lazim (sifat tetap), sehingga tidak memiliki Majhul, Isim Maf’ul, maupun Isim Alat.',
      syntaxTipId: 'Isim Fa’ilnya sering berbentuk Shifah Musyabbahah seperti حَسَنٌ / كَرِيمٌ.',
    },
    istilahi: {
      madhiMaruf: 'حَسُنَ', mudhariMaruf: 'يَحْسُنُ', madhiMajhul: '—', mudhariMajhul: '—',
      mashdar: 'حُسْنًا', isimFail: 'حَسَنٌ (صِفَةٌ مُشَبَّهَةٌ)', isimMaful: '—',
      amr: 'اُحْسُنْ', nahyi: 'لَا تَحْسُنْ', isimMakan: 'مَحْسَنٌ',
      isimAlat: null, isimAlatNote: 'Bab 5 (فَعُلَ) selalu Lazim sehingga tidak memiliki Isim Alat.',
      majhulNote: 'Fi’il Bab 5 tidak memiliki bentuk pasif (majhul) maupun Isim Maf’ul.',
    },
  },
  {
    ...generateCustomShahih('ح', 'س', 'ب', 'bab6-ii'),
    id: 'hasiba', label: 'حَسِبَ', meaningId: 'Mengira / Menyangka', babLabel: 'Shahih Bab 6: فَعِلَ - يَفْعِلُ',
    nahwuBridge: {
      transitivity: 'Muta’addi 2 Maf’ul',
      isimFailExampleAr: 'حَسِبَ الطَّالِبُ النَّحْوَ صَعْبًا',
      isimFailNoteId: 'Termasuk saudari ظَنَّ (Af’al al-Qulub) yang menashabkan 2 maf’ul sekaligus.',
      syntaxTipId: 'Bab 6 (فَعِلَ - يَفْعِلُ) adalah bab Tsulatsi yang paling langka dalam bahasa Arab.',
    },
    istilahi: {
      madhiMaruf: 'حَسِبَ', mudhariMaruf: 'يَحْسِبُ', madhiMajhul: 'حُسِبَ', mudhariMajhul: 'يُحْسَبُ',
      mashdar: 'حُسْبَانًا', isimFail: 'حَاسِبٌ', isimMaful: 'مَحْسُوبٌ',
      amr: 'اِحْسِبْ', nahyi: 'لَا تَحْسِبْ', isimMakan: 'مَحْسِبٌ',
      isimAlat: null, isimAlatNote: 'Perbuatan batin (mengira) tidak memiliki Isim Alat.',
    },
  },
  {
    id: 'madda', label: 'مَدَّ', babLabel: 'Mudha’af (مُضَاعَف): فَعَّ - يَفُعُّ', category: 'mutal',
    meaningId: 'Memanjangkan / Membentangkan', rootAr: 'م د د',
    istilahi: {
      madhiMaruf: 'مَدَّ', mudhariMaruf: 'يَمُدُّ', madhiMajhul: 'مُدَّ', mudhariMajhul: 'يُمَدُّ',
      mashdar: 'مَدًّا', isimFail: 'مَادٌّ', isimMaful: 'مَمْدُودٌ',
      amr: 'مُدَّ / اُمْدُدْ', nahyi: 'لَا تَمُدَّ / لَا تَمْدُدْ', isimMakan: 'مَمَدٌّ', isimAlat: 'مِمَدٌّ',
    },
    madhi14: ['مَدَّ','مَدَّا','مَدُّوا','مَدَّتْ','مَدَّتَا','مَدَدْنَ','مَدَدْتَ','مَدَدْتُمَا','مَدَدْتُمْ','مَدَدْتِ','مَدَدْتُمَا','مَدَدْتُنَّ','مَدَدْتُ','مَدَدْنَا'],
    mudhari14: ['يَمُدُّ','يَمُدَّانِ','يَمُدُّونَ','تَمُدُّ','تَمُدَّانِ','يَمْدُدْنَ','تَمُدُّ','تَمُدَّانِ','تَمُدُّونَ','تَمُدِّينَ','تَمُدَّانِ','تَمْدُدْنَ','أَمُدُّ','نَمُدُّ'],
    amr6: [{dhamir:'أَنْتَ',form:'مُدَّ'},{dhamir:'أَنْتُمَا',form:'مُدَّا'},{dhamir:'أَنْتُمْ',form:'مُدُّوا'},{dhamir:'أَنْتِ',form:'مُدِّي'},{dhamir:'أَنْتُمَا (ث)',form:'مُدَّا'},{dhamir:'أَنْتُنَّ',form:'اُمْدُدْنَ'}],
  },
  {
    id: 'waada', label: 'وَعَدَ', babLabel: 'Mitsal Wawi (مِثَال): وَعَدَ - يَعِدُ', category: 'mutal',
    meaningId: 'Berjanji', rootAr: 'و ع د',
    istilahi: {
      madhiMaruf: 'وَعَدَ', mudhariMaruf: 'يَعِدُ', madhiMajhul: 'وُعِدَ', mudhariMajhul: 'يُوعَدُ',
      mashdar: 'وَعْدًا / عِدَةً', isimFail: 'وَاعِدٌ', isimMaful: 'مَوْعُودٌ',
      amr: 'عِدْ', nahyi: 'لَا تَعِدْ', isimMakan: 'مَوْعِدٌ', isimAlat: null, isimAlatNote: 'Berjanji adalah perbuatan maknawi sehingga tidak memiliki Isim Alat.',
    },
    madhi14: ['وَعَدَ','وَعَدَا','وَعَدُوا','وَعَدَتْ','وَعَدَتَا','وَعَدْنَ','وَعَدْتَ','وَعَدْتُمَا','وَعَدْتُمْ','وَعَدْتِ','وَعَدْتُمَا','وَعَدْتُنَّ','وَعَدْتُ','وَعَدْنَا'],
    mudhari14: ['يَعِدُ','يَعِدَانِ','يَعِدُونَ','تَعِدُ','تَعِدَانِ','يَعِدْنَ','تَعِدُ','تَعِدَانِ','تَعِدُونَ','تَعِدِينَ','تَعِدَانِ','تَعِدْنَ','أَعِدُ','نَعِدُ'],
    amr6: [{dhamir:'أَنْتَ',form:'عِدْ'},{dhamir:'أَنْتُمَا',form:'عِدَا'},{dhamir:'أَنْتُمْ',form:'عِدُوا'},{dhamir:'أَنْتِ',form:'عِدِي'},{dhamir:'أَنْتُمَا (ث)',form:'عِدَا'},{dhamir:'أَنْتُنَّ',form:'عِدْنَ'}],
  },
  {
    id: 'qala', label: 'قَالَ', babLabel: 'Ajwaf Wawi (أَجْوَف): قَالَ - يَقُولُ', category: 'mutal',
    meaningId: 'Berkata', rootAr: 'ق و ل',
    istilahi: {
      madhiMaruf: 'قَالَ', mudhariMaruf: 'يَقُولُ', madhiMajhul: 'قِيلَ', mudhariMajhul: 'يُقَالُ',
      mashdar: 'قَوْلًا', isimFail: 'قَائِلٌ', isimMaful: 'مَقُولٌ',
      amr: 'قُلْ', nahyi: 'لَا تَقُلْ', isimMakan: 'مَقَالٌ', isimAlat: 'مِقْوَلٌ',
    },
    madhi14: ['قَالَ','قَالَا','قَالُوا','قَالَتْ','قَالَتَا','قُلْنَ','قُلْتَ','قُلْتُمَا','قُلْتُمْ','قُلْتِ','قُلْتُمَا','قُلْتُنَّ','قُلْتُ','قُلْنَا'],
    mudhari14: ['يَقُولُ','يَقُولَانِ','يَقُولُونَ','تَقُولُ','تَقُولَانِ','يَقُلْنَ','تَقُولُ','تَقُولَانِ','تَقُولُونَ','تَقُولِينَ','تَقُولَانِ','تَقُلْنَ','أَقُولُ','نَقُولُ'],
    amr6: [{dhamir:'أَنْتَ',form:'قُلْ'},{dhamir:'أَنْتُمَا',form:'قُولَا'},{dhamir:'أَنْتُمْ',form:'قُولُوا'},{dhamir:'أَنْتِ',form:'قُولِي'},{dhamir:'أَنْتُمَا (ث)',form:'قُولَا'},{dhamir:'أَنْتُنَّ',form:'قُلْنَ'}],
  },
  {
    id: 'daa', label: 'دَعَا', babLabel: 'Naqish Wawi (نَاقِص): دَعَا - يَدْعُو', category: 'mutal',
    meaningId: 'Berdoa / Menyeru', rootAr: 'د ع و',
    istilahi: {
      madhiMaruf: 'دَعَا', mudhariMaruf: 'يَدْعُو', madhiMajhul: 'دُعِيَ', mudhariMajhul: 'يُدْعَى',
      mashdar: 'دُعَاءً / دَعْوَةً', isimFail: 'دَاعٍ', isimMaful: 'مَدْعُوٌّ',
      amr: 'اُدْعُ', nahyi: 'لَا تَدْعُ', isimMakan: 'مَدْعًى', isimAlat: null, isimAlatNote: 'Tidak memiliki Isim Alat qiyasi.',
    },
    madhi14: ['دَعَا','دَعَوَا','دَعَوْا','دَعَتْ','دَعَتَا','دَعَوْنَ','دَعَوْتَ','دَعَوْتُمَا','دَعَوْتُمْ','دَعَوْتِ','دَعَوْتُمَا','دَعَوْتُنَّ','دَعَوْتُ','دَعَوْنَا'],
    mudhari14: ['يَدْعُو','يَدْعُوَانِ','يَدْعُونَ','تَدْعُو','تَدْعُوَانِ','يَدْعُونَ','تَدْعُو','تَدْعُوَانِ','تَدْعُونَ','تَدْعِينَ','تَدْعُوَانِ','تَدْعُونَ','أَدْعُو','نَدْعُو'],
    amr6: [{dhamir:'أَنْتَ',form:'اُدْعُ'},{dhamir:'أَنْتُمَا',form:'اُدْعُوَا'},{dhamir:'أَنْتُمْ',form:'اُدْعُوا'},{dhamir:'أَنْتِ',form:'اُدْعِي'},{dhamir:'أَنْتُمَا (ث)',form:'اُدْعُوَا'},{dhamir:'أَنْتُنَّ',form:'اُدْعُونَ'}],
  },
  {
    id: 'rama', label: 'رَمَى', babLabel: 'Naqish Ya’i (نَاقِص): رَمَى - يَرْمِي', category: 'mutal',
    meaningId: 'Melempar', rootAr: 'ر م ي',
    istilahi: {
      madhiMaruf: 'رَمَى', mudhariMaruf: 'يَرْمِي', madhiMajhul: 'رُمِيَ', mudhariMajhul: 'يُرْمَى',
      mashdar: 'رَمْيًا', isimFail: 'رَامٍ', isimMaful: 'مَرْمِيٌّ',
      amr: 'اِرْمِ', nahyi: 'لَا تَرْمِ', isimMakan: 'مَرْمًى', isimAlat: 'مِرْمًى / مِرْمَاةٌ',
    },
    madhi14: ['رَمَى','رَمَيَا','رَمَوْا','رَمَتْ','رَمَتَا','رَمَيْنَ','رَمَيْتَ','رَمَيْتُمَا','رَمَيْتُمْ','رَمَيْتِ','رَمَيْتُمَا','رَمَيْتُنَّ','رَمَيْتُ','رَمَيْنَا'],
    mudhari14: ['يَرْمِي','يَرْمِيَانِ','يَرْمُونَ','تَرْمِي','تَرْمِيَانِ','يَرْمِينَ','تَرْمِي','تَرْمِيَانِ','تَرْمُونَ','تَرْمِينَ','تَرْمِيَانِ','تَرْمِينَ','أَرْمِي','نَرْمِي'],
    amr6: [{dhamir:'أَنْتَ',form:'اِرْمِ'},{dhamir:'أَنْتُمَا',form:'اِرْمِيَا'},{dhamir:'أَنْتُمْ',form:'اِرْمُوا'},{dhamir:'أَنْتِ',form:'اِرْمِي'},{dhamir:'أَنْتُمَا (ث)',form:'اِرْمِيَا'},{dhamir:'أَنْتُنَّ',form:'اِرْمِينَ'}],
  },
  {
    ...generateCustomShahih('ك', 'ر', 'م', 'afala'),
    id: 'akrama', label: 'أَكْرَمَ', meaningId: 'Memuliakan', babLabel: 'Mazid Bab IV: أَفْعَلَ - يُفْعِلُ',
  },
  {
    ...generateCustomShahih('ع', 'ل', 'م', 'faala'),
    id: 'allama', label: 'عَلَّمَ', meaningId: 'Mengajarkan', babLabel: 'Mazid Bab II: فَعَّلَ - يُفَعِّلُ',
  },
  {
    ...generateCustomShahih('ج', 'ه', 'د', 'faaala'),
    id: 'jahada', label: 'جَاهَدَ', meaningId: 'Bersungguh-sungguh / Berjihad', babLabel: 'Mazid Bab III: فَاعَلَ - يُفَاعِلُ',
  },
  {
    ...generateCustomShahih('غ', 'ف', 'ر', 'istafala'),
    id: 'istaghfara', label: 'اِسْتَغْفَرَ', meaningId: 'Memohon ampun', babLabel: 'Mazid Bab X: اِسْتَفْعَلَ - يَسْتَفْعِلُ',
    nahwuBridge: {
      transitivity: 'Muta’addi (Butuh Maf’ul)',
      isimFailExampleAr: 'وَالْمُسْتَغْفِرِينَ بِالْأَسْحَارِ',
      isimFailNoteId: 'Isim fa’il pola مُسْتَفْعِل beramal seperti fi’ilnya ketika diberi ال.',
      syntaxTipId: 'Mashdar اِسْتِغْفَارًا berperan sebagai Maf’ul Mutlaq atau Maf’ul li-Ajlih.',
    },
  },
  {
    id: 'akala', label: 'أَكَلَ', babLabel: 'Mahmuz al-Fa’ (مَهْمُوز الْفَاء): أَكَلَ - يَأْكُلُ', category: 'mahmuz-lafif',
    meaningId: 'Makan', rootAr: 'أ ك ل',
    nahwuBridge: {
      transitivity: 'Muta’addi (Butuh Maf’ul)',
      isimFailExampleAr: 'زَيْدٌ آكِلٌ طَعَامَهُ',
      isimFailNoteId: 'Isim fa’il آكِلٌ menashabkan maf’ul bih طَعَامَهُ.',
      syntaxTipId: 'Fi’il amr-nya: كُلْ (hamzah awal dibuang karena sering dipakai).',
    },
    istilahi: {
      madhiMaruf: 'أَكَلَ', mudhariMaruf: 'يَأْكُلُ', madhiMajhul: 'أُكِلَ', mudhariMajhul: 'يُؤْكَلُ',
      mashdar: 'أَكْلًا', isimFail: 'آكِلٌ', isimMaful: 'مَأْكُولٌ',
      amr: 'كُلْ', nahyi: 'لَا تَأْكُلْ', isimMakan: 'مَأْكَلٌ', isimAlat: 'مِئْكَلٌ',
    },
    madhi14: ['أَكَلَ','أَكَلَا','أَكَلُوا','أَكَلَتْ','أَكَلَتَا','أَكَلْنَ','أَكَلْتَ','أَكَلْتُمَا','أَكَلْتُمْ','أَكَلْتِ','أَكَلْتُمَا','أَكَلْتُنَّ','أَكَلْتُ','أَكَلْنَا'],
    mudhari14: ['يَأْكُلُ','يَأْكُلَانِ','يَأْكُلُونَ','تَأْكُلُ','تَأْكُلَانِ','يَأْكُلْنَ','تَأْكُلُ','تَأْكُلَانِ','تَأْكُلُونَ','تَأْكُلِينَ','تَأْكُلَانِ','تَأْكُلْنَ','آكُلُ','نَأْكُلُ'],
    amr6: [{dhamir:'أَنْتَ',form:'كُلْ'},{dhamir:'أَنْتُمَا',form:'كُلَا'},{dhamir:'أَنْتُمْ',form:'كُلُوا'},{dhamir:'أَنْتِ',form:'كُلِي'},{dhamir:'أَنْتُمَا (ث)',form:'كُلَا'},{dhamir:'أَنْتُنَّ',form:'كُلْنَ'}],
  },
  {
    id: 'saala', label: 'سَأَلَ', babLabel: 'Mahmuz al-‘Ain (مَهْمُوز الْعَيْن): سَأَلَ - يَسْأَلُ', category: 'mahmuz-lafif',
    meaningId: 'Bertanya / Meminta', rootAr: 'س أ ل',
    nahwuBridge: {
      transitivity: 'Muta’addi 2 Maf’ul',
      isimFailExampleAr: 'وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ',
      isimFailNoteId: 'Isim fa’il السَّائِلَ berhak menashabkan objek pertanyaan.',
      syntaxTipId: 'سَأَلَ dapat memiliki 2 Maf’ul Bih: سَأَلْتُ اللَّهَ الْجَنَّةَ.',
    },
    istilahi: {
      madhiMaruf: 'سَأَلَ', mudhariMaruf: 'يَسْأَلُ', madhiMajhul: 'سُئِلَ', mudhariMajhul: 'يُسْأَلُ',
      mashdar: 'سُؤَالًا', isimFail: 'سَائِلٌ', isimMaful: 'مَسْؤُولٌ',
      amr: 'اِسْأَلْ / سَلْ', nahyi: 'لَا تَسْأَلْ', isimMakan: 'مَسْأَلَةٌ', isimAlat: null, isimAlatNote: 'Bertanya tidak menggunakan alat fisik khusus.',
    },
    madhi14: ['سَأَلَ','سَأَلَا','سَأَلُوا','سَأَلَتْ','سَأَلَتَا','سَأَلْنَ','سَأَلْتَ','سَأَلْتُمَا','سَأَلْتُمْ','سَأَلْتِ','سَأَلْتُمَا','سَأَلْتُنَّ','سَأَلْتُ','سَأَلْنَا'],
    mudhari14: ['يَسْأَلُ','يَسْأَلَانِ','يَسْأَلُونَ','تَسْأَلُ','تَسْأَلَانِ','يَسْأَلْنَ','تَسْأَلُ','تَسْأَلَانِ','تَسْأَلُونَ','تَسْأَلِينَ','تَسْأَلَانِ','تَسْأَلْنَ','أَسْأَلُ','نَسْأَلُ'],
    amr6: [{dhamir:'أَنْتَ',form:'اِسْأَلْ'},{dhamir:'أَنْتُمَا',form:'اِسْأَلَا'},{dhamir:'أَنْتُمْ',form:'اِسْأَلُوا'},{dhamir:'أَنْتِ',form:'اِسْأَلِي'},{dhamir:'أَنْتُمَا (ث)',form:'اِسْأَلَا'},{dhamir:'أَنْتُنَّ',form:'اِسْأَلْنَ'}],
  },
  {
    id: 'qaraa', label: 'قَرَأَ', babLabel: 'Mahmuz al-Lam (مَهْمُوز اللَّام): قَرَأَ - يَقْرَأُ', category: 'mahmuz-lafif',
    meaningId: 'Membaca', rootAr: 'ق ر أ',
    nahwuBridge: {
      transitivity: 'Muta’addi (Butuh Maf’ul)',
      isimFailExampleAr: 'زَيْدٌ قَارِئٌ الْقُرْآنَ',
      isimFailNoteId: 'Isim fa’il قَارِئٌ rafa’ dengan dhammah.',
      syntaxTipId: 'Saat majzum: لَمْ يَقْرَأْ (sukun di atas hamzah).',
    },
    istilahi: {
      madhiMaruf: 'قَرَأَ', mudhariMaruf: 'يَقْرَأُ', madhiMajhul: 'قُرِئَ', mudhariMajhul: 'يُقْرَأُ',
      mashdar: 'قِرَاءَةً', isimFail: 'قَارِئٌ', isimMaful: 'مَقْرُوءٌ',
      amr: 'اِقْرَأْ', nahyi: 'لَا تَقْرَأْ', isimMakan: 'مَقْرَأٌ', isimAlat: null, isimAlatNote: 'Tidak memiliki Isim Alat qiyasi.',
    },
    madhi14: ['قَرَأَ','قَرَآ','قَرَؤُوا','قَرَأَتْ','قَرَأَتَا','قَرَأْنَ','قَرَأْتَ','قَرَأْتُمَا','قَرَأْتُمْ','قَرَأْتِ','قَرَأْتُمَا','قَرَأْتُنَّ','قَرَأْتُ','قَرَأْنَا'],
    mudhari14: ['يَقْرَأُ','يَقْرَآنِ','يَقْرَؤُونَ','تَقْرَأُ','تَقْرَآنِ','يَقْرَأْنَ','تَقْرَأُ','تَقْرَآنِ','تَقْرَؤُونَ','تَقْرَئِينَ','تَقْرَآنِ','تَقْرَأْنَ','أَقْرَأُ','نَقْرَأُ'],
    amr6: [{dhamir:'أَنْتَ',form:'اِقْرَأْ'},{dhamir:'أَنْتُمَا',form:'اِقْرَآ'},{dhamir:'أَنْتُمْ',form:'اِقْرَؤُوا'},{dhamir:'أَنْتِ',form:'اِقْرَئِي'},{dhamir:'أَنْتُمَا (ث)',form:'اِقْرَآ'},{dhamir:'أَنْتُنَّ',form:'اِقْرَأْنَ'}],
  },
  {
    id: 'waqa', label: 'وَقَى', babLabel: 'Lafif Mafruq (لَفِيف مَفْرُوق): وَقَى - يَقِي', category: 'mahmuz-lafif',
    meaningId: 'Menjaga / Melindungi', rootAr: 'و ق ي',
    nahwuBridge: {
      transitivity: 'Muta’addi 2 Maf’ul',
      isimFailExampleAr: 'رَبَّنَا قِنَا عَذَابَ النَّارِ',
      isimFailNoteId: 'Isim fa’il وَاقٍ (isim manqush) rafa’/jar dengan tanda muqaddarah.',
      syntaxTipId: 'Fi’il amr paling unik: hanya 1 huruf قِ (jaga!) atau قُوا (QS. At-Tahrim: 6).',
    },
    istilahi: {
      madhiMaruf: 'وَقَى', mudhariMaruf: 'يَقِي', madhiMajhul: 'وُقِيَ', mudhariMajhul: 'يُوقَى',
      mashdar: 'وِقَايَةً', isimFail: 'وَاقٍ', isimMaful: 'مَوْقِيٌّ',
      amr: 'قِ', nahyi: 'لَا تَقِ', isimMakan: 'مَوْقًى', isimAlat: null, isimAlatNote: 'Tidak memiliki Isim Alat qiyasi.',
    },
    madhi14: ['وَقَى','وَقَيَا','وَقَوْا','وَقَتْ','وَقَتَا','وَقَيْنَ','وَقَيْتَ','وَقَيْتُمَا','وَقَيْتُمْ','وَقَيْتِ','وَقَيْتُمَا','وَقَيْتُنَّ','وَقَيْتُ','وَقَيْنَا'],
    mudhari14: ['يَقِي','يَقِيَانِ','يَقُونَ','تَقِي','تَقِيَانِ','يَقِينَ','تَقِي','تَقِيَانِ','تَقُونَ','تَقِينَ','تَقِيَانِ','تَقِينَ','أَقِي','نَقِي'],
    amr6: [{dhamir:'أَنْتَ',form:'قِ'},{dhamir:'أَنْتُمَا',form:'قِيَا'},{dhamir:'أَنْتُمْ',form:'قُوا'},{dhamir:'أَنْتِ',form:'قِي'},{dhamir:'أَنْتُمَا (ث)',form:'قِيَا'},{dhamir:'أَنْتُنَّ',form:'قِينَ'}],
  },
  {
    id: 'tawa', label: 'طَوَى', babLabel: 'Lafif Maqrun (لَفِيف مَقْرُون): طَوَى - يَطْوِي', category: 'mahmuz-lafif',
    meaningId: 'Melipat / Menggulung', rootAr: 'ط و ي',
    nahwuBridge: {
      transitivity: 'Muta’addi (Butuh Maf’ul)',
      isimFailExampleAr: 'يَوْمَ نَطْوِي السَّمَاءَ كَطَيِّ السِّجِلِّ',
      isimFailNoteId: 'Isim fa’il طَاوٍ dibuang ya-nya saat rafa’/jar nakirah.',
      syntaxTipId: 'Saat majzum: لَمْ يَطْوِ (huruf ‘illat terakhir dibuang).',
    },
    istilahi: {
      madhiMaruf: 'طَوَى', mudhariMaruf: 'يَطْوِي', madhiMajhul: 'طُوِيَ', mudhariMajhul: 'يُطْوَى',
      mashdar: 'طَيًّا', isimFail: 'طَاوٍ', isimMaful: 'مَطْوِيٌّ',
      amr: 'اِطْوِ', nahyi: 'لَا تَطْوِ', isimMakan: 'مَطْوًى', isimAlat: 'مِطْوَاةٌ',
    },
    madhi14: ['طَوَى','طَوَيَا','طَوَوْا','طَوَتْ','طَوَتَا','طَوَيْنَ','طَوَيْتَ','طَوَيْتُمَا','طَوَيْتُمْ','طَوَيْتِ','طَوَيْتُمَا','طَوَيْتُنَّ','طَوَيْتُ','طَوَيْنَا'],
    mudhari14: ['يَطْوِي','يَطْوِيَانِ','يَطْوُونَ','تَطْوِي','تَطْوِيَانِ','يَطْوِينَ','تَطْوِي','تَطْوِيَانِ','تَطْوُونَ','تَطْوِينَ','تَطْوِيَانِ','تَطْوِينَ','أَطْوِي','نَطْوِي'],
    amr6: [{dhamir:'أَنْتَ',form:'اِطْوِ'},{dhamir:'أَنْتُمَا',form:'اِطْوِيَا'},{dhamir:'أَنْتُمْ',form:'اِطْوُوا'},{dhamir:'أَنْتِ',form:'اِطْوِي'},{dhamir:'أَنْتُمَا (ث)',form:'اِطْوِيَا'},{dhamir:'أَنْتُنَّ',form:'اِطْوِينَ'}],
  },
  {
    id: 'dahraja', label: 'دَحْرَجَ', babLabel: 'Ruba’i Mujarrad (رُبَاعِي مُجَرَّد): فَعْلَلَ - يُفَعْلِلُ', category: 'rubai',
    meaningId: 'Menggelindingkan', rootAr: 'د ح ر ج',
    nahwuBridge: {
      transitivity: 'Muta’addi (Butuh Maf’ul)',
      isimFailExampleAr: 'زَيْدٌ مُدَحْرِجٌ الْكُرَةَ',
      isimFailNoteId: 'Isim fa’il Ruba’i selalu berawalan مَضْمُومُ المِيمِ (مُـ).',
      syntaxTipId: 'Mudhari’ Ruba’i selalu diawali dhammah (يُـ).',
    },
    istilahi: {
      madhiMaruf: 'دَحْرَجَ', mudhariMaruf: 'يُدَحْرِجُ', madhiMajhul: 'دُحْرِجَ', mudhariMajhul: 'يُدَحْرَجُ',
      mashdar: 'دَحْرَجَةً / دِحْرَاجًا', isimFail: 'مُدَحْرِجٌ', isimMaful: 'مُدَحْرَجٌ',
      amr: 'دَحْرِجْ', nahyi: 'لَا تُدَحْرِجْ', isimMakan: 'مُدَحْرَجٌ',
      isimAlat: null, isimAlatNote: 'Ruba’i tidak memiliki Isim Alat qiyasi.',
    },
    madhi14: ['دَحْرَجَ','دَحْرَجَا','دَحْرَجُوا','دَحْرَجَتْ','دَحْرَجَتَا','دَحْرَجْنَ','دَحْرَجْتَ','دَحْرَجْتُمَا','دَحْرَجْتُمْ','دَحْرَجْتِ','دَحْرَجْتُمَا','دَحْرَجْتُنَّ','دَحْرَجْتُ','دَحْرَجْنَا'],
    mudhari14: ['يُدَحْرِجُ','يُدَحْرِجَانِ','يُدَحْرِجُونَ','تُدَحْرِجُ','تُدَحْرِجَانِ','يُدَحْرِجْنَ','تُدَحْرِجُ','تُدَحْرِجَانِ','تُدَحْرِجُونَ','تُدَحْرِجِينَ','تُدَحْرِجَانِ','تُدَحْرِجْنَ','أُدَحْرِجُ','نُدَحْرِجُ'],
    amr6: [{dhamir:'أَنْتَ',form:'دَحْرِجْ'},{dhamir:'أَنْتُمَا',form:'دَحْرِجَا'},{dhamir:'أَنْتُمْ',form:'دَحْرِجُوا'},{dhamir:'أَنْتِ',form:'دَحْرِجِي'},{dhamir:'أَنْتُمَا (ث)',form:'دَحْرِجَا'},{dhamir:'أَنْتُنَّ',form:'دَحْرِجْنَ'}],
  },
  {
    id: 'tadahraja', label: 'تَدَحْرَجَ', babLabel: 'Ruba’i Mazid (تَفَعْلَلَ - يَتَفَعْلَلُ)', category: 'rubai',
    meaningId: 'Tergelinding (muthawa’ah)', rootAr: 'د ح ر ج',
    nahwuBridge: {
      transitivity: 'Lazim (Tanpa Maf’ul)',
      isimFailExampleAr: 'تَدَحْرَجَتِ الْكُرَةُ',
      isimFailNoteId: 'Pola تَفَعْلَلَ bersifat muthawa’ah (refleksif) tanpa maf’ul bih.',
      syntaxTipId: 'Isim setelahnya langsung menjadi Fa’il (marfu’).',
    },
    istilahi: {
      madhiMaruf: 'تَدَحْرَجَ', mudhariMaruf: 'يَتَدَحْرَجُ', madhiMajhul: 'تُدُحْرِجَ', mudhariMajhul: 'يُتَدَحْرَجُ',
      mashdar: 'تَدَحْرُجًا', isimFail: 'مُتَدَحْرِجٌ', isimMaful: 'مُتَدَحْرَجٌ',
      amr: 'تَدَحْرَجْ', nahyi: 'لَا تَتَدَحْرَجْ', isimMakan: 'مُتَدَحْرَجٌ',
      isimAlat: null, isimAlatNote: 'Ruba’i Mazid bersifat Lazim & tidak memiliki Isim Alat.',
    },
    madhi14: ['تَدَحْرَجَ','تَدَحْرَجَا','تَدَحْرَجُوا','تَدَحْرَجَتْ','تَدَحْرَجَتَا','تَدَحْرَجْنَ','تَدَحْرَجْتَ','تَدَحْرَجْتُمَا','تَدَحْرَجْتُمْ','تَدَحْرَجْتِ','تَدَحْرَجْتُمَا','تَدَحْرَجْتُنَّ','تَدَحْرَجْتُ','تَدَحْرَجْنَا'],
    mudhari14: ['يَتَدَحْرَجُ','يَتَدَحْرَجَانِ','يَتَدَحْرَجُونَ','تَتَدَحْرَجُ','تَتَدَحْرَجَانِ','يَتَدَحْرَجْنَ','تَتَدَحْرَجُ','تَتَدَحْرَجَانِ','تَتَدَحْرَجُونَ','تَتَدَحْرَجِينَ','تَتَدَحْرَجَانِ','تَتَدَحْرَجْنَ','أَتَدَحْرَجُ','نَتَدَحْرَجُ'],
    amr6: [{dhamir:'أَنْتَ',form:'تَدَحْرَجْ'},{dhamir:'أَنْتُمَا',form:'تَدَحْرَجَا'},{dhamir:'أَنْتُمْ',form:'تَدَحْرَجُوا'},{dhamir:'أَنْتِ',form:'تَدَحْرَجِي'},{dhamir:'أَنْتُمَا (ث)',form:'تَدَحْرَجَا'},{dhamir:'أَنْتُنَّ',form:'تَدَحْرَجْنَ'}],
  },
];
