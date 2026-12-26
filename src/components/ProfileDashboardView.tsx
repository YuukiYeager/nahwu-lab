import { useEffect, useRef, useState } from 'react';
import {
  Flame,
  Trophy,
  Compass,
  Download,
  Upload,
  Wifi,
  WifiOff,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Cloud,
  Copy,
  Bookmark,
  RefreshCw,
} from 'lucide-react';
import {
  computeStreaks,
  exportAllProgressJson,
  getSantriRank,
  importAllProgressJson,
  loadActivityMap,
  loadExamBadges,
} from '../utils/activityStore';
import { ALL_MODULES } from '../data/curriculum';
import { LevelExamView } from './LevelExamView';

interface ProfileDashboardViewProps {
  xp: number;
  completedModules: string[];
  onEarnXp: (key: string, amount: number) => void;
  onOpenPlacementTest: () => void;
}

export function ProfileDashboardView({
  xp,
  completedModules,
  onEarnXp,
  onOpenPlacementTest,
}: ProfileDashboardViewProps) {
  const [online, setOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [backupStatus, setBackupStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [syncCode, setSyncCode] = useState<string>(() => {
    try {
      const existing = localStorage.getItem('nahwu-lab-sync-code');
      if (existing) return existing;
      const gen = `NHW-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      localStorage.setItem('nahwu-lab-sync-code', gen);
      return gen;
    } catch {
      return 'NHW-LAB1-SYNC';
    }
  });
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [syncBusy, setSyncBusy] = useState(false);
  const [bmCopied, setBmCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const originUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://nahwu-lab.pages.dev';
  const bookmarkletHref = `javascript:(function(){var s=window.getSelection().toString().trim()||prompt('Masukkan teks Arab:');if(s){window.open('${originUrl}/?irab='+encodeURIComponent(s),'_blank');}})();`;

  const handleCloudPush = async () => {
    setSyncBusy(true);
    setSyncStatus(null);
    const payload = exportAllProgressJson();
    try {
      const res = await fetch(`/api/sync?code=${encodeURIComponent(syncCode)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
      });
      if (res.ok) {
        setSyncStatus(`Tersimpan ke Cloud KV dengan kode ${syncCode}!`);
      } else {
        setSyncStatus('Cloud KV belum diaktifkan di deploy ini. Gunakan "Unduh Backup JSON" di bawah untuk pindah perangkat.');
      }
    } catch {
      setSyncStatus('Mode offline / statis: Cloud KV belum aktif. Gunakan "Unduh Backup JSON".');
    } finally {
      setSyncBusy(false);
    }
  };

  const handleCloudPull = async () => {
    setSyncBusy(true);
    setSyncStatus(null);
    try {
      const res = await fetch(`/api/sync?code=${encodeURIComponent(syncCode)}`);
      if (res.ok) {
        const text = await res.text();
        const result = importAllProgressJson(text);
        setSyncStatus(result.message);
      } else {
        setSyncStatus('Belum ada data Cloud KV untuk kode ini atau binding belum aktif.');
      }
    } catch {
      setSyncStatus('Tidak dapat terhubung ke Cloud KV.');
    } finally {
      setSyncBusy(false);
    }
  };

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  const rank = getSantriRank(xp, completedModules.length);
  const activity = loadActivityMap();
  const streakInfo = computeStreaks(activity);
  const badges = loadExamBadges();

  const handleExport = () => {
    const json = exportAllProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nahwu-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupStatus({ ok: true, text: 'File backup JSON berhasil diunduh!' });
  };

  const handleImportFile = (file?: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importAllProgressJson(String(reader.result ?? ''));
      setBackupStatus({ ok: res.ok, text: res.message });
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-5">
      {/* Gelar Santri & Stats Banner */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                <Trophy className="h-3 w-3" />
                Gelar Santri Saat Ini
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  online
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                }`}
              >
                {online ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                {online ? 'Online • PWA Siap Offline' : 'Mode Offline Aktif'}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
              <h1 className={`text-2xl font-extrabold sm:text-3xl ${rank.color}`}>
                {rank.title}
              </h1>
              <span dir="rtl" className="font-arabic text-2xl font-bold text-slate-700 dark:text-slate-300">
                {rank.arabicTitle}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {rank.nextTitle
                ? `Progres ${rank.percentToNext}% menuju gelar «${rank.nextTitle}»`
                : 'Anda telah mencapai gelar tertinggi Nahwu Lab!'}
            </p>
            <div className="mt-2 h-2 w-64 max-w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all"
                style={{ width: `${rank.percentToNext}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPlacementTest}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
          >
            <Compass className="h-3.5 w-3.5" />
            Tes Penempatan
          </button>
        </div>

        {/* 4 Compact Metric Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900 dark:bg-amber-950/30">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-800 dark:text-amber-400">
              <Flame className="h-3.5 w-3.5" /> Streak
            </div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {streakInfo.currentStreak} hari
            </div>
          </div>
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3 dark:border-indigo-900 dark:bg-indigo-950/30">
            <div className="text-[11px] font-semibold text-indigo-800 dark:text-indigo-400">Total XP</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">{xp}</div>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900 dark:bg-emerald-950/30">
            <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400">Bab Selesai</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {completedModules.length}/{ALL_MODULES.length}
            </div>
          </div>
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-3 dark:border-sky-900 dark:bg-sky-950/30">
            <div className="text-[11px] font-semibold text-sky-800 dark:text-sky-400">Syahadah</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              {Object.keys(badges).length}/3
            </div>
          </div>
        </div>
      </div>

      {/* 90-Day Activity Heatmap */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
            <Calendar className="h-4 w-4 text-emerald-600" />
            Heatmap Aktivitas 90 Hari Terakhir
          </div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Total hari aktif: {streakInfo.activeDays} • Rekor terpanjang: {streakInfo.longestStreak} hari
          </span>
        </div>
        <div className="mt-4">
          <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(30,minmax(0,1fr))]">
            {streakInfo.last90Days.map((day) => {
              const cls =
                day.count === 0
                  ? 'bg-stone-200/70 dark:bg-slate-800'
                  : day.count <= 2
                    ? 'bg-emerald-300 dark:bg-emerald-800'
                    : day.count <= 5
                      ? 'bg-emerald-500 dark:bg-emerald-600'
                      : 'bg-emerald-700 dark:bg-emerald-400';
              return (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.count} aktivitas`}
                  className={`aspect-square rounded-sm ${cls}`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Level Exam & Certificate PNG */}
      <LevelExamView onEarnXp={onEarnXp} />

      {/* Backup / Restore JSON */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
          Backup & Restore Progres Belajar (JSON)
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Simpan seluruh XP, bab selesai, jadwal FSRS, jawaban Khilaf, heatmap, dan catatan pribadi Anda agar aman saat pindah perangkat.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Download className="h-3.5 w-3.5" /> Unduh Backup JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-[#FAF9F6] px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Upload className="h-3.5 w-3.5" /> Pulihkan dari JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => handleImportFile(e.target.files?.[0])}
          />
        </div>
        {backupStatus && (
          <div
            className={`mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
              backupStatus.ok
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
            }`}
          >
            {backupStatus.ok ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            <span>{backupStatus.text}</span>
          </div>
        )}
      </div>

      {/* Cloud Sync (Cloudflare KV ready) (#36) */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Cloud className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Sinkronisasi Cloud Lintas Perangkat (Cloudflare KV)
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Gunakan kode sinkron yang sama di HP & laptop untuk menyimpan/memulihkan progres melalui endpoint <code className="rounded bg-stone-100 px-1 py-0.5 text-[11px] dark:bg-slate-800">/api/sync</code>.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={syncCode}
            onChange={(e) => {
              const v = e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 20);
              setSyncCode(v);
              try {
                localStorage.setItem('nahwu-lab-sync-code', v);
              } catch {
                // ignore
              }
            }}
            aria-label="Kode sinkronisasi Cloud"
            className="w-44 rounded-xl border border-stone-300 bg-[#FAF9F6] px-3 py-2 font-mono text-xs font-bold tracking-wider text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <button
            type="button"
            disabled={syncBusy}
            onClick={handleCloudPush}
            className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-700 disabled:opacity-60"
          >
            <Cloud className="h-3.5 w-3.5" /> Simpan Cloud
          </button>
          <button
            type="button"
            disabled={syncBusy}
            onClick={handleCloudPull}
            className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Tarik Cloud
          </button>
        </div>
        {syncStatus && (
          <p className="mt-2.5 rounded-xl bg-sky-50 px-3 py-2 text-[11px] font-semibold text-sky-900 dark:bg-sky-950/50 dark:text-sky-200">
            {syncStatus}
          </p>
        )}
      </div>

      {/* Browser Bookmarklet (#35) */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Bookmark className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Bookmarklet “Bedah di Nahwu Lab” (Situs Mana Saja)
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Blok teks Arab di <strong>Syamilah, Quran.com, berita, atau X/Twitter</strong>, lalu klik bookmarklet ini untuk langsung membuka <em>Bedah I’rab Bebas</em> dengan teks terisi otomatis!
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <a
            href={bookmarkletHref}
            onClick={(e) => {
              e.preventDefault();
              navigator.clipboard?.writeText(bookmarkletHref);
              setBmCopied(true);
              setTimeout(() => setBmCopied(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700"
            title="Seret tombol ini ke bilah bookmark browser"
          >
            <Bookmark className="h-3.5 w-3.5" /> Bedah di Nahwu Lab
          </a>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(bookmarkletHref);
              setBmCopied(true);
              setTimeout(() => setBmCopied(false), 2000);
            }}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Copy className="h-3.5 w-3.5" />
            {bmCopied ? 'Kode Disalin!' : 'Salin Kode Bookmarklet'}
          </button>
        </div>
      </div>
    </div>
  );
}
