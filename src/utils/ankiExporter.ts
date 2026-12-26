import type { NahwuModule } from '../types/nahwu';

export interface AnkiCardRow {
  frontHtml: string;
  backHtml: string;
  tags: string;
}

function escapeField(str: string): string {
  return str.replace(/\t/g, ' ').replace(/\r?\n/g, '<br/>').trim();
}

function triggerDownload(content: string, filename: string): void {
  const blob = new Blob([`\uFEFF${content}`], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportFlashcardsToAnkiTsv(cards: AnkiCardRow[], filename: string): number {
  const headers = [
    '#separator:tab',
    '#html:true',
    '#tags column:3',
  ];
  const lines = cards.map(
    (c) => `${escapeField(c.frontHtml)}\t${escapeField(c.backHtml)}\t${c.tags.trim()}`
  );
  triggerDownload([...headers, ...lines].join('\n'), filename);
  return cards.length;
}

export function exportModuleToAnkiTsv(mod: NahwuModule): number {
  const baseTag = `nahwu-lab::level${mod.level} nahwu-lab::${mod.id}`;
  const cards: AnkiCardRow[] = [
    {
      frontHtml: `<div style="font-size:12px;color:#4f46e5;font-weight:bold;">Matan Kunci • ${mod.titleId}</div><div dir="rtl" style="font-size:26px;font-family:Amiri,serif;margin-top:8px;">${mod.keyMatanAr}</div>`,
      backHtml: `<b>${mod.keyMatanTranslationId}</b><br/><br/><i>${mod.keyMatanSource.bookTitleId} (${mod.keyMatanSource.pageLabel})</i>`,
      tags: `${baseTag} nahwu-lab::matan`,
    },
  ];

  for (const concept of mod.concepts) {
    cards.push({
      frontHtml: `<div style="font-size:11px;color:#64748b;">Bab ${mod.level}.${mod.order} — ${mod.titleId}</div><div style="font-size:17px;font-weight:bold;margin-top:6px;">${concept.titleId}</div><div dir="rtl" style="font-size:20px;font-family:Amiri,serif;color:#312e81;">${concept.titleAr}</div>`,
      backHtml: `${concept.summaryId}<br/><br/>${concept.bullets
        .slice(0, 4)
        .map((b) => `• <b>${b.termId}</b>: <span dir="rtl">${b.exampleAr}</span> — ${b.detailId}`)
        .join('<br/>')}`,
      tags: `${baseTag} nahwu-lab::kaidah`,
    });
  }

  for (const q of mod.quiz) {
    const correct = q.options[q.correctIndex] ?? '';
    cards.push({
      frontHtml: `<div>${q.questionId}${q.arabicSnippet ? `<div dir="rtl" style="font-size:24px;font-family:Amiri,serif;margin-top:8px;">${q.arabicSnippet}</div>` : ''}</div>`,
      backHtml: `<b>Jawaban:</b> ${correct}<br/><br/>${q.explanationId}`,
      tags: `${baseTag} nahwu-lab::kuis`,
    });
  }

  return exportFlashcardsToAnkiTsv(cards, `nahwu-lab-${mod.id}-anki.txt`);
}
