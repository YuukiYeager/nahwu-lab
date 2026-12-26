import { useEffect, useState } from 'react';
import type { IrabCase } from '../types/nahwu';

const TASHKEEL_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export type AudioRate = 0.7 | 0.85 | 1.0;
export type QariId = 'Husary_128kbps' | 'Alafasy_128kbps';

const AUDIO_RATE_KEY = 'nahwu-lab-audio-rate';
const QARI_KEY = 'nahwu-lab-qari';

export function getAudioRate(): AudioRate {
  try {
    const raw = localStorage.getItem(AUDIO_RATE_KEY);
    if (raw === '0.7') return 0.7;
    if (raw === '1' || raw === '1.0') return 1.0;
  } catch {
    // ignore storage errors
  }
  return 0.85;
}

export function setAudioRate(rate: AudioRate): void {
  try {
    localStorage.setItem(AUDIO_RATE_KEY, String(rate));
  } catch {
    // ignore storage errors
  }
}

export function getPreferredQari(): QariId {
  try {
    const raw = localStorage.getItem(QARI_KEY);
    if (raw === 'Alafasy_128kbps') return 'Alafasy_128kbps';
  } catch {
    // ignore
  }
  return 'Husary_128kbps';
}

export function setPreferredQari(qari: QariId): void {
  try {
    localStorage.setItem(QARI_KEY, qari);
  } catch {
    // ignore
  }
}

export function stripTashkeel(text: string): string {
  return text.replace(TASHKEEL_REGEX, '');
}

let activeAudio: HTMLAudioElement | null = null;

export function stopAllAudio(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function hasArabicTtsVoice(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    return window.speechSynthesis
      .getVoices()
      .some((v) => v.lang.toLowerCase().startsWith('ar'));
  } catch {
    return false;
  }
}

export function useHasArabicAudio(sourceLabel?: string): boolean {
  const isQuran = Boolean(parseQuranRef(sourceLabel));
  const [hasTts, setHasTts] = useState<boolean>(() => hasArabicTtsVoice());

  useEffect(() => {
    if (isQuran || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const sync = () => setHasTts(hasArabicTtsVoice());
    sync();
    window.speechSynthesis.addEventListener?.('voiceschanged', sync);
    const prev = window.speechSynthesis.onvoiceschanged;
    window.speechSynthesis.onvoiceschanged = sync;
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', sync);
      if (window.speechSynthesis.onvoiceschanged === sync) {
        window.speechSynthesis.onvoiceschanged = prev ?? null;
      }
    };
  }, [isQuran]);

  return isQuran || hasTts;
}

export function speakArabic(text: string, rateOverride?: number): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  stopAllAudio();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ar-SA';
  utterance.rate = rateOverride ?? getAudioRate();

  const voices = window.speechSynthesis.getVoices();
  const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
  if (arabicVoice) {
    utterance.voice = arabicVoice;
  }

  window.speechSynthesis.speak(utterance);
  return true;
}

const SURAH_MAP: Record<string, number> = {
  'al-fatihah': 1, 'fatihah': 1, 'الفاتحة': 1,
  'al-baqarah': 2, 'baqarah': 2, 'البقرة': 2,
  'ali imran': 3, "ali 'imran": 3, 'ali ‘imran': 3, 'آل عمران': 3,
  'an-nisa': 4, "an-nisa'": 4, 'an-nisa’': 4, 'النساء': 4,
  'al-maidah': 5, "al-ma'idah": 5, 'al-ma’idah': 5, 'المائدة': 5,
  'al-anam': 6, "al-an'am": 6, 'الأنعام': 6,
  'al-araf': 7, "al-a'raf": 7,
  'al-anfal': 8, 'anfal': 8, 'الأنفال': 8,
  'at-tawbah': 9, 'at-taubah': 9,
  'yunus': 10, 'hud': 11,
  'yusuf': 12, 'يوسف': 12,
  'ar-rad': 13, 'ibrahim': 14, 'al-hijr': 15, 'an-nahl': 16,
  'al-isra': 17, "al-isra'": 17, 'al-isra’': 17,
  'al-kahf': 18, 'al-kahfi': 18, 'maryam': 19, 'taha': 20,
  'al-anbiya': 21, "al-anbiya'": 21, 'al-hajj': 22, 'al-muminun': 23,
  'an-nur': 24, 'al-furqan': 25, 'asy-syuara': 26, 'an-naml': 27,
  'al-qashash': 28, 'al-ankabut': 29, 'ar-rum': 30,
  'luqman': 31, 'لقمان': 31,
  'as-sajdah': 32, 'al-ahzab': 33, 'saba': 34, 'fathir': 35,
  'yasin': 36, 'ya-sin': 36, 'يس': 36,
  'ash-shaffat': 37, 'shad': 38, 'az-zumar': 39, 'ghafir': 40,
  'fushshilat': 41, 'asy-syura': 42, 'az-zukhruf': 43,
  'al-hujurat': 49, 'al-qamar': 54, 'ar-rahman': 55, 'al-waqiah': 56,
  'al-hadid': 57, 'al-mujadilah': 58, 'al-hasyr': 59, 'al-mulk': 67,
  'al-haqqah': 69, 'al-maarij': 70, 'nuh': 71, 'al-jinn': 72,
  'al-muzzammil': 73, 'al-muddatstsir': 74, 'al-qiyamah': 75, 'al-insan': 76,
  'an-naba': 78, "an-naba'": 78, 'an-naba’': 78,
  'an-naziat': 79, 'abasa': 80, 'at-takwir': 81, 'al-infithar': 82,
  'al-muthaffifin': 83, 'al-insyiqaq': 84, 'al-buruj': 85, 'ath-thariq': 86,
  'al-ala': 87, "al-a'la": 87, 'al-a‘la': 87,
  'al-ghasyiyah': 88, 'al-fajr': 89, 'al-balad': 90, 'asy-syams': 91,
  'al-lail': 92,
  'adh-dhuha': 93, 'ad-duha': 93, 'الضحى': 93,
  'asy-syarh': 94, 'al-insyirah': 94, 'at-tin': 95,
  'al-alaq': 96, "al-'alaq": 96, 'al-‘alaq': 96,
  'al-qadr': 97, 'al-bayyinah': 98, 'az-zalzalah': 99,
  'al-adiyat': 100, 'al-qariah': 101, 'at-takatsur': 102,
  'al-ashr': 103, "al-'ashr": 103, 'al-‘ashr': 103, "al-'asr": 103, 'العصر': 103,
  'al-humazah': 104, 'al-fil': 105, 'quraisy': 106,
  'al-maun': 107, "al-ma'un": 107, 'al-ma’un': 107,
  'al-kautsar': 108, 'al-kawthar': 108, 'الكوثر': 108,
  'al-kafirun': 109, 'an-nashr': 110, 'an-nasr': 110, 'al-lahab': 111, 'al-masad': 111,
  'al-ikhlas': 112, 'ikhlas': 112, 'الإخلاص': 112,
  'al-falaq': 113, 'falaq': 113, 'الفلق': 113,
  'an-nas': 114, 'nas': 114, 'الناس': 114,
};

function normalizeSurahName(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseQuranRef(
  sourceLabel?: string
): { surah: number; ayah: number } | null {
  if (!sourceLabel) return null;
  // Matches e.g. "QS. Al-‘Ashr: 2", "QS. Yusuf: 31 (Terverifikasi...)", "Al-Fatihah 1:2"
  const match = sourceLabel.match(
    /(?:QS\.?\s*)?([A-Za-z\u0600-\u06FF'’‘\-\s]+?)\s*(?:\d+\s*)?:\s*(\d+)(?:\s*[–\-]\s*\d+)?/
  );
  if (!match) return null;
  const rawName = normalizeSurahName(match[1]);
  const ayah = Number.parseInt(match[2], 10);
  if (!Number.isFinite(ayah) || ayah <= 0) return null;

  // Direct lookup or strip diacritic quotes
  const direct = SURAH_MAP[rawName] ?? SURAH_MAP[rawName.replace(/'/g, '')];
  if (direct) return { surah: direct, ayah };

  // Partial key fallback
  for (const [k, num] of Object.entries(SURAH_MAP)) {
    const kn = normalizeSurahName(k).replace(/'/g, '');
    if (rawName.replace(/'/g, '').includes(kn) && kn.length >= 4) {
      return { surah: num, ayah };
    }
  }
  return null;
}

export function getEveryAyahUrl(
  surah: number,
  ayah: number,
  qari: QariId = getPreferredQari()
): string {
  const s = String(surah).padStart(3, '0');
  const a = String(ayah).padStart(3, '0');
  return `https://everyayah.com/data/${qari}/${s}${a}.mp3`;
}

export async function playQuranOrSpeak(
  arabicText: string,
  sourceLabel?: string,
  qariOverride?: QariId
): Promise<'qari' | 'tts'> {
  const ref = parseQuranRef(sourceLabel);
  if (!ref || typeof window === 'undefined' || typeof Audio === 'undefined') {
    speakArabic(arabicText);
    return 'tts';
  }

  stopAllAudio();
  const url = getEveryAyahUrl(ref.surah, ref.ayah, qariOverride ?? getPreferredQari());
  try {
    const audio = new Audio(url);
    audio.playbackRate = getAudioRate();
    activeAudio = audio;
    await audio.play();
    return 'qari';
  } catch {
    activeAudio = null;
    speakArabic(arabicText);
    return 'tts';
  }
}

export const IRAB_STYLES: Record<
  IrabCase,
  {
    labelId: string;
    labelAr: string;
    chipBg: string;
    chipText: string;
    chipBorder: string;
    activeBg: string;
    dot: string;
    ring: string;
  }
> = {
  rafa: {
    labelId: "Rafa' (Marfu')",
    labelAr: 'مرفوع',
    chipBg: 'bg-emerald-50 hover:bg-emerald-100/90 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/70',
    chipText: 'text-emerald-900 dark:text-emerald-200',
    chipBorder: 'border-emerald-300 dark:border-emerald-800',
    activeBg: 'bg-emerald-600 text-white border-emerald-700 shadow-md shadow-emerald-200 dark:shadow-emerald-950/60',
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-400',
  },
  nashab: {
    labelId: 'Nashab (Manshub)',
    labelAr: 'منصوب',
    chipBg: 'bg-rose-50 hover:bg-rose-100/90 dark:bg-rose-950/60 dark:hover:bg-rose-900/70',
    chipText: 'text-rose-900 dark:text-rose-200',
    chipBorder: 'border-rose-300 dark:border-rose-800',
    activeBg: 'bg-rose-600 text-white border-rose-700 shadow-md shadow-rose-200 dark:shadow-rose-950/60',
    dot: 'bg-rose-500',
    ring: 'ring-rose-400',
  },
  jar: {
    labelId: 'Jar / Khafdh (Majrur)',
    labelAr: 'مجرور',
    chipBg: 'bg-indigo-50 hover:bg-indigo-100/90 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/70',
    chipText: 'text-indigo-900 dark:text-indigo-200',
    chipBorder: 'border-indigo-300 dark:border-indigo-800',
    activeBg: 'bg-indigo-600 text-white border-indigo-700 shadow-md shadow-indigo-200 dark:shadow-indigo-950/60',
    dot: 'bg-indigo-500',
    ring: 'ring-indigo-400',
  },
  jazm: {
    labelId: 'Jazm (Majzum)',
    labelAr: 'مجزوم',
    chipBg: 'bg-amber-50 hover:bg-amber-100/90 dark:bg-amber-950/60 dark:hover:bg-amber-900/70',
    chipText: 'text-amber-900 dark:text-amber-200',
    chipBorder: 'border-amber-300 dark:border-amber-800',
    activeBg: 'bg-amber-600 text-white border-amber-700 shadow-md shadow-amber-200 dark:shadow-amber-950/60',
    dot: 'bg-amber-500',
    ring: 'ring-amber-400',
  },
  mabni: {
    labelId: 'Mabni / Harf',
    labelAr: 'مبني',
    chipBg: 'bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-700/80',
    chipText: 'text-slate-800 dark:text-slate-200',
    chipBorder: 'border-slate-300 dark:border-slate-700',
    activeBg: 'bg-slate-800 text-white border-slate-900 shadow-md shadow-slate-200 dark:bg-slate-600 dark:border-slate-500 dark:shadow-slate-950/60',
    dot: 'bg-slate-500',
    ring: 'ring-slate-400',
  },
};
