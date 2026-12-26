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
}

const HURUF_JAR = new Set(['من', 'إلى', 'الى', 'عن', 'على', 'في', 'رب', 'حتى', 'منذ', 'مذ']);
const NAWASIKH_INNA = new Set(['إن', 'ان', 'أن', 'كأن', 'لكن', 'ليت', 'لعل', 'إنما', 'أنما', 'كأنما']);
const NAWASIKH_KANA = new Set(['كان', 'كانت', 'كانوا', 'أصبح', 'أمسى', 'أضحى', 'ظل', 'بات', 'صار', 'ليس', 'ليست', 'مازال', 'يكن', 'يكون', 'تكن', 'تكون']);
const NAWASHIB = new Set(['أن', 'لن', 'كي', 'إذن', 'اذن']);
const JAWAZIM = new Set(['لم', 'لما', 'إن', 'من', 'ما', 'مهما', 'متى', 'أين', 'حيثما']);
const DHAMIR = new Set(['هو', 'هي', 'هما', 'هم', 'هن', 'أنت', 'انت', 'أنتما', 'أنتم', 'أنتن', 'أنا', 'انا', 'نحن', 'إياك', 'إياه']);
const ISYARAH = new Set(['هذا', 'هذه', 'هذان', 'هاتان', 'هؤلاء', 'ذلك', 'تلك', 'أولئك', 'هنا', 'هناك']);
const MAUSHUL = new Set(['الذي', 'التي', 'اللذان', 'اللتان', 'الذين', 'اللائي', 'اللاتي']);
const COMMON_PARTICLES = new Set(['قد', 'لقد', 'لا', 'ما', 'هل', 'بل', 'ثم', 'أو', 'أم', 'و', 'ف', 'يا', 'أيها', 'أيتها', 'إلا', 'غير', 'سوى', 'نعم', 'بئس', 'سوف', 'كل', 'بعض']);

const ATTACHED_SUFFIXES = ['كما', 'هما', 'كم', 'كن', 'هم', 'هن', 'نا', 'ها'];

function peelPrefixes(w: string): { prefixes: string[]; rest: string } {
  const prefixes: string[] = [];
  let rest = w;
  const checks: [string, string][] = [
    ['و', 'و (Athaf/Isti’naf)'],
    ['ف', 'ف (Athaf/Ta’qib)'],
    ['ب', 'ب (Huruf Jar)'],
    ['ل', 'ل (Jar/Ta’lil/Taukid)'],
    ['ك', 'ك (Jar Tasybih)'],
    ['س', 'س (Istiqbal)'],
  ];
  for (let i = 0; i < 2; i++) {
    if (rest.length <= 3) break;
    let matched = false;
    for (const [ch, label] of checks) {
      if (rest.startsWith(ch) && !COMMON_PARTICLES.has(rest) && !HURUF_JAR.has(rest) && !ISYARAH.has(rest) && !MAUSHUL.has(rest)) {
        // Avoid peeling root letters of common words
        const cand = rest.slice(1);
        if ((ch === 'ب' || ch === 'ك' || ch === 'ل') && (cand.startsWith('ال') || DHAMIR.has(cand))) {
          prefixes.push(label);
          rest = cand;
          matched = true;
          break;
        }
        if ((ch === 'و' || ch === 'ف') && cand.length >= 2) {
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
  if (rest.startsWith('ال') && rest.length >= 4 && !MAUSHUL.has(rest)) {
    prefixes.push('ال (Ta’rif)');
    rest = rest.slice(2);
  }
  return { prefixes, rest };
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

export function analyzeArabicSentence(input: string): ParsedFreeWord[] {
  const tokens = input
    .trim()
    .replace(/[.,،؛؟!:"«»()[\]{}]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let expectJar = false;
  let expectNashabNoun = false;
  let expectKanaKhabar = false;
  let expectMudhariNashab = false;
  let expectMudhariJazm = false;

  return tokens.map((raw, idx) => {
    const clean = stripTashkeel(raw).replace(/[أإآ]/g, 'ا').replace(/ـ/g, '');
    const cleanKeepHamzah = stripTashkeel(raw).replace(/ـ/g, '');
    const { prefixes, rest } = peelPrefixes(cleanKeepHamzah);
    const { suffixes, stem } = peelSuffixes(rest);
    const normStem = stripTashkeel(stem).replace(/[أإآ]/g, 'ا');

    const hasJarPrefix = prefixes.some((p) => p.includes('Huruf Jar'));
    const hasAlPrefix = prefixes.some((p) => p.includes('Ta’rif'));
    const hasSinPrefix = prefixes.some((p) => p.includes('Istiqbal'));
    const hasTanwinFath = raw.includes('\u064B');
    const hasTanwinDhamm = raw.includes('\u064C');
    const hasTanwinKasr = raw.includes('\u064D');

    let wordType: WordCategory = 'isim';
    let irabCase: IrabCase = 'rafa';
    let roleGuess = 'Isim (Mubtada’ / Fa’il / Khabar)';
    let reason = 'Diinferensi secara morfologis dari konteks kata sebelumnya.';

    if (HURUF_JAR.has(cleanKeepHamzah) || HURUF_JAR.has(clean)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = 'Huruf Jar';
      reason = 'Mabni dan menjarkan Isim sesudahnya.';
      expectJar = true;
      expectNashabNoun = false;
    } else if (NAWASIKH_INNA.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = cleanKeepHamzah.endsWith('ما') ? 'Inna + Ma Kaffah (Batal Amal)' : 'Huruf Nasikh (Saudara Inna)';
      reason = cleanKeepHamzah.endsWith('ما')
        ? 'Ma Kaffah membatalkan amal nashab Inna sehingga kata sesudahnya kembali Marfu’.'
        : 'Menashabkan Isim dan merafa’kan Khabar.';
      expectNashabNoun = !cleanKeepHamzah.endsWith('ما');
      expectJar = false;
    } else if (NAWASIKH_KANA.has(cleanKeepHamzah) || NAWASIKH_KANA.has(normStem)) {
      wordType = 'fiil';
      irabCase = cleanKeepHamzah.startsWith('ي') || cleanKeepHamzah.startsWith('ت') ? 'rafa' : 'mabni';
      roleGuess = 'Fi’il Nasikh (Saudara Kana)';
      reason = 'Merafa’kan Isim dan menashabkan Khabarnya.';
      expectKanaKhabar = true;
      expectJar = false;
    } else if (NAWASHIB.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = 'Huruf Nashab Mudhari’';
      reason = 'Menashabkan Fi’il Mudhari’ sesudahnya.';
      expectMudhariNashab = true;
    } else if (JAWAZIM.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'jazm';
      roleGuess = 'Huruf/Adat Jazm';
      reason = 'Menjazmkan Fi’il Mudhari’ sesudahnya.';
      expectMudhariJazm = true;
    } else if (DHAMIR.has(cleanKeepHamzah) || DHAMIR.has(clean)) {
      wordType = 'isim';
      irabCase = idx === 0 ? 'rafa' : 'mabni';
      roleGuess = idx === 0 ? 'Dhamir Munfashil (Mubtada’)' : 'Dhamir Munfashil';
      reason = 'Seluruh Dhamir berstatus Mabni (mahall mengikuti posisinya).';
    } else if (ISYARAH.has(cleanKeepHamzah)) {
      wordType = 'isim';
      irabCase = expectJar ? 'jar' : 'mabni';
      roleGuess = 'Isim Isyarah';
      reason = 'Isim Isyarah Mabni (kecuali bentuk Mutsanna هذان/هاتان).';
      expectJar = false;
    } else if (MAUSHUL.has(cleanKeepHamzah)) {
      wordType = 'isim';
      irabCase = expectJar ? 'jar' : 'mabni';
      roleGuess = 'Isim Maushul';
      reason = 'Mabni dan diikuti Shilah Maushul tanpa mahall I’rab.';
      expectJar = false;
    } else if (COMMON_PARTICLES.has(cleanKeepHamzah)) {
      wordType = 'harf';
      irabCase = 'mabni';
      roleGuess = 'Harf Ma’ani / Partikel';
      reason = 'Tidak memiliki mahall I’rab.';
    } else if (hasJarPrefix || expectJar) {
      wordType = 'isim';
      irabCase = 'jar';
      roleGuess = hasJarPrefix ? 'Jar + Isim Majrur' : 'Isim Majrur';
      reason = hasJarPrefix
        ? 'Mengandung awalan Huruf Jar (بـ / لـ / كـ).'
        : 'Didahului langsung oleh Huruf Jar.';
      expectJar = false;
    } else if (expectMudhariNashab) {
      wordType = 'fiil';
      irabCase = 'nashab';
      roleGuess = 'Fi’il Mudhari’ Manshub';
      reason = 'Didahului perangkat Nashab Mudhari’.';
      expectMudhariNashab = false;
    } else if (expectMudhariJazm) {
      wordType = 'fiil';
      irabCase = 'jazm';
      roleGuess = 'Fi’il Mudhari’ Majzum';
      reason = 'Didahului perangkat Jazm (لم / لما / إن / إلخ).';
      expectMudhariJazm = false;
    } else if (expectNashabNoun) {
      wordType = 'isim';
      irabCase = 'nashab';
      roleGuess = 'Isim Inna (Manshub)';
      reason = 'Didahului oleh saudara إِنَّ.';
      expectNashabNoun = false;
    } else if (hasSinPrefix || (!hasAlPrefix && !hasTanwinDhamm && !hasTanwinFath && !hasTanwinKasr && /^[يتأن]/.test(rest) && rest.length >= 4 && !rest.endsWith('ة'))) {
      wordType = 'fiil';
      irabCase = 'rafa';
      roleGuess = 'Kemungkinan Fi’il Mudhari’ (Marfu’)';
      reason = hasSinPrefix ? 'Diawali سَـ (khusus Fi’il Mudhari’).' : 'Diawali huruf Mudhara’ah (ي/ت/أ/ن) tanpa الـ atau tanwin.';
    } else if (expectKanaKhabar && (hasTanwinFath || raw.endsWith('ا') || rest.endsWith('ين'))) {
      wordType = 'isim';
      irabCase = 'nashab';
      roleGuess = 'Kemungkinan Khabar Kana (Manshub)';
      reason = 'Berada sesudah saudara Kana dengan tanda Nashab (Fathatain/Alif/Ya’).';
      expectKanaKhabar = false;
    } else if (hasTanwinFath) {
      wordType = 'isim';
      irabCase = 'nashab';
      roleGuess = 'Isim Manshub (Maf’ul / Hal / Tamyiz)';
      reason = 'Terbaca langsung memiliki Tanwin Fathah (ـًا).';
    } else if (hasTanwinKasr) {
      wordType = 'isim';
      irabCase = 'jar';
      roleGuess = 'Isim Majrur (Mudhaf Ilaih / Na’at)';
      reason = 'Terbaca langsung memiliki Tanwin Kasrah (ـٍ).';
    } else if (hasTanwinDhamm) {
      wordType = 'isim';
      irabCase = 'rafa';
      roleGuess = 'Isim Marfu’ (Mubtada’ / Khabar / Fa’il)';
      reason = 'Terbaca langsung memiliki Tanwin Dhammah (ـٌ).';
    } else if (idx === 0 && !hasAlPrefix && stem.length === 3) {
      wordType = 'fiil';
      irabCase = 'mabni';
      roleGuess = 'Kemungkinan Fi’il Madhi (Mabni Fathah)';
      reason = 'Kata 3 huruf di awal kalimat tanpa الـ atau tanwin lazimnya Fi’il Madhi.';
    } else if (idx === 0 && hasAlPrefix) {
      wordType = 'isim';
      irabCase = 'rafa';
      roleGuess = 'Mubtada’ (Marfu’)';
      reason = 'Isim ber-Alif-Lam di awal kalimat lazimnya Mubtada’.';
    } else if (raw.endsWith('ِ')) {
      wordType = 'isim';
      irabCase = 'jar';
      roleGuess = 'Isim Majrur (Mudhaf Ilaih / Na’at)';
      reason = 'Berharakat akhir Kasrah.';
    } else if (raw.endsWith('َ')) {
      wordType = 'isim';
      irabCase = 'nashab';
      roleGuess = 'Isim Manshub / Fi’il Madhi';
      reason = 'Berharakat akhir Fathah.';
    }

    return {
      raw,
      clean: cleanKeepHamzah,
      prefixes,
      suffixes,
      stem,
      wordType,
      irabCase,
      roleGuess,
      reason,
    };
  });
}
