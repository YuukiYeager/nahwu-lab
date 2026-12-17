import { useEffect, useState } from 'react';
import { Eye, EyeOff, GitBranch, MousePointerClick, MoveLeft } from 'lucide-react';
import type { SyntaxTreeExample, SyntaxTreeNode } from '../types/nahwu';
import { IRAB_STYLES, stripTashkeel } from '../utils/arabic';

interface SyntaxTreeViewProps {
  tree: SyntaxTreeExample;
}

function NodeCard({
  node,
  selectedId,
  gundulMode,
  onSelect,
  depth = 0,
}: {
  node: SyntaxTreeNode;
  selectedId: string;
  gundulMode: boolean;
  onSelect: (n: SyntaxTreeNode) => void;
  depth?: number;
}) {
  const style = IRAB_STYLES[node.irabCase];
  const isSelected = node.id === selectedId;
  const displayedArabic = gundulMode
    ? stripTashkeel(node.arabicText)
    : node.arabicText;
  const children = node.children ?? [];
  const childCount = children.length;

  return (
    <div dir="rtl" className="flex shrink-0 flex-col items-center">
      <button
        type="button"
        onClick={() => onSelect(node)}
        className={`cursor-pointer rounded-2xl border-2 px-4 py-3 text-center transition-all duration-200 ${
          isSelected
            ? `${style.activeBg} shadow-md`
            : `${style.chipBg} ${style.chipText} ${style.chipBorder}`
        } ${depth === 0 ? 'min-w-[190px] sm:min-w-[220px]' : 'min-w-[130px] sm:min-w-[148px]'}`}
      >
        <div
          dir="rtl"
          className={`font-arabic arabic-scalable font-bold ${
            depth === 0 ? 'text-2xl' : 'text-xl'
          }`}
        >
          {displayedArabic}
        </div>
        <div
          dir="ltr"
          className={`mt-1 text-xs font-bold ${
            isSelected ? 'text-white/95' : 'text-slate-800 dark:text-slate-100'
          }`}
        >
          {node.labelId}
        </div>
        <div
          dir="rtl"
          className={`font-arabic text-xs ${
            isSelected ? 'text-white/85' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {node.labelAr}
        </div>
      </button>

      {childCount > 0 && (
        <div dir="rtl" className="flex flex-col items-center">
          {/* Vertical stem from parent down to branch rail */}
          <div className="h-5 w-0.5 bg-slate-300 dark:bg-slate-600" />

          {/* RTL non-wrapping children row: children[0] at far right, children[last] at far left */}
          <div
            dir="rtl"
            className="flex flex-nowrap items-start justify-center"
          >
            {children.map((child, idx) => {
              const isFirstRtl = idx === 0;
              const isLastRtl = idx === childCount - 1;
              return (
                <div
                  key={child.id}
                  dir="rtl"
                  className="relative flex shrink-0 flex-col items-center px-2 sm:px-3"
                >
                  {/* Precision horizontal branch connector segment */}
                  {childCount > 1 && (
                    <div
                      className={`
                        absolute top-0 h-0.5 bg-slate-300 dark:bg-slate-600
                        ${
                          isFirstRtl
                            ? 'right-1/2 left-0'
                            : isLastRtl
                              ? 'right-0 left-1/2'
                              : 'inset-x-0'
                        }
                      `}
                    />
                  )}
                  {/* Vertical drop stem into child card */}
                  <div className="h-5 w-0.5 bg-slate-300 dark:bg-slate-600" />

                  <NodeCard
                    node={child}
                    selectedId={selectedId}
                    gundulMode={gundulMode}
                    onSelect={onSelect}
                    depth={depth + 1}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function SyntaxTreeView({ tree }: SyntaxTreeViewProps) {
  const [selectedNode, setSelectedNode] = useState<SyntaxTreeNode>(tree.root);
  const [gundulMode, setGundulMode] = useState(false);

  useEffect(() => {
    setSelectedNode(tree.root);
  }, [tree.id, tree.root]);

  const displayedSelectedArabic = gundulMode
    ? stripTashkeel(selectedNode.arabicText)
    : selectedNode.arabicText;

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <GitBranch className="h-3.5 w-3.5" />
              Pohon I’rab Visual (Syajarah Nahwiyyah)
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50/80 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <MoveLeft className="h-3 w-3" />
              Dibaca Kanan → Kiri
            </span>
          </div>
          <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
            {tree.titleId}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            “{tree.translationId}”
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setGundulMode((v) => !v)}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
              gundulMode
                ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
            title="Sembunyikan harakat pada pohon I’rab"
          >
            {gundulMode ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            {gundulMode ? 'Mode Gundul Aktif' : 'Mode Gundul'}
          </button>

          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <MousePointerClick className="h-3.5 w-3.5 text-indigo-500" />
            Klik node untuk detail
          </span>
        </div>
      </div>

      {/* RTL Tree Canvas with horizontal scroll safety */}
      <div
        dir="rtl"
        className="overflow-x-auto rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-950"
      >
        <div dir="rtl" className="flex min-w-max justify-center mx-auto">
          <NodeCard
            node={tree.root}
            selectedId={selectedNode.id}
            gundulMode={gundulMode}
            onSelect={setSelectedNode}
          />
        </div>
      </div>

      {/* Selected Node Detail Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                IRAB_STYLES[selectedNode.irabCase].dot
              }`}
            />
            <span
              dir="ltr"
              className="text-sm font-bold text-slate-900 dark:text-white"
            >
              {selectedNode.labelId}
            </span>
            <span
              dir="rtl"
              className="font-arabic text-base text-indigo-800 dark:text-indigo-300"
            >
              ({selectedNode.labelAr})
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
            {selectedNode.roleSummary}
          </p>
        </div>
        <div
          dir="rtl"
          className="font-arabic rounded-xl bg-white px-4 py-1.5 text-2xl font-bold text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white"
        >
          {displayedSelectedArabic}
        </div>
      </div>
    </div>
  );
}
