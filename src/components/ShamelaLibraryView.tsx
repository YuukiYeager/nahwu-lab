import { useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  Library,
  BookMarked,
  Filter,
} from 'lucide-react';
import { LEVELS, SHAMELA_NAHWU_BOOKS } from '../data/shamelaLibrary';
import type { LevelId, ShamelaBook } from '../types/nahwu';

const CATEGORY_LABELS: Record<ShamelaBook['category'], string> = {
  matan: 'Matan Dasar',
  syarah: 'Syarah',
  hasyiyah: 'Hasyiyah',
  ensiklopedia: 'Ensiklopedia Induk',
  khilaf: 'Khilaf Mazhab',
  ushul: 'Ushul & Sejarah',
  'irab-quran': 'I’rab Qur’an & Hadits',
};

const LEVEL_BADGE: Record<LevelId, string> = {
  1: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  2: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  3: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
};

export function ShamelaLibraryView() {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<LevelId | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<
    ShamelaBook['category'] | 'all'
  >('all');

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHAMELA_NAHWU_BOOKS.filter((book) => {
      if (levelFilter !== 'all' && book.level !== levelFilter) return false;
      if (categoryFilter !== 'all' && book.category !== categoryFilter)
        return false;
      if (!q) return true;
      return (
        book.titleAr.includes(query.trim()) ||
        book.titleId.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.descriptionId.toLowerCase().includes(q) ||
        book.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, levelFilter, categoryFilter]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Library className="h-3.5 w-3.5" />
              Katalog Terverifikasi Maktabah Syamilah (Kategori 31: النحو والصرف + إعراب القرآن)
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Pustaka {SHAMELA_NAHWU_BOOKS.length} Kitab Nahwu Syamilah (3 Tingkatan)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Seluruh kitab di bawah ini dihimpun langsung dari korpus{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                Maktabah Syamilah (shamela.ws)
              </span>{' '}
              — dari matan pemula, syarah, hasyiyah, kitab khilaf Bashrah-Kufah,
              ushul Nahwu, hingga ensiklopedia I’rab Al-Qur’an.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {LEVELS.map((lvl) => {
              const count = SHAMELA_NAHWU_BOOKS.filter(
                (b) => b.level === lvl.id
              ).length;
              return (
                <div
                  key={lvl.id}
                  className={`rounded-2xl border px-3.5 py-2.5 ${LEVEL_BADGE[lvl.id]}`}
                >
                  <div className="text-xl font-extrabold">{count}</div>
                  <div className="text-[11px] font-semibold">
                    Level {lvl.id}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-6 space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul kitab (Arab/Latin), pengarang, atau topik (misal: Sibawayh, Alfiyyah, Durr al-Mashun)..."
                aria-label="Cari kitab Nahwu Syamilah"
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" />
                Level:
              </span>
              {(['all', 1, 2, 3] as const).map((lvl) => (
                <button
                  key={String(lvl)}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    levelFilter === lvl
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {lvl === 'all' ? 'Semua' : `Level ${lvl}`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                'all',
                'matan',
                'syarah',
                'hasyiyah',
                'ensiklopedia',
                'khilaf',
                'ushul',
                'irab-quran',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`cursor-pointer rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  categoryFilter === cat
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-indigo-500 dark:bg-indigo-600'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {cat === 'all' ? 'Semua Jenis' : CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>
          Menampilkan {filteredBooks.length} dari {SHAMELA_NAHWU_BOOKS.length}{' '}
          kitab Nahwu terverifikasi
        </span>
      </div>

      {/* Book Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredBooks.map((book) => (
          <article
            key={book.bookId}
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${LEVEL_BADGE[book.level]}`}
                >
                  Level {book.level}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {CATEGORY_LABELS[book.category]} • {book.era}
                </span>
              </div>

              <h3
                dir="rtl"
                className="font-arabic mt-3 text-right text-2xl font-bold leading-snug text-slate-900 dark:text-white"
              >
                {book.titleAr}
              </h3>
              <div className="mt-1 text-sm font-bold text-indigo-900 dark:text-indigo-300">
                {book.titleId}
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                {book.author}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {book.descriptionId}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {book.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-stone-200 dark:bg-slate-950 dark:text-slate-300 dark:ring-slate-800"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3.5 dark:border-slate-800">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                <BookMarked className="h-3.5 w-3.5" />
                ID #{book.bookId}
              </span>
              <a
                href={book.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900"
              >
                Baca di Shamela
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
