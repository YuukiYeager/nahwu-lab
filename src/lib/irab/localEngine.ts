import type { IrabCase, IrabResult, PosTag, SentenceType, TokenAnalysis } from "./types";

export const IRAB_CACHE_KEY = "nahwulab_irab_cache_v1";
export const IRAB_CACHE_MAX = 50;

const HARAKAT_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const PUNCT_REGEX = /[،؛؟.,!:;"'«»()\[\]{}۞]/g;

export function stripHarakat(text: string): string {
  return text.replace(HARAKAT_REGEX, "");
}

export function normalizeArabicSentence(text: string): string {
  return stripHarakat(text).replace(PUNCT_REGEX, " ").replace(/\s+/g, " ").trim();
}

export function toLookupKey(text: string): string {
  return normalizeArabicSentence(text)
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

function token(
  id: number,
  word: string,
  pos: PosTag,
  role: string,
  irabCase: IrabCase,
  irabSign: string,
  amilId: number | null,
  explanation: string,
  root?: string,
  wazan?: string
): TokenAnalysis {
  return {
    id,
    word,
    wordNoHarakat: stripHarakat(word),
    pos,
    ...(root ? { root } : {}),
    ...(wazan ? { wazan } : {}),
    role,
    irabCase,
    irabSign,
    amilId,
    explanation,
  };
}

export const LOCAL_IRAB_DATASET: IrabResult[] = [
  {
    sentence: "كَتَبَ الطَّالِبُ دَرْسَ النَّحْوِ فِي الْفَصْلِ",
    sentenceType: "jumlah_filiyyah",
    source: "local",
    tokens: [
      token(1, "كَتَبَ", "fiil", "Fi'il Madhi", "mabni", "Fathah", null, "Fi'il madhi mabni di atas fathah, tidak didahului 'amil.", "ك ت ب", "فَعَلَ"),
      token(2, "الطَّالِبُ", "isim", "Fa'il", "marfu", "Dhammah zhahirah", 1, "Pelaku perbuatan كَتَبَ; isim mufrad sehingga rafa' dengan dhammah.", "ط ل ب", "فَاعِلٌ"),
      token(3, "دَرْسَ", "isim", "Maf'ul Bih (Mudhaf)", "manshub", "Fathah zhahirah", 1, "Objek yang ditulis oleh siswa sekaligus mudhaf bagi النَّحْوِ.", "د ر س", "فَعْلٌ"),
      token(4, "النَّحْوِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 3, "Dijarkan oleh mudhaf دَرْسَ dengan tanda kasrah.", "ن ح و", "فَعْلٌ"),
      token(5, "فِي", "harf", "Huruf Jar", "mabni", "Sukun", null, "Huruf jar mabni di atas sukun yang menjarkan isim setelahnya."),
      token(6, "الْفَصْلِ", "isim", "Isim Majrur", "majrur", "Kasrah zhahirah", 5, "Dijarkan oleh فِي dengan tanda kasrah karena isim mufrad.", "ف ص ل", "فَعْلٌ"),
    ],
  },
  {
    sentence: "الْعِلْمُ نُورٌ فِي صَدْرِ الْمُؤْمِنِ",
    sentenceType: "jumlah_ismiyyah",
    source: "local",
    tokens: [
      token(1, "الْعِلْمُ", "isim", "Mubtada'", "marfu", "Dhammah zhahirah", null, "Mubtada' marfu' oleh 'amil ma'nawi ibtida' (permulaan kalimat).", "ع ل م", "فِعْلٌ"),
      token(2, "نُورٌ", "isim", "Khabar", "marfu", "Dhammah zhahirah", 1, "Khabar mufrad yang menyempurnakan makna mubtada' الْعِلْمُ.", "ن و ر", "فُعْلٌ"),
      token(3, "فِي", "harf", "Huruf Jar", "mabni", "Sukun", null, "Huruf jar mabni di atas sukun."),
      token(4, "صَدْرِ", "isim", "Isim Majrur (Mudhaf)", "majrur", "Kasrah zhahirah", 3, "Dijarkan oleh فِي sekaligus menjadi mudhaf bagi الْمُؤْمِنِ.", "ص د ر", "فَعْلٌ"),
      token(5, "الْمُؤْمِنِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 4, "Dijarkan oleh mudhaf صَدْرِ dengan tanda kasrah.", "أ م ن", "مُفْعِلٌ"),
    ],
  },
  {
    sentence: "إِنَّ طَالِبَ الْعِلْمِ مَحْبُوبٌ عِنْدَ النَّاسِ",
    sentenceType: "jumlah_ismiyyah",
    source: "local",
    tokens: [
      token(1, "إِنَّ", "harf", "Harf Taukid wa Nashb (Nasikh)", "mabni", "Fathah", null, "Huruf nasikh yang menashabkan isimnya dan merafa'kan khabarnya."),
      token(2, "طَالِبَ", "isim", "Isim Inna (Mudhaf)", "manshub", "Fathah zhahirah", 1, "Isim إِنَّ manshub dengan fathah dan menjadi mudhaf bagi الْعِلْمِ.", "ط ل ب", "فَاعِلٌ"),
      token(3, "الْعِلْمِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 2, "Dijarkan oleh mudhaf طَالِبَ dengan tanda kasrah.", "ع ل م", "فِعْلٌ"),
      token(4, "مَحْبُوبٌ", "isim", "Khabar Inna", "marfu", "Dhammah zhahirah", 1, "Khabar إِنَّ dirafa'kan oleh إِنَّ dengan tanda dhammah.", "ح ب ب", "مَفْعُولٌ"),
      token(5, "عِنْدَ", "isim", "Zharf Makan (Mudhaf)", "manshub", "Fathah zhahirah", 4, "Zharf makan manshub yang berkaitan (muta'alliq) dengan مَحْبُوبٌ.", "ع ن د", "فِعْلٌ"),
      token(6, "النَّاسِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 5, "Dijarkan oleh zharf mudhaf عِنْدَ dengan tanda kasrah.", "أ ن س", "فَعْلٌ"),
    ],
  },
  {
    sentence: "كَانَ الْمُعَلِّمُونَ مُخْلِصِينَ فِي عَمَلِ الْخَيْرِ",
    sentenceType: "jumlah_ismiyyah",
    source: "local",
    tokens: [
      token(1, "كَانَ", "fiil", "Fi'il Madhi Naqish (Nasikh)", "mabni", "Fathah", null, "Fi'il nasikh yang merafa'kan isimnya dan menashabkan khabarnya.", "ك و ن", "فَعَلَ"),
      token(2, "الْمُعَلِّمُونَ", "isim", "Isim Kana", "marfu", "Waw", 1, "Jamak mudzakkar salim marfu' dengan huruf waw sebagai ganti dhammah.", "ع ل م", "مُفَعِّلُونَ"),
      token(3, "مُخْلِصِينَ", "isim", "Khabar Kana", "manshub", "Ya'", 1, "Jamak mudzakkar salim manshub dengan huruf ya' sebagai ganti fathah.", "خ ل ص", "مُفْعِلِينَ"),
      token(4, "فِي", "harf", "Huruf Jar", "mabni", "Sukun", null, "Huruf jar mabni di atas sukun."),
      token(5, "عَمَلِ", "isim", "Isim Majrur (Mudhaf)", "majrur", "Kasrah zhahirah", 4, "Dijarkan oleh فِي sekaligus menjadi mudhaf.", "ع م ل", "فَعَلٌ"),
      token(6, "الْخَيْرِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 5, "Dijarkan oleh mudhaf عَمَلِ dengan tanda kasrah.", "خ ي ر", "فَعْلٌ"),
    ],
  },
  {
    sentence: "لَمْ يَذْهَبِ الطُّلَّابُ إِلَى مَكْتَبَةِ الْجَامِعَةِ",
    sentenceType: "jumlah_filiyyah",
    source: "local",
    tokens: [
      token(1, "لَمْ", "harf", "Harf Nafi wa Jazm", "mabni", "Sukun", null, "Huruf jazm yang menjazmkan fi'il mudhari' dan membalik makna ke lampau."),
      token(2, "يَذْهَبِ", "fiil", "Fi'il Mudhari' Majzum", "majzum", "Sukun (dikasrah karena iltiqa' as-sakinayn)", 1, "Dijazmkan oleh لَمْ; sukun diberi kasrah agar dapat tersambung ke الطُّلَّابُ.", "ذ ه ب", "يَفْعَلُ"),
      token(3, "الطُّلَّابُ", "isim", "Fa'il", "marfu", "Dhammah zhahirah", 2, "Jamak taksir yang menjadi pelaku يَذْهَبِ, marfu' dengan dhammah.", "ط ل ب", "فُعَّالٌ"),
      token(4, "إِلَى", "harf", "Huruf Jar", "mabni", "Sukun", null, "Huruf jar bermakna tujuan, mabni di atas sukun."),
      token(5, "مَكْتَبَةِ", "isim", "Isim Majrur (Mudhaf)", "majrur", "Kasrah zhahirah", 4, "Dijarkan oleh إِلَى sekaligus menjadi mudhaf bagi الْجَامِعَةِ.", "ك ت ب", "مَفْعَلَةٌ"),
      token(6, "الْجَامِعَةِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 5, "Dijarkan oleh mudhaf مَكْتَبَةِ dengan tanda kasrah.", "ج م ع", "فَاعِلَةٌ"),
    ],
  },
  {
    sentence: "لَنْ يَنَالَ الْكَسُولُ ثَمَرَةَ النَّجَاحِ",
    sentenceType: "jumlah_filiyyah",
    source: "local",
    tokens: [
      token(1, "لَنْ", "harf", "Harf Nafi wa Nashb", "mabni", "Sukun", null, "Huruf nashab yang menashabkan fi'il mudhari' untuk waktu mendatang."),
      token(2, "يَنَالَ", "fiil", "Fi'il Mudhari' Manshub", "manshub", "Fathah zhahirah", 1, "Fi'il mudhari' shahih akhir dinashabkan oleh لَنْ dengan fathah.", "ن ي ل", "يَفْعَلُ"),
      token(3, "الْكَسُولُ", "isim", "Fa'il", "marfu", "Dhammah zhahirah", 2, "Pelaku fi'il يَنَالَ, dirafa'kan dengan dhammah.", "ك س ل", "فَعُولٌ"),
      token(4, "ثَمَرَةَ", "isim", "Maf'ul Bih (Mudhaf)", "manshub", "Fathah zhahirah", 2, "Objek fi'il يَنَالَ sekaligus menjadi mudhaf.", "ث م ر", "فَعَلَةٌ"),
      token(5, "النَّجَاحِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 4, "Dijarkan oleh mudhaf ثَمَرَةَ dengan tanda kasrah.", "ن ج ح", "فَعَالٌ"),
    ],
  },
  {
    sentence: "صَلَّى أَبُو بَكْرٍ فِي مَسَاجِدَ كَثِيرَةٍ",
    sentenceType: "jumlah_filiyyah",
    source: "local",
    tokens: [
      token(1, "صَلَّى", "fiil", "Fi'il Madhi", "mabni", "Fathah muqaddarah", null, "Fi'il madhi mu'tal akhir alif; fathahnya diperkirakan (ta'adzdzur).", "ص ل و", "فَعَّلَ"),
      token(2, "أَبُو", "isim", "Fa'il (Mudhaf)", "marfu", "Waw", 1, "Asma'ul khamsah yang mudhaf kepada selain ya' mutakallim sehingga rafa' dengan waw.", "أ ب و", "فَعَلٌ"),
      token(3, "بَكْرٍ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 2, "Dijarkan oleh mudhaf أَبُو dengan tanda kasrah.", "ب ك ر", "فَعْلٌ"),
      token(4, "فِي", "harf", "Huruf Jar", "mabni", "Sukun", null, "Huruf jar mabni di atas sukun."),
      token(5, "مَسَاجِدَ", "isim", "Isim Majrur", "majrur", "Fathah tanpa tanwin (niyabah)", 4, "Shighat muntahal jumu' (mamnu' min ash-sharf), majrur dengan fathah karena tanpa ال dan idhafah.", "س ج د", "مَفَاعِلُ"),
      token(6, "كَثِيرَةٍ", "isim", "Na'at (Sifat)", "majrur", "Kasrah zhahirah", 5, "Mengikuti mahall jar man'utnya (مَسَاجِدَ); karena munsharif, tandanya kasrah.", "ك ث ر", "فَعِيلَةٌ"),
    ],
  },
  {
    sentence: "كِتَابُ اللَّهِ دُسْتُورٌ فِي حَيَاةِ الْمُسْلِمِ",
    sentenceType: "jumlah_ismiyyah",
    source: "local",
    tokens: [
      token(1, "كِتَابُ", "isim", "Mubtada' (Mudhaf)", "marfu", "Dhammah zhahirah", null, "Mubtada' marfu' oleh 'amil ibtida', sekaligus mudhaf bagi lafzhul jalalah.", "ك ت ب", "فِعَالٌ"),
      token(2, "اللَّهِ", "isim", "Mudhaf Ilaih (Lafzhul Jalalah)", "majrur", "Kasrah zhahirah", 1, "Lafzhul jalalah dijarkan sebagai mudhaf ilaih dari كِتَابُ.", "أ ل ه", "فَعَالٌ"),
      token(3, "دُسْتُورٌ", "isim", "Khabar", "marfu", "Dhammah zhahirah", 1, "Khabar yang menyempurnakan makna mubtada' كِتَابُ.", "د س ت ر", "فُعْلُولٌ"),
      token(4, "فِي", "harf", "Huruf Jar", "mabni", "Sukun", null, "Huruf jar mabni di atas sukun."),
      token(5, "حَيَاةِ", "isim", "Isim Majrur (Mudhaf)", "majrur", "Kasrah zhahirah", 4, "Dijarkan oleh فِي sekaligus mudhaf bagi الْمُسْلِمِ.", "ح ي ي", "فَعَلَةٌ"),
      token(6, "الْمُسْلِمِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 5, "Dijarkan oleh mudhaf حَيَاةِ dengan tanda kasrah.", "س ل م", "مُفْعِلٌ"),
    ],
  },
  {
    sentence: "قَرَأَتْ فَاطِمَةُ آيَاتِ الْقُرْآنِ فِي الْبَيْتِ",
    sentenceType: "jumlah_filiyyah",
    source: "local",
    tokens: [
      token(1, "قَرَأَتْ", "fiil", "Fi'il Madhi + Ta' Ta'nits", "mabni", "Fathah", null, "Fi'il madhi mabni fathah dengan ta' ta'nits sakinah tanda pelaku mu'annats.", "ق ر أ", "فَعَلَتْ"),
      token(2, "فَاطِمَةُ", "isim", "Fa'il", "marfu", "Dhammah tanpa tanwin", 1, "Pelaku قَرَأَتْ; nama mu'annats (mamnu' min ash-sharf) sehingga tanpa tanwin.", "ف ط م", "فَاعِلَةٌ"),
      token(3, "آيَاتِ", "isim", "Maf'ul Bih (Mudhaf)", "manshub", "Kasrah (niyabah)", 1, "Jamak mu'annats salim manshub dengan kasrah sebagai ganti fathah, sekaligus mudhaf.", "أ ي ي", "فَعَلَاتٌ"),
      token(4, "الْقُرْآنِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 3, "Dijarkan oleh mudhaf آيَاتِ dengan tanda kasrah.", "ق ر أ", "فُعْلَانٌ"),
      token(5, "فِي", "harf", "Huruf Jar", "mabni", "Sukun", null, "Huruf jar mabni di atas sukun."),
      token(6, "الْبَيْتِ", "isim", "Isim Majrur", "majrur", "Kasrah zhahirah", 5, "Dijarkan oleh فِي dengan tanda kasrah.", "ب ي ت", "فَعْلٌ"),
    ],
  },
  {
    sentence: "أَبْوَابُ الْمَسْجِدِ مَفْتُوحَةٌ أَمَامَ الْمُصَلِّينَ",
    sentenceType: "jumlah_ismiyyah",
    source: "local",
    tokens: [
      token(1, "أَبْوَابُ", "isim", "Mubtada' (Mudhaf)", "marfu", "Dhammah zhahirah", null, "Jamak taksir sebagai mubtada' marfu' oleh ibtida', sekaligus mudhaf.", "ب و ب", "أَفْعَالٌ"),
      token(2, "الْمَسْجِدِ", "isim", "Mudhaf Ilaih", "majrur", "Kasrah zhahirah", 1, "Dijarkan oleh mudhaf أَبْوَابُ dengan tanda kasrah.", "س ج د", "مَفْعِلٌ"),
      token(3, "مَفْتُوحَةٌ", "isim", "Khabar", "marfu", "Dhammah zhahirah", 1, "Isim maf'ul sebagai khabar mufrad mu'annats (karena mubtada' jamak taksir ghair 'aqil).", "ف ت ح", "مَفْعُولَةٌ"),
      token(4, "أَمَامَ", "isim", "Zharf Makan (Mudhaf)", "manshub", "Fathah zhahirah", 3, "Zharf makan manshub yang muta'alliq pada مَفْتُوحَةٌ sekaligus mudhaf.", "أ م م", "فَعَالٌ"),
      token(5, "الْمُصَلِّينَ", "isim", "Mudhaf Ilaih", "majrur", "Ya'", 4, "Jamak mudzakkar salim dijarkan oleh أَمَامَ dengan tanda huruf ya'.", "ص ل و", "مُفَعِّلِينَ"),
    ],
  },
];

const LOCAL_LOOKUP_MAP = new Map<string, IrabResult>(
  LOCAL_IRAB_DATASET.map((item) => [toLookupKey(item.sentence), item])
);

export function findLocalIrab(sentence: string): IrabResult | null {
  const key = toLookupKey(sentence);
  if (!key) return null;
  return LOCAL_LOOKUP_MAP.get(key) ?? null;
}

export function hashSentence(text: string): string {
  const key = toLookupKey(text);
  let hash = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

const VALID_POS = new Set<PosTag>(["fiil", "isim", "harf"]);
const VALID_CASES = new Set<IrabCase>(["marfu", "manshub", "majrur", "majzum", "mabni"]);
const VALID_TYPES = new Set<SentenceType>(["jumlah_filiyyah", "jumlah_ismiyyah"]);

export function sanitizeIrabResult(
  raw: unknown,
  fallbackSentence: string,
  source: "local" | "ai"
): IrabResult | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.tokens) || obj.tokens.length === 0) return null;

  const cleanedTokens: TokenAnalysis[] = [];
  const usedIds = new Set<number>();

  for (let i = 0; i < obj.tokens.length; i++) {
    const item = obj.tokens[i];
    if (!item || typeof item !== "object") continue;
    const t = item as Record<string, unknown>;
    const word = typeof t.word === "string" ? t.word.trim() : "";
    if (!word) continue;

    const rawId = typeof t.id === "number" && Number.isInteger(t.id) && t.id > 0 ? t.id : i + 1;
    const id = usedIds.has(rawId) ? i + 1 : rawId;
    usedIds.add(id);

    const pos: PosTag = typeof t.pos === "string" && VALID_POS.has(t.pos as PosTag) ? (t.pos as PosTag) : "isim";
    const irabCase: IrabCase =
      typeof t.irabCase === "string" && VALID_CASES.has(t.irabCase as IrabCase)
        ? (t.irabCase as IrabCase)
        : "mabni";

    const role = typeof t.role === "string" && t.role.trim() ? t.role.trim() : "-";
    const irabSign = typeof t.irabSign === "string" && t.irabSign.trim() ? t.irabSign.trim() : "-";
    const explanation = typeof t.explanation === "string" ? t.explanation.trim() : "";
    const root = typeof t.root === "string" && t.root.trim() ? t.root.trim() : undefined;
    const wazan = typeof t.wazan === "string" && t.wazan.trim() ? t.wazan.trim() : undefined;
    const amilId = typeof t.amilId === "number" && Number.isInteger(t.amilId) ? t.amilId : null;

    cleanedTokens.push({
      id,
      word,
      wordNoHarakat: stripHarakat(word),
      pos,
      ...(root ? { root } : {}),
      ...(wazan ? { wazan } : {}),
      role,
      irabCase,
      irabSign,
      amilId,
      explanation,
    });
  }

  if (cleanedTokens.length === 0) return null;

  const validIds = new Set(cleanedTokens.map((t) => t.id));
  for (const t of cleanedTokens) {
    if (t.amilId !== null && (!validIds.has(t.amilId) || t.amilId === t.id)) {
      t.amilId = null;
    }
  }

  const sentenceType: SentenceType =
    typeof obj.sentenceType === "string" && VALID_TYPES.has(obj.sentenceType as SentenceType)
      ? (obj.sentenceType as SentenceType)
      : cleanedTokens[0].pos === "fiil"
        ? "jumlah_filiyyah"
        : "jumlah_ismiyyah";

  return {
    sentence: typeof obj.sentence === "string" && obj.sentence.trim() ? obj.sentence.trim() : fallbackSentence,
    sentenceType,
    tokens: cleanedTokens,
    source,
  };
}

interface CacheEntry {
  result: IrabResult;
  ts: number;
}

function readCacheStore(): Record<string, CacheEntry> {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(IRAB_CACHE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, CacheEntry>)
      : {};
  } catch {
    return {};
  }
}

export function getCachedIrab(sentence: string): IrabResult | null {
  const store = readCacheStore();
  const entry = store[hashSentence(sentence)];
  if (!entry || !entry.result) return null;
  return sanitizeIrabResult(entry.result, sentence, entry.result.source === "ai" ? "ai" : "local");
}

export function setCachedIrab(sentence: string, result: IrabResult): void {
  if (typeof localStorage === "undefined") return;
  try {
    const store = readCacheStore();
    store[hashSentence(sentence)] = { result, ts: Date.now() };
    const entries = Object.entries(store);
    if (entries.length > IRAB_CACHE_MAX) {
      entries.sort((a, b) => a[1].ts - b[1].ts);
      const trimmed = entries.slice(entries.length - IRAB_CACHE_MAX);
      localStorage.setItem(IRAB_CACHE_KEY, JSON.stringify(Object.fromEntries(trimmed)));
    } else {
      localStorage.setItem(IRAB_CACHE_KEY, JSON.stringify(store));
    }
  } catch {
    // Ignore storage quota / privacy errors
  }
}

export async function analyzeIrabSentence(
  sentence: string,
  endpoint = "/api/analyze"
): Promise<IrabResult> {
  const clean = sentence.trim().replace(/\s+/g, " ");
  const local = findLocalIrab(clean);
  if (local) return local;

  const cached = getCachedIrab(clean);
  if (cached) return cached;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sentence: clean }),
  });

  const payload = (await res.json().catch(() => null)) as { error?: string } | null;
  if (!res.ok) {
    throw new Error(payload?.error || "Gagal menganalisis kalimat Arab.");
  }

  const sanitized = sanitizeIrabResult(payload, clean, "ai");
  if (!sanitized) {
    throw new Error("Respons server tidak sesuai format I'rab.");
  }

  setCachedIrab(clean, sanitized);
  return sanitized;
}
