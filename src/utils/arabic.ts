import type { IrabCase } from '../types/nahwu';

const TASHKEEL_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export function stripTashkeel(text: string): string {
  return text.replace(TASHKEEL_REGEX, '');
}

export function speakArabic(text: string, rate = 0.85): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ar-SA';
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
  if (arabicVoice) {
    utterance.voice = arabicVoice;
  }

  window.speechSynthesis.speak(utterance);
  return true;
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
    chipBg: 'bg-emerald-50 hover:bg-emerald-100/90',
    chipText: 'text-emerald-900',
    chipBorder: 'border-emerald-300',
    activeBg: 'bg-emerald-600 text-white border-emerald-700 shadow-md shadow-emerald-200',
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-400',
  },
  nashab: {
    labelId: 'Nashab (Manshub)',
    labelAr: 'منصوب',
    chipBg: 'bg-rose-50 hover:bg-rose-100/90',
    chipText: 'text-rose-900',
    chipBorder: 'border-rose-300',
    activeBg: 'bg-rose-600 text-white border-rose-700 shadow-md shadow-rose-200',
    dot: 'bg-rose-500',
    ring: 'ring-rose-400',
  },
  jar: {
    labelId: 'Jar / Khafdh (Majrur)',
    labelAr: 'مجرور',
    chipBg: 'bg-indigo-50 hover:bg-indigo-100/90',
    chipText: 'text-indigo-900',
    chipBorder: 'border-indigo-300',
    activeBg: 'bg-indigo-600 text-white border-indigo-700 shadow-md shadow-indigo-200',
    dot: 'bg-indigo-500',
    ring: 'ring-indigo-400',
  },
  jazm: {
    labelId: 'Jazm (Majzum)',
    labelAr: 'مجزوم',
    chipBg: 'bg-amber-50 hover:bg-amber-100/90',
    chipText: 'text-amber-900',
    chipBorder: 'border-amber-300',
    activeBg: 'bg-amber-600 text-white border-amber-700 shadow-md shadow-amber-200',
    dot: 'bg-amber-500',
    ring: 'ring-amber-400',
  },
  mabni: {
    labelId: 'Mabni / Harf',
    labelAr: 'مبني',
    chipBg: 'bg-slate-100 hover:bg-slate-200/80',
    chipText: 'text-slate-800',
    chipBorder: 'border-slate-300',
    activeBg: 'bg-slate-800 text-white border-slate-900 shadow-md shadow-slate-200',
    dot: 'bg-slate-500',
    ring: 'ring-slate-400',
  },
};
