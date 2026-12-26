import type { IrabCase, WordCategory } from '../types/nahwu';
import { stripTashkeel } from './arabic';

export interface ParsedFreeWord {
  raw: string;
  clean: string;
  prefixes: string[];
  suffixes: string[];
  stem: string;
  wordType: WordCategory;
  irabCase: IrabCase;
  roleGuess: string;
  reason: string;
  amilOffset?: number | null;
}

const HURUF_JAR = new Set(['من', 'إلى', 'الى', 'عن', 'على', 'في', 'رب', 'حتى', 'منذ', 'مذ']);
const NAWASIKH_INNA = new Set(['إن', 'ان', 'أن', 'كأن', 'لكن', 'ليت', 'لعل', 'إنما', 'أنما', 'كأنما']);
const NAWASIKH_KANA = new Set([
  'كان', 'كانت', 'كانوا', 'كنت', 'أصبح', 'أمسى', 'أضحى', 'ظل', 'بات', 'صار',
  'ليس', 'ليست', 'مازال', 'يكن', 'يكون', 'تكن', 'تكون',
]);
const NAWASHIB = new Set(['أن', 'لن', 'كي', 'إذن', 'اذن']);
const JAWAZIM = new Set(['لم', 'لما', 'مهما', 'متى', 'أين', 'حيثما']);
const DHAMIR = new Set([
  'هو', 'هي', 'هما', 'هم', 'هن', 'أنت', 'انت', 'أنتما', 'أنتم', 'أنتن',
  'أنا', 'انا', 'نحن', 'إياك', 'إياه',
]);
const ISYARAH = new Set(['هذا', 'هذه', 'هذان', 'هاتان', 'هؤلاء', 'ذلك', 'تلك', 'أولئك', 'هنا', 'هناك']);
const MAUSHUL = new Set(['الذي', 'التي', 'اللذان', 'اللتان', 'الذين', 'اللائي', 'اللاتي']);
const COMMON_PARTICLES = new Set([
  'قد', 'لقد', 'لا', 'ما', 'هل', 'بل', 'ثم', 'أو', 'أم', 'و', 'ف',
  'يا', 'أيها', 'أيتها', 'إلا', 'غير', 'سوى', 'نعم', 'بئس', 'سوف', 'كل', 'بعض',
]);

const KNOWN_FIIL_MADHI = new Set([
  'جاء', 'جاءت', 'ذهب', 'ذهبت', 'كتب', 'كتبت', 'قرأ', 'قرأت', 'سار', 'سرت',
  'مات', 'حضر', 'حضرت', 'جلس', 'جلست', 'قام', 'قامت', 'خرج', 'خرجت',
  'دخل', 'دخلت', 'سافر', 'استيقظ', 'استيقظت', 'نام', 'نامت', 'أكل', 'أكلت',
  'شرب', 'ضرب', 'نصر', 'فتح', 'علم', 'فهم', 'حفظ', 'صلى', 'صام', 'رأى',
  'رأيت', 'سمع', 'قال', 'قالت', 'دعا', 'رمى', 'خلق', 'نزل', 'بدأ', 'أحب',
  'تعلم', 'سجد', 'عبد', 'شكر', 'غفر', 'صبر', 'رجع', 'عرف', 'ملك', 'حمل',
  'غسل', 'كسر', 'قسم', 'ظلم', 'رفع', 'وضع', 'جمع', 'منع', 'نفع', 'شرح',
  'سأل', 'جعل', 'ترك', 'أكرم', 'أعطى', 'أمر', 'نهى', 'شهد', 'مضى', 'أتى',
  'وصل', 'عاد', 'نال', 'بنى', 'وجد', 'أخذ', 'عمل', 'صدق', 'كذب', 'فرح',
]);

const KNOWN_ALAM = new Set([
  'محمد', 'أحمد', 'احمد', 'إبراهيم', 'ابراهيم', 'إسماعيل', 'اسماعيل', 'إسحاق', 'اسحاق',
  'يعقوب', 'يوسف', 'يونس', 'يحيى', 'أنس', 'انس', 'أسامة', 'اسامة', 'أكرم', 'اشرف', 'أشرف',
  'زيد', 'عمرو', 'عمر', 'خالد', 'علي', 'حسن', 'حسين', 'عثمان', 'بكر', 'سعيد', 'سالم',
  'طارق', 'ياسين', 'بلال', 'معاذ', 'سليمان', 'داود', 'موسى', 'عيسى', 'نوح', 'آدم',
  'فاطمة', 'عائشة', 'مريم', 'خديجة', 'زينب', 'سلمى', 'حفصة', 'هند',
  'مكة', 'المدينة', 'مصر', 'بغداد', 'دمشق', 'القدس', 'جاكرتا', 'الله',
]);

const MAMNU_ALAM = new Set([
  'أحمد', 'احمد', 'إبراهيم', 'ابراهيم', 'إسماعيل', 'اسماعيل', 'إسحاق', 'اسحاق',
  'يعقوب', 'يوسف', 'يونس', 'يحيى', 'أسامة', 'اسامة', 'أكرم', 'أشرف', 'عمر', 'عثمان',
  'سليمان', 'داود', 'موسى', 'عيسى', 'آدم', 'فاطمة', 'عائشة', 'مريم', 'خديجة', 'زينب',
  'سلمى', 'حفصة', 'مكة', 'مصر', 'بغداد',
]);

const MAIYYAH_NOUNS = new Set([
  'طلوع', 'غروب', 'شروق', 'فجر', 'الفجر', 'شمس', 'الشمس', 'قمر', 'القمر',
  'نيل', 'النيل', 'جبل', 'الجبل', 'طريق', 'الطريق', 'ساحل', 'الساحل',
  'شاطئ', 'الشاطئ', 'سور', 'السور', 'أذان', 'الأذان', 'ليل', 'الليل',
  'نهار', 'النهار', 'مطر', 'المطر', 'سحاب', 'السحاب', 'سفر', 'وصول', 'ذهاب',
  'مجئ', 'مجيء', 'نهر', 'النهر', 'بحر', 'البحر', 'جدار', 'الجدار', 'سكة', 'السكة',
  'صلاة', 'الصلاة', 'صباح', 'الصباح', 'مساء', 'المساء', 'مغرب', 'المغرب', 'سحر', 'السحر',
]);

const ZHARF_WORDS = new Set([
  'أمام', 'امام', 'خلف', 'فوق', 'تحت', 'بين', 'عند', 'مع', 'قبل', 'بعد',
  'حول', 'داخل', 'خارج', 'فوق', 'يوم', 'ليلة', 'صباحا', 'مساء', 'غدا', 'أمس',
]);

const ATTACHED_SUFFIXES = ['كما', 'هما', 'كم', 'كن', 'هم', 'هن', 'نا', 'ها'];

function normNoHamza(s: string): string {
  return stripTashkeel(s).replace(/[أإآٱ]/g, 'ا').replace(/ـ/g, '');
}

function peelPrefixes(w: string): { prefixes: string[]; rest: string; hasWaw: boolean; hasJar: boolean; hasAl: boolean } {
  const prefixes: string[] = [];
  let rest = w;
  let hasWaw = false;
  let hasJar = false;
  let hasAl = false;

  const checks: [string, string][] = [
    ['و', 'و (Waw)'],
    ['ف', 'ف (Fa’ Athaf/Ta’qib)'],
    ['ب', 'ب (Huruf Jar)'],
    ['ل', 'ل (Jar/Ta’lil)'],
    ['ك', 'ك (Jar Tasybih)'],
    ['س', 'س (Istiqbal)'],
  ];

  for (let i = 0; i < 2; i++) {
    if (rest.length <= 3) break;
    let matched = false;
    for (const [ch, label] of checks) {
      if (
        rest.startsWith(ch) &&
        !COMMON_PARTICLES.has(rest) &&
        !HURUF_JAR.has(rest) &&
        !ISYARAH.has(rest) &&
        !MAUSHUL.has(rest) &&
        !KNOWN_ALAM.has(rest) &&
        !KNOWN_FIIL_MADHI.has(rest)
      ) {
        const cand = rest.slice(1);
        if ((ch === 'ب' || ch === 'ك' || ch === 'ل') && (cand.startsWith('ال') || DHAMIR.has(cand) || KNOWN_ALAM.has(cand))) {
          prefixes.push(label);
          rest = cand;
          hasJar = true;
          matched = true;
          break;
        }
        if (ch === 'و' && cand.length >= 2) {
          prefixes.push(label);
          rest = cand;
          hasWaw = true;
          matched = true;
          break;
        }
        if (ch === 'ف' && cand.length >= 2) {
          prefixes.push(label);
          rest = cand;
          matched = true;
          break;
        }
        if (ch === 'س' && /^[يتأن]/.test(cand) && cand.length >= 3) {
          prefixes.push(label);
          rest = cand;
          matched = true;
          break;
        }
      }
    }
    if (!matched) break;
  }

  if (rest.startsWith('ال') && rest.length >= 4 && !MAUSHUL.has(rest) && rest !== 'الله') {
    prefixes.push('ال (Ta’rif)');
    rest = rest.slice(2);
    hasAl = true;
  }

  return { prefixes, rest, hasWaw, hasJar, hasAl };
}

function peelSuffixes(w: string): { suffixes: string[]; stem: string } {
  const suffixes: string[] = [];
  let stem = w;
  for (const suf of ATTACHED_SUFFIXES) {
    if (stem.endsWith(suf) && stem.length - suf.length >= 2) {
      suffixes.push(`${suf} (Dhamir Muttashil)`);
      stem = stem.slice(0, stem.length - suf.length);
      break;
    }
  }
  if (stem.endsWith('ون') && stem.length >= 4) {
    suffixes.push('ون (Jamak Mudzakkar / Af’alul Khamsah)');
  } else if (stem.endsWith('ين') && stem.length >= 4) {
    suffixes.push('ين (Mutsanna / Jamak Nashab-Jar)');
  } else if (stem.endsWith('ات') && stem.length >= 4) {
    suffixes.push('ات (Jamak Mu’annats Salim)');
  }
  return { suffixes, stem };
}

function isMaiyyahNoun(wordNoAl: string, rawClean: string): boolean {
  return (
    MAIYYAH_NOUNS.has(wordNoAl) ||
    MAIYYAH_NOUNS.has(rawClean) ||
    MAIYYAH_NOUNS.has(`ال${wordNoAl}`)
  );
}

export function analyzeArabicSentence(input: string): ParsedFreeWord[] {
  const tokens = input
    .trim()
    .replace(/[.,،؛؟!:"«»()[\]{}]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const results: ParsedFreeWord[] = [];
  let seenVerbIdx: number | null = null;
  let seenFail = false;
  let seenMubtadaIdx: number | null = null;
  let seenNasikhIdx: number | null = null;
  let nasikhKind: 'inna' | 'kana' | null = null;
  let seenNasikhIsim = false;
  let expectJarIdx: number | null = null;
  let expectMudhariNashabIdx: number | null = null;
  let expectMudhariJazmIdx: number | null = null;
  let pendingStandaloneWawIdx: number | null = null;

  for (let idx = 0; idx < tokens.length; idx++) {
    const raw = tokens[idx];
    const cleanKeepHamzah = stripTashkeel(raw).replace(/ـ/g, '');
    const clean = normNoHamza(raw);
    const { prefixes, rest, hasWaw, hasJar, hasAl } = peelPrefixes(cleanKeepHamzah);
    const { suffixes, stem } = peelSuffixes(rest);
    const stemNorm = normNoHamza(stem);
    const restNorm = normNoHamza(rest);
    const prev = idx > 0 ? results[idx - 1] : null;
    const nextRaw = idx + 1 < tokens.length ? stripTashkeel(tokens[idx + 1]).replace(/ـ/g, '') : '';
    const nextHasAl = nextRaw.startsWith('ال') || nextRaw === 'الله';

    const hasSinPrefix = prefixes.some((p) => p.includes('Istiqbal'));
    const hasTanwinFath = raw.includes('\u064B');
    const hasTanwinDhamm = raw.includes('\u064C');
    const hasTanwinKasr = raw.includes('\u064D');

    let wordType: WordCategory = 'isim';
    let irabCase: IrabCase = 'rafa';
    let roleGuess = 'Khabar (Marfu’)';
    let reason = 'Menyempurnakan makna kalimat.';
    let amilOffset: number | null = null;

    // 1. Standalone Waw (detect Waw al-Ma'iyyah ahead of time)
    if (cleanKeepHamzah === 'و') {
      const nextRest = nextRaw.startsWith('ال') ? nextRaw.slice(2) : nextRaw;
      const isMaiyyah = seenVerbIdx !== null && isMaiyyahNoun(nextRest, nextRaw);
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = isMaiyyah ? 'Waw al-Ma’iyyah' : 'Waw ‘Athaf';
      reason = isMaiyyah
        ? 'Huruf waw bermakna “bersamaan dengan” (مَعَ), menuntut Maf’ul Ma’ahu manshub.'
        : 'Huruf penghubung (waw ‘athaf), mabni di atas fathah.';
      pendingStandaloneWawIdx = idx;
      results.push({ raw, clean: cleanKeepHamzah, prefixes, suffixes, stem, wordType, irabCase, roleGuess, reason, amilOffset: null });
      continue;
    }

    // 2. Particles & Nawasikh
    if (HURUF_JAR.has(cleanKeepHamzah) || HURUF_JAR.has(clean)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = 'Huruf Jar';
      reason = 'Mabni dan menjarkan Isim sesudahnya.';
      expectJarIdx = idx;
      pendingStandaloneWawIdx = null;
    } else if (NAWASIKH_INNA.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'mabni';
      const isKaffah = cleanKeepHamzah.endsWith('ما');
      roleGuess = isKaffah ? 'Inna + Ma Kaffah' : 'Harf Nasikh (Saudara إِنَّ)';
      reason = isKaffah
        ? 'Ma Kaffah membatalkan amal nashab إِنَّ sehingga kata sesudahnya kembali Marfu’.'
        : 'Menashabkan Isim dan merafa’kan Khabar.';
      if (!isKaffah) {
        seenNasikhIdx = idx;
        nasikhKind = 'inna';
        seenNasikhIsim = false;
      }
      expectJarIdx = null;
      pendingStandaloneWawIdx = null;
    } else if (NAWASIKH_KANA.has(cleanKeepHamzah) || NAWASIKH_KANA.has(stemNorm)) {
      wordType = 'fiil';
      irabCase = cleanKeepHamzah.startsWith('ي') || cleanKeepHamzah.startsWith('ت') ? 'rafa' : 'mabni';
      roleGuess = 'Fi’il Nasikh (Saudara كَانَ)';
      reason = 'Merafa’kan Isim dan menashabkan Khabarnya.';
      seenNasikhIdx = idx;
      nasikhKind = 'kana';
      seenNasikhIsim = false;
      expectJarIdx = null;
      pendingStandaloneWawIdx = null;
    } else if (NAWASHIB.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = 'Harf Nashab Mudhari’';
      reason = 'Menashabkan Fi’il Mudhari’ sesudahnya.';
      expectMudhariNashabIdx = idx;
    } else if (JAWAZIM.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = 'Adat Jazm';
      reason = 'Menjazmkan Fi’il Mudhari’ sesudahnya.';
      expectMudhariJazmIdx = idx;
    } else if (DHAMIR.has(cleanKeepHamzah) || DHAMIR.has(clean)) {
      wordType = 'isim';
      irabCase = 'mabni';
      roleGuess = idx === 0 ? 'Dhamir Munfashil (Mubtada’)' : 'Dhamir Munfashil';
      reason = 'Dhamir mabni (fi mahalli raf’in saat menjadi Mubtada’).';
      if (idx === 0) seenMubtadaIdx = idx;
    } else if (ISYARAH.has(cleanKeepHamzah)) {
      wordType = 'isim';
      irabCase = expectJarIdx !== null ? 'jar' : 'mabni';
      roleGuess = expectJarIdx !== null ? 'Isim Isyarah (Fi Mahalli Jar)' : idx === 0 ? 'Isim Isyarah (Mubtada’)' : 'Isim Isyarah';
      reason = 'Isim Isyarah mabni (kecuali mutsanna هذان/هاتان).';
      if (expectJarIdx !== null) {
        amilOffset = expectJarIdx;
        expectJarIdx = null;
      } else if (idx === 0) {
        seenMubtadaIdx = idx;
      }
    } else if (MAUSHUL.has(cleanKeepHamzah)) {
      wordType = 'isim';
      irabCase = 'mabni';
      roleGuess = 'Isim Maushul';
      reason = 'Mabni dan diikuti Shilah Maushul.';
      expectJarIdx = null;
    } else if (COMMON_PARTICLES.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = 'Harf Ma’ani';
      reason = 'Partikel mabni tanpa mahall I’rab.';
    } else if (expectMudhariNashabIdx !== null) {
      wordType = 'fiil';
      irabCase = 'nashab';
      roleGuess = 'Fi’il Mudhari’ Manshub';
      reason = 'Dinashabkan langsung oleh perangkat nashab sebelumnya.';
      amilOffset = expectMudhariNashabIdx;
      seenVerbIdx = idx;
      seenFail = false;
      expectMudhariNashabIdx = null;
    } else if (expectMudhariJazmIdx !== null) {
      wordType = 'fiil';
      irabCase = 'jazm';
      roleGuess = 'Fi’il Mudhari’ Majzum';
      reason = 'Dijazmkan langsung oleh perangkat jazm sebelumnya.';
      amilOffset = expectMudhariJazmIdx;
      seenVerbIdx = idx;
      seenFail = false;
      expectMudhariJazmIdx = null;
    } else if (hasJar || expectJarIdx !== null) {
      wordType = 'isim';
      irabCase = 'jar';
      const isMudhaf = !hasAl && nextHasAl && !hasTanwinKasr && !hasTanwinDhamm && !hasTanwinFath;
      roleGuess = hasJar
        ? isMudhaf ? 'Jar + Isim Majrur & Mudhaf' : 'Jar + Isim Majrur'
        : isMudhaf ? 'Isim Majrur & Mudhaf' : 'Isim Majrur';
      reason = hasJar
        ? 'Majrur karena awalan huruf jar (بـ / لـ / كـ).'
        : 'Majrur karena didahului huruf jar sebelumnya.';
      amilOffset = expectJarIdx;
      expectJarIdx = null;
    } else if (
      (pendingStandaloneWawIdx !== null || hasWaw) &&
      seenVerbIdx !== null &&
      isMaiyyahNoun(restNorm, clean)
    ) {
      // Maf'ul Ma'ahu (both "و طلوع الشمس" and "وطلوع الشمس")
      wordType = 'isim';
      irabCase = 'nashab';
      const isMudhaf = !hasAl && nextHasAl && !hasTanwinFath;
      if (hasWaw) {
        prefixes.splice(0, 1, 'و (Waw al-Ma’iyyah)');
        roleGuess = isMudhaf ? 'Maf’ul Ma’ahu & Mudhaf' : 'Maf’ul Ma’ahu';
      } else {
        roleGuess = isMudhaf ? 'Maf’ul Ma’ahu & Mudhaf' : 'Maf’ul Ma’ahu';
      }
      reason = `Manshub dengan fathah karena jatuh setelah Waw al-Ma’iyyah (bermakna “bersamaan dengan”) dan di-‘amali fi’il ${tokens[seenVerbIdx]}.`;
      amilOffset = seenVerbIdx;
      pendingStandaloneWawIdx = null;
    } else if (
      (KNOWN_FIIL_MADHI.has(cleanKeepHamzah) || KNOWN_FIIL_MADHI.has(clean)) &&
      !hasAl &&
      !hasTanwinDhamm &&
      !hasTanwinFath &&
      !hasTanwinKasr
    ) {
      wordType = 'fiil';
      irabCase = 'mabni';
      roleGuess = 'Fi’il Madhi';
      reason = 'Fi’il madhi mabni di atas fathah (atau sukun jika bersambung dhamir rafa’ mutaharrik).';
      seenVerbIdx = idx;
      seenFail = false;
      pendingStandaloneWawIdx = null;
    } else if (
      hasSinPrefix ||
      (!KNOWN_ALAM.has(cleanKeepHamzah) &&
        !KNOWN_ALAM.has(rest) &&
        !MAMNU_ALAM.has(rest) &&
        !hasAl &&
        !hasTanwinDhamm &&
        !hasTanwinFath &&
        !hasTanwinKasr &&
        !ZHARF_WORDS.has(cleanKeepHamzah) &&
        /^[يتأن]/.test(rest) &&
        rest.length >= 4 &&
        !rest.endsWith('ة') &&
        !rest.endsWith('ا') &&
        seenVerbIdx === null)
    ) {
      wordType = 'fiil';
      irabCase = 'rafa';
      roleGuess = 'Fi’il Mudhari’ (Marfu’)';
      reason = hasSinPrefix
        ? 'Diawali سَـ (tanda khusus Fi’il Mudhari’), rafa’ dengan dhammah.'
        : 'Diawali huruf Mudhara’ah (ي/ت/أ/ن) di awal struktur verbal tanpa amil nashab/jazm.';
      seenVerbIdx = idx;
      seenFail = false;
      pendingStandaloneWawIdx = null;
    } else if (
      prev &&
      prev.wordType === 'isim' &&
      prev.roleGuess.includes('Mudhaf') &&
      (hasAl || cleanKeepHamzah === 'الله' || KNOWN_ALAM.has(cleanKeepHamzah))
    ) {
      wordType = 'isim';
      irabCase = 'jar';
      roleGuess = 'Mudhaf Ilaih';
      reason = `Dijarkan oleh mudhaf sebelumnya (${prev.raw}) dengan tanda kasrah.`;
      amilOffset = idx - 1;
      pendingStandaloneWawIdx = null;
    } else if (ZHARF_WORDS.has(cleanKeepHamzah) || ZHARF_WORDS.has(clean)) {
      wordType = 'isim';
      irabCase = 'nashab';
      const isMudhaf = !hasAl && nextHasAl;
      roleGuess = isMudhaf ? 'Zharf & Mudhaf' : 'Zharf (Maf’ul Fih)';
      reason = 'Manshub sebagai penjelas waktu/tempat dengan tanda fathah.';
      amilOffset = seenVerbIdx ?? seenMubtadaIdx;
    } else if (seenNasikhIdx !== null && !seenNasikhIsim) {
      wordType = 'isim';
      const isMudhaf = !hasAl && nextHasAl && !hasTanwinDhamm && !hasTanwinFath;
      if (nasikhKind === 'inna') {
        irabCase = 'nashab';
        roleGuess = isMudhaf ? 'Isim Inna & Mudhaf' : 'Isim Inna';
        reason = `Dinashabkan oleh ${tokens[seenNasikhIdx]}.`;
      } else {
        irabCase = 'rafa';
        roleGuess = isMudhaf ? 'Isim Kana & Mudhaf' : 'Isim Kana';
        reason = `Dirafa’kan oleh ${tokens[seenNasikhIdx]}.`;
      }
      amilOffset = seenNasikhIdx;
      seenNasikhIsim = true;
    } else if (seenNasikhIdx !== null && seenNasikhIsim) {
      wordType = 'isim';
      if (nasikhKind === 'inna') {
        irabCase = 'rafa';
        roleGuess = 'Khabar Inna';
        reason = `Dirafa’kan oleh ${tokens[seenNasikhIdx]}.`;
      } else {
        irabCase = 'nashab';
        roleGuess = 'Khabar Kana';
        reason = `Dinashabkan oleh ${tokens[seenNasikhIdx]}.`;
      }
      amilOffset = seenNasikhIdx;
      seenNasikhIdx = null;
      nasikhKind = null;
    } else if (pendingStandaloneWawIdx !== null && prev?.roleGuess.includes('Waw ‘Athaf')) {
      wordType = 'isim';
      irabCase = idx >= 2 ? results[idx - 2].irabCase : 'rafa';
      roleGuess = 'Ma’thuf';
      reason = `Mengikuti i’rab ma’thuf ‘alaih (${idx >= 2 ? results[idx - 2].raw : ''}) melalui Waw ‘Athaf.`;
      amilOffset = pendingStandaloneWawIdx;
      pendingStandaloneWawIdx = null;
    } else if (seenVerbIdx !== null && !seenFail) {
      wordType = 'isim';
      irabCase = 'rafa';
      const isMamnu = MAMNU_ALAM.has(cleanKeepHamzah) || MAMNU_ALAM.has(rest);
      const isMudhaf = !hasAl && nextHasAl && !KNOWN_ALAM.has(cleanKeepHamzah) && !hasTanwinDhamm;
      roleGuess = isMudhaf ? 'Fa’il & Mudhaf' : 'Fa’il';
      reason = isMamnu
        ? `Pelaku fi’il ${tokens[seenVerbIdx]}; marfu’ dengan dhammah tanpa tanwin (Mamnu’ min ash-Sharf).`
        : `Pelaku perbuatan fi’il ${tokens[seenVerbIdx]}; marfu’ dengan dhammah.`;
      amilOffset = seenVerbIdx;
      seenFail = true;
    } else if (seenVerbIdx !== null && seenFail) {
      wordType = 'isim';
      if (
        prev &&
        prev.wordType === 'isim' &&
        hasAl &&
        prev.prefixes.some((p) => p.includes('Ta’rif'))
      ) {
        irabCase = prev.irabCase;
        roleGuess = 'Na’at (Sifat)';
        reason = `Mengikuti kedudukan & tanda i’rab man’ut (${prev.raw}).`;
        amilOffset = idx - 1;
      } else {
        irabCase = 'nashab';
        const isMudhaf = !hasAl && nextHasAl && !hasTanwinFath;
        roleGuess = isMudhaf ? 'Maf’ul Bih & Mudhaf' : 'Maf’ul Bih';
        reason = `Objek dari fi’il ${tokens[seenVerbIdx]}; manshub dengan fathah.`;
        amilOffset = seenVerbIdx;
      }
    } else if (seenMubtadaIdx === null) {
      wordType = 'isim';
      irabCase = 'rafa';
      const isMudhaf = !hasAl && nextHasAl && !KNOWN_ALAM.has(cleanKeepHamzah) && !hasTanwinDhamm;
      roleGuess = isMudhaf ? 'Mubtada’ & Mudhaf' : 'Mubtada’';
      reason = 'Subjek di awal jumlah ismiyyah; marfu’ oleh ‘amil ma’nawi ibtida’.';
      seenMubtadaIdx = idx;
    } else {
      wordType = 'isim';
      if (
        prev &&
        prev.wordType === 'isim' &&
        ((hasAl && prev.prefixes.some((p) => p.includes('Ta’rif'))) ||
          (prev.roleGuess === 'Khabar' && !hasAl && !hasTanwinFath))
      ) {
        irabCase = prev.irabCase;
        roleGuess = 'Na’at (Sifat)';
        reason = `Menyifati dan mengikuti i’rab man’ut (${prev.raw}).`;
        amilOffset = idx - 1;
      } else if (hasTanwinFath) {
        irabCase = 'nashab';
        roleGuess = 'Hal / Maf’ul';
        reason = 'Isim nakirah manshub bertanwin fathah.';
        amilOffset = seenMubtadaIdx;
      } else if (hasTanwinKasr) {
        irabCase = 'jar';
        roleGuess = 'Mudhaf Ilaih';
        reason = 'Berharakat tanwin kasrah (majrur).';
        amilOffset = idx - 1;
      } else {
        irabCase = 'rafa';
        const isMudhaf = !hasAl && nextHasAl && !hasTanwinDhamm;
        roleGuess = isMudhaf ? 'Khabar & Mudhaf' : 'Khabar';
        reason = `Predikat yang menyempurnakan makna mubtada’ (${tokens[seenMubtadaIdx]}); marfu’ dengan dhammah.`;
        amilOffset = seenMubtadaIdx;
      }
    }

    // Refine stem label for clean metadata
    if (stemNorm && !restNorm) {
      /* noop */
    }

    results.push({
      raw,
      clean: cleanKeepHamzah,
      prefixes,
      suffixes,
      stem,
      wordType,
      irabCase,
      roleGuess,
      reason,
      amilOffset,
    });
  }

  return results;
}
