export const ACTIVITY_KEY = 'nahwu-lab-activity-v1';
export const NOTES_KEY = 'nahwu-lab-notes-v1';
export const PROGRESS_KEY = 'nahwu-lab-progress-v1';
export const KHILAF_KEY = 'nahwu-lab-khilaf-answers-v1';
export const FSRS_KEY = 'nahwu-lab-fsrs-v1';
export const THEME_KEY = 'nahwu-lab-theme';
export const SCALE_KEY = 'nahwu-lab-arabic-scale';
export const FONT_KEY = 'nahwu-lab-arabic-font';
export const AUDIO_RATE_KEY = 'nahwu-lab-audio-rate';
export const EXAM_BADGES_KEY = 'nahwu-lab-exam-badges-v1';

export type ActivityMap = Record<string, number>;

export interface SantriRankInfo {
  title: string;
  arabicTitle: string;
  minXp: number;
  nextXp: number | null;
  nextTitle: string | null;
  percentToNext: number;
  color: string;
}

const RANKS = [
  { title: 'Mubtadi’', arabicTitle: 'مُبْتَدِئ', minXp: 0, color: 'text-emerald-700 dark:text-emerald-400' },
  { title: 'Thalib', arabicTitle: 'طَالِبُ عِلْمٍ', minXp: 150, color: 'text-sky-700 dark:text-sky-400' },
  { title: 'Qari’ Kitab', arabicTitle: 'قَارِئُ الْكِتَابِ', minXp: 450, color: 'text-indigo-700 dark:text-indigo-400' },
  { title: 'Mu’rib', arabicTitle: 'مُعْرِبٌ', minXp: 900, color: 'text-violet-700 dark:text-violet-400' },
  { title: 'Nahwi', arabicTitle: 'نَحْوِيٌّ', minXp: 1600, color: 'text-amber-700 dark:text-amber-400' },
  { title: 'Imam Sibawayh Jr.', arabicTitle: 'سِيبَوَيْهِ الصَّغِيرُ', minXp: 2600, color: 'text-rose-700 dark:text-rose-400' },
];

export function getSantriRank(xp: number, completedCount: number): SantriRankInfo {
  // Bonus effective XP from completed chapters so steady progress advances rank cleanly
  const score = xp + completedCount * 20;
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (score >= RANKS[i].minXp) idx = i;
  }
  const current = RANKS[idx];
  const next = RANKS[idx + 1] ?? null;
  const percentToNext = next
    ? Math.min(100, Math.round(((score - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;

  return {
    title: current.title,
    arabicTitle: current.arabicTitle,
    minXp: current.minXp,
    nextXp: next ? next.minXp : null,
    nextTitle: next ? next.title : null,
    percentToNext,
    color: current.color,
  };
}

export function getTodayIso(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadActivityMap(): ActivityMap {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: ActivityMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'number' && v >= 0) {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function recordDailyActivity(amount = 1): ActivityMap {
  const map = loadActivityMap();
  const key = getTodayIso();
  map[key] = (map[key] ?? 0) + amount;
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
  return map;
}

export function computeStreaks(map: ActivityMap): {
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
  last90Days: { date: string; count: number }[];
} {
  const today = new Date();
  today.setHours(12, 0, 0, 0);

  const last90Days: { date: string; count: number }[] = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = getTodayIso(d);
    last90Days.push({ date: iso, count: map[iso] ?? 0 });
  }

  let currentStreak = 0;
  const cursor = new Date(today);
  // If no activity today yet, allow streak to continue from yesterday
  if (!map[getTodayIso(cursor)]) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (map[getTodayIso(cursor)] && map[getTodayIso(cursor)] > 0) {
    currentStreak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  const sortedDates = Object.keys(map)
    .filter((k) => map[k] > 0)
    .sort();
  let longestStreak = 0;
  let running = 0;
  let prevMs = 0;
  for (const iso of sortedDates) {
    const ms = Date.parse(`${iso}T12:00:00Z`);
    if (prevMs && Math.round((ms - prevMs) / 86400000) === 1) {
      running++;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
    prevMs = ms;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    activeDays: sortedDates.length,
    last90Days,
  };
}

export function loadModuleNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'string') clean[k] = v;
    }
    return clean;
  } catch {
    return {};
  }
}

export function getModuleNote(moduleId: string): string {
  return loadModuleNotes()[moduleId] ?? '';
}

export function saveModuleNote(moduleId: string, text: string): void {
  const all = loadModuleNotes();
  if (text.trim()) {
    all[moduleId] = text;
  } else {
    delete all[moduleId];
  }
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export interface ExamBadge {
  level: 1 | 2 | 3;
  score: number;
  total: number;
  date: string;
  name: string;
}

export function loadExamBadges(): Record<string, ExamBadge> {
  try {
    const raw = localStorage.getItem(EXAM_BADGES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function saveExamBadge(badge: ExamBadge): void {
  const all = loadExamBadges();
  all[String(badge.level)] = badge;
  try {
    localStorage.setItem(EXAM_BADGES_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

const BACKUP_KEYS = [
  PROGRESS_KEY,
  ACTIVITY_KEY,
  NOTES_KEY,
  KHILAF_KEY,
  FSRS_KEY,
  EXAM_BADGES_KEY,
  THEME_KEY,
  SCALE_KEY,
  FONT_KEY,
  AUDIO_RATE_KEY,
];

export function exportAllProgressJson(): string {
  const payload: {
    app: 'nahwu-lab';
    version: 2;
    exportedAt: string;
    data: Record<string, string>;
  } = {
    app: 'nahwu-lab',
    version: 2,
    exportedAt: new Date().toISOString(),
    data: {},
  };
  for (const key of BACKUP_KEYS) {
    try {
      const val = localStorage.getItem(key);
      if (val !== null) payload.data[key] = val;
    } catch {
      // ignore
    }
  }
  return JSON.stringify(payload, null, 2);
}

export function importAllProgressJson(raw: string): { ok: boolean; message: string } {
  try {
    const parsed = JSON.parse(raw) as {
      app?: string;
      data?: Record<string, unknown>;
    };
    if (!parsed || parsed.app !== 'nahwu-lab' || !parsed.data || typeof parsed.data !== 'object') {
      return { ok: false, message: 'Format file backup tidak valid (bukan backup Nahwu Lab).' };
    }
    let count = 0;
    for (const key of BACKUP_KEYS) {
      const val = parsed.data[key];
      if (typeof val === 'string') {
        localStorage.setItem(key, val);
        count++;
      }
    }
    if (count === 0) {
      return { ok: false, message: 'Tidak ada data progres yang ditemukan dalam file.' };
    }
    return {
      ok: true,
      message: `Berhasil memulihkan ${count} kategori data. Muat ulang halaman untuk menerapkan seluruh perubahan.`,
    };
  } catch {
    return { ok: false, message: 'File JSON rusak atau tidak dapat dibaca.' };
  }
}
