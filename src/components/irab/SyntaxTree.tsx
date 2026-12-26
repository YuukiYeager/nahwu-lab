import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { IrabCase, PosTag, TokenAnalysis } from '../../lib/irab/types';

export const CASE_COLOR: Record<IrabCase, string> = {
  marfu: '#2563EB',
  manshub: '#059669',
  majrur: '#D97706',
  majzum: '#7C3AED',
  mabni: '#475569',
};

const CASE_LABEL: Record<IrabCase, string> = {
  marfu: "Marfu'",
  manshub: 'Manshub',
  majrur: 'Majrur',
  majzum: 'Majzum',
  mabni: 'Mabni',
};

const POS_LABEL: Record<PosTag, string> = {
  fiil: "Fi'il (kata kerja)",
  isim: 'Isim (kata benda)',
  harf: 'Harf (partikel)',
};

interface Props {
  tokens: TokenAnalysis[];
  showHarakat: boolean;
}

interface Anchor {
  x: number;
  y: number;
}

const ARC_STEP = 26;
const ARC_BASE = 34;

function shortRole(role: string): string {
  const s = role.replace(/\(.*?\)/g, '').trim();
  return s.length > 16 ? `${s.slice(0, 15)}…` : s;
}

export function SyntaxTree({ tokens, showHarakat }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const innerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const [anchors, setAnchors] = useState<Record<number, Anchor>>({});
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const byId = useMemo(() => new Map(tokens.map((t) => [t.id, t])), [tokens]);
  const indexOf = useMemo(() => new Map(tokens.map((t, i) => [t.id, i])), [tokens]);

  // Reset selection when a new sentence arrives.
  useEffect(() => setSelectedId(null), [tokens]);

  const edges = useMemo(
    () =>
      tokens
        .filter((t) => t.amilId !== null && byId.has(t.amilId) && t.amilId !== t.id)
        .map((t) => ({
          from: t.amilId as number,
          to: t.id,
          token: t,
          span: Math.abs((indexOf.get(t.id) ?? 0) - (indexOf.get(t.amilId as number) ?? 0)),
        })),
    [tokens, byId, indexOf]
  );

  const maxArc = useMemo(
    () => edges.reduce((m, e) => Math.max(m, ARC_BASE + Math.min(e.span, 6) * ARC_STEP), 0),
    [edges]
  );

  const measure = useCallback(() => {
    const c = innerRef.current;
    if (!c) return;
    const cr = c.getBoundingClientRect();
    const next: Record<number, Anchor> = {};
    cardRefs.current.forEach((el, id) => {
      const r = el.getBoundingClientRect();
      next[id] = {
        x: Math.round((r.left - cr.left + r.width / 2) * 10) / 10,
        y: Math.round((r.top - cr.top) * 10) / 10,
      };
    });
    const w = c.scrollWidth;
    const h = c.offsetHeight;
    setAnchors((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    setBox((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure, tokens, showHarakat, maxArc]);

  useEffect(() => {
    const c = innerRef.current;
    if (!c || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(c);
    cardRefs.current.forEach((el) => ro.observe(el));
    window.addEventListener('resize', measure);
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    fonts?.ready.then(measure).catch(() => undefined);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure, tokens, showHarakat]);

  const selected = selectedId !== null ? byId.get(selectedId) ?? null : null;
  const amilOfSelected = selected?.amilId != null ? byId.get(selected.amilId) ?? null : null;

  // Spread arrow endpoints on the same card so they do not overlap.
  const slot = (cardId: number, edgeIdx: number, dir: 'in' | 'out') => {
    const group = edges
      .map((e, i) => ({ e, i }))
      .filter(({ e }) => (dir === 'in' ? e.to === cardId : e.from === cardId));
    const k = group.findIndex((g) => g.i === edgeIdx);
    return (k - (group.length - 1) / 2) * 12;
  };

  const detailRows: [string, string][] = selected
    ? [
        ['Kata', showHarakat ? selected.word : selected.wordNoHarakat],
        ['Jenis (POS)', POS_LABEL[selected.pos]],
        ['Akar Kata (Jidzr)', selected.root || '—'],
        ['Wazan', selected.wazan || '—'],
        ["Kedudukan I'rab", `${selected.role} · ${CASE_LABEL[selected.irabCase]}`],
        ["Tanda I'rab", selected.irabSign],
        [
          "'Amil",
          amilOfSelected
            ? `${showHarakat ? amilOfSelected.word : amilOfSelected.wordNoHarakat} (${amilOfSelected.role})`
            : "Tanpa 'amil lafzhi / 'amil maknawi",
        ],
      ]
    : [];

  return (
    <div className="w-full">
      <p className="mb-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        Geser ke samping bila kalimat panjang · ketuk kartu untuk melihat detail dan 'amilnya.
      </p>

      <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white/80 pb-3 dark:border-slate-800 dark:bg-slate-900/60">
        <div
          ref={innerRef}
          dir="rtl"
          className="relative flex w-max min-w-full items-stretch gap-3 px-4 pb-2 sm:gap-4 sm:px-6"
          style={{ paddingTop: maxArc + 30 }}
        >
          {/* SVG overlay: curved 'amil → ma'mul arrows */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10"
            width={box.w}
            height={box.h}
            viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}
            style={{ overflow: 'visible' }}
          >
            <defs>
              {(Object.keys(CASE_COLOR) as IrabCase[]).map((k) => (
                <marker
                  key={k}
                  id={`${uid}-${k}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M0 0 L10 5 L0 10 z" fill={CASE_COLOR[k]} />
                </marker>
              ))}
            </defs>
            {edges.map((e, i) => {
              const a = anchors[e.from];
              const b = anchors[e.to];
              if (!a || !b) return null;
              const x1 = a.x + slot(e.from, i, 'out');
              const x2 = b.x + slot(e.to, i, 'in');
              const y = a.y;
              const h = ARC_BASE + Math.min(e.span, 6) * ARC_STEP;
              const color = CASE_COLOR[e.token.irabCase];
              const active = selectedId === null || selectedId === e.to || selectedId === e.from;
              const hot = selectedId === e.to;
              const mx = (x1 + x2) / 2;
              const my = y - h * 0.75;
              const label = shortRole(e.token.role);
              const lw = label.length * 6.2 + 16;
              return (
                <g key={`${e.from}-${e.to}`} opacity={active ? 1 : 0.18}>
                  <path
                    d={`M ${x1} ${y} C ${x1} ${y - h}, ${x2} ${y - h}, ${x2} ${y - 3}`}
                    fill="none"
                    stroke={color}
                    strokeWidth={hot ? 2.8 : 1.8}
                    strokeLinecap="round"
                    markerEnd={`url(#${uid}-${e.token.irabCase})`}
                  />
                  <rect
                    x={mx - lw / 2}
                    y={my - 10}
                    width={lw}
                    height={20}
                    rx={10}
                    fill="#ffffff"
                    stroke={color}
                    strokeWidth={1.2}
                  />
                  <text
                    x={mx}
                    y={my + 4}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight={700}
                    fill={color}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* dir=rtl: first token renders on the right */}
          {tokens.map((t) => {
            const color = CASE_COLOR[t.irabCase];
            const isSel = selectedId === t.id;
            const isAmil = amilOfSelected?.id === t.id;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  if (el) cardRefs.current.set(t.id, el);
                  else cardRefs.current.delete(t.id);
                }}
                type="button"
                aria-pressed={isSel}
                onClick={() => setSelectedId(isSel ? null : t.id)}
                className={`relative z-20 flex min-w-[96px] cursor-pointer flex-col items-center gap-1 overflow-hidden rounded-xl border bg-white px-3 pb-2.5 pt-3.5 text-center shadow-sm transition-all duration-150 dark:bg-slate-900 ${
                  isSel
                    ? 'scale-[1.04] shadow-lg'
                    : isAmil
                      ? 'shadow-md'
                      : 'border-stone-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700'
                }`}
                style={{
                  borderColor: isSel || isAmil ? color : undefined,
                  borderStyle: isAmil ? 'dashed' : 'solid',
                  boxShadow: isSel
                    ? `0 0 0 3px ${color}33, 0 8px 18px ${color}33`
                    : isAmil
                      ? `0 0 0 3px ${CASE_COLOR[amilOfSelected!.irabCase]}33`
                      : undefined,
                  outline: isAmil ? `2px dashed ${CASE_COLOR[amilOfSelected!.irabCase]}` : undefined,
                  outlineOffset: 2,
                }}
              >
                <span
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                <span
                  className="whitespace-nowrap text-2xl leading-[1.9] text-slate-900 dark:text-slate-100"
                  style={{ fontFamily: 'var(--font-arabic)' }}
                  lang="ar"
                >
                  {showHarakat ? t.word : t.wordNoHarakat}
                </span>
                <span
                  className="whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                  dir="ltr"
                  style={{ backgroundColor: color }}
                >
                  {CASE_LABEL[t.irabCase]}
                </span>
                <span
                  className="max-w-[120px] text-[11px] font-semibold leading-tight text-slate-600 dark:text-slate-300"
                  dir="ltr"
                >
                  {t.role}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
        {[
          ["Marfu'", CASE_COLOR.marfu],
          ['Manshub', CASE_COLOR.manshub],
          ['Majrur', CASE_COLOR.majrur],
          ['Majzum', CASE_COLOR.majzum],
          ['Mabni', CASE_COLOR.mabni],
        ].map(([label, c]) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: c }} />
            {label}
          </span>
        ))}
        <span className="text-slate-400">→ panah dari 'amil ke ma'mul</span>
      </div>

      {/* Detail panel */}
      <div
        className="mt-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        aria-live="polite"
      >
        {selected ? (
          <>
            <div
              className="mb-3 flex items-center gap-2 border-b border-stone-100 pb-3 dark:border-slate-800"
            >
              <span
                className="h-6 w-1.5 rounded-full"
                style={{ backgroundColor: CASE_COLOR[selected.irabCase] }}
              />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Detail Kata</h3>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {detailRows.map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{k}</dt>
                  <dd
                    className="break-words text-sm font-semibold text-slate-800 dark:text-slate-100"
                    {...(k === 'Kata' || k === 'Akar Kata (Jidzr)' || k === 'Wazan'
                      ? { dir: 'rtl', lang: 'ar', style: { fontFamily: 'var(--font-arabic)', fontSize: '1.25rem', textAlign: 'right' as const } }
                      : {})}
                  >
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 rounded-xl bg-stone-50 p-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
              <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wide text-slate-400">
                Penjelasan
              </span>
              {selected.explanation}
            </div>
          </>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ketuk salah satu kartu kata untuk menyorot kata beserta 'amilnya dan melihat penjelasan lengkap.
          </p>
        )}
      </div>
    </div>
  );
}
