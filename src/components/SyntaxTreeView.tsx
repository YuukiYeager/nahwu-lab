import { useState } from 'react';
import { GitBranch, MousePointerClick } from 'lucide-react';
import type { SyntaxTreeExample, SyntaxTreeNode } from '../types/nahwu';
import { IRAB_STYLES } from '../utils/arabic';

interface SyntaxTreeViewProps {
  tree: SyntaxTreeExample;
}

function NodeCard({
  node,
  selectedId,
  onSelect,
  depth = 0,
}: {
  node: SyntaxTreeNode;
  selectedId: string;
  onSelect: (n: SyntaxTreeNode) => void;
  depth?: number;
}) {
  const style = IRAB_STYLES[node.irabCase];
  const isSelected = node.id === selectedId;

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => onSelect(node)}
        className={`cursor-pointer rounded-2xl border-2 px-4 py-3 text-center transition-all duration-200 ${
          isSelected
            ? `${style.activeBg} shadow-md`
            : `${style.chipBg} ${style.chipText} ${style.chipBorder}`
        } ${depth === 0 ? 'min-w-[220px]' : 'min-w-[140px]'}`}
      >
        <div
          dir="rtl"
          className={`font-arabic font-bold ${
            depth === 0 ? 'text-2xl' : 'text-xl'
          }`}
        >
          {node.arabicText}
        </div>
        <div
          className={`mt-1 text-xs font-bold ${
            isSelected ? 'text-white/95' : 'text-slate-800'
          }`}
        >
          {node.labelId}
        </div>
        <div
          dir="rtl"
          className={`font-arabic text-xs ${
            isSelected ? 'text-white/85' : 'text-slate-600'
          }`}
        >
          {node.labelAr}
        </div>
      </button>

      {node.children && node.children.length > 0 && (
        <div className="flex flex-col items-center">
          {/* Vertical connector stem */}
          <div className="h-5 w-0.5 bg-slate-300" />
          {/* Children row */}
          <div className="relative flex flex-wrap justify-center gap-4 border-t-2 border-slate-200 pt-4">
            {node.children.map((child) => (
              <NodeCard
                key={child.id}
                node={child}
                selectedId={selectedId}
                onSelect={onSelect}
                depth={depth + 1}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SyntaxTreeView({ tree }: SyntaxTreeViewProps) {
  const [selectedNode, setSelectedNode] = useState<SyntaxTreeNode>(tree.root);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
            <GitBranch className="h-3.5 w-3.5" />
            Pohon I’rab Visual (Syajarah Nahwiyyah)
          </span>
          <h3 className="mt-1.5 text-base font-bold text-slate-900">
            {tree.titleId}
          </h3>
          <p className="text-xs text-slate-500">“{tree.translationId}”</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
          <MousePointerClick className="h-3.5 w-3.5 text-indigo-500" />
          Klik node pohon untuk detail
        </span>
      </div>

      {/* Tree Canvas */}
      <div className="overflow-x-auto rounded-2xl border border-stone-200/80 bg-[#FAF9F6] p-6">
        <div className="flex justify-center">
          <NodeCard
            node={tree.root}
            selectedId={selectedNode.id}
            onSelect={setSelectedNode}
          />
        </div>
      </div>

      {/* Selected Node Detail Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                IRAB_STYLES[selectedNode.irabCase].dot
              }`}
            />
            <span className="text-sm font-bold text-slate-900">
              {selectedNode.labelId}
            </span>
            <span dir="rtl" className="font-arabic text-base text-indigo-800">
              ({selectedNode.labelAr})
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-700">
            {selectedNode.roleSummary}
          </p>
        </div>
        <div
          dir="rtl"
          className="font-arabic rounded-xl bg-white px-4 py-1.5 text-2xl font-bold text-slate-900 shadow-xs"
        >
          {selectedNode.arabicText}
        </div>
      </div>
    </div>
  );
}
