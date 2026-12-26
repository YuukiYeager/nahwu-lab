import { useEffect, useState } from 'react';
import { Download, Image as ImageIcon, X } from 'lucide-react';
import {
  renderPosterDataUrl,
  type PosterFormat,
  type PosterPayload,
  type PosterTheme,
} from '../utils/posterGenerator';

interface PosterExportModalProps {
  payload: PosterPayload | null;
  onClose: () => void;
}

export function PosterExportModal({ payload, onClose }: PosterExportModalProps) {
  const [format, setFormat] = useState<PosterFormat>('story');
  const [theme, setTheme] = useState<PosterTheme>('parchment');
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    if (!payload) return;
    setDataUrl(renderPosterDataUrl(payload, format, theme));
  }, [payload, format, theme]);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [payload, onClose]);

  if (!payload) return null;

  const handleDownload = () => {
    if (!dataUrl) return;
    const slug = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32);
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `nahwu-lab-${slug}-${format}.png`;
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Buat Poster Infografis PNG"
    >
      <div
        className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Export Poster PNG
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-xl border border-stone-200 bg-[#FAF9F6] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Options */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 bg-[#FAF9F6] px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex gap-1">
            {([
              { id: 'story', label: '9:16 Story' },
              { id: 'feed', label: '4:5 Feed' },
            ] as const).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFormat(f.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  format === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            {([
              { id: 'parchment', label: 'Perkamen' },
              { id: 'midnight', label: 'Malam' },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  theme === t.id
                    ? 'bg-amber-600 text-white'
                    : 'border border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Preview */}
        <div className="flex flex-1 items-center justify-center overflow-y-auto bg-stone-100/80 p-4 dark:bg-slate-950">
          {dataUrl && (
            <img
              src={dataUrl}
              alt={`Preview Poster ${payload.title}`}
              className="max-h-[55vh] w-auto rounded-2xl border border-stone-300 shadow-lg dark:border-slate-700"
            />
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-stone-200 px-4 py-3 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-stone-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-stone-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh PNG
          </button>
        </div>
      </div>
    </div>
  );
}
