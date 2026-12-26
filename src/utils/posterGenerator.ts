export interface PosterBlock {
  label: string;
  value: string;
  arabic?: boolean;
  accent?: string;
}

export interface PosterPayload {
  badge: string;
  title: string;
  arabicHero: string;
  subtitle?: string;
  blocks: PosterBlock[];
  footerCitation: string;
}

export type PosterFormat = 'story' | 'feed';
export type PosterTheme = 'parchment' | 'midnight';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function renderPosterDataUrl(
  payload: PosterPayload,
  format: PosterFormat,
  theme: PosterTheme
): string {
  const W = 1080;
  const H = format === 'story' ? 1920 : 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const palette =
    theme === 'parchment'
      ? {
          bgTop: '#FAF9F6',
          bgBot: '#F0EDE5',
          frame: '#D6D3D1',
          accent: '#4F46E5',
          gold: '#D97706',
          text: '#0F172A',
          muted: '#475569',
          card: '#FFFFFF',
          cardBorder: '#E7E5E4',
          badgeBg: '#EEF2FF',
          badgeText: '#3730A3',
          heroBg: '#EEF2FF',
          heroText: '#1E1B4B',
        }
      : {
          bgTop: '#0B1120',
          bgBot: '#1E1B4B',
          frame: '#334155',
          accent: '#818CF8',
          gold: '#FBBF24',
          text: '#F8FAFC',
          muted: '#CBD5E1',
          card: 'rgba(15, 23, 42, 0.85)',
          cardBorder: '#334155',
          badgeBg: 'rgba(99, 102, 241, 0.25)',
          badgeText: '#C7D2FE',
          heroBg: 'rgba(30, 41, 59, 0.9)',
          heroText: '#FFFFFF',
        };

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, palette.bgTop);
  grad.addColorStop(1, palette.bgBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative outer frame
  ctx.strokeStyle = palette.frame;
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 36);
  ctx.stroke();

  ctx.strokeStyle = palette.gold;
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 60, 60, W - 120, H - 120, 28);
  ctx.stroke();

  // Brand top bar
  let y = format === 'story' ? 140 : 118;
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.gold;
  ctx.font = 'bold 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('NAHWU LAB  •  مختبر النحو', W / 2, y);

  // Badge pill
  y += 52;
  ctx.font = 'bold 22px "Plus Jakarta Sans", system-ui, sans-serif';
  const badgeW = Math.min(820, ctx.measureText(payload.badge).width + 64);
  ctx.fillStyle = palette.badgeBg;
  drawRoundedRect(ctx, W / 2 - badgeW / 2, y - 30, badgeW, 46, 23);
  ctx.fill();
  ctx.fillStyle = palette.badgeText;
  ctx.fillText(payload.badge, W / 2, y + 1);

  // Title
  y += 72;
  ctx.fillStyle = palette.text;
  ctx.font = '800 40px "Plus Jakarta Sans", system-ui, sans-serif';
  const titleLines = wrapLines(ctx, payload.title, W - 180, 2);
  for (const line of titleLines) {
    ctx.fillText(line, W / 2, y);
    y += 52;
  }

  // Arabic Hero Box
  y += 20;
  ctx.direction = 'rtl';
  ctx.font = 'bold 54px Amiri, "Scheherazade New", serif';
  const arLines = wrapLines(ctx, payload.arabicHero, W - 210, 4);
  const heroBoxH = Math.max(170, arLines.length * 88 + 64);
  ctx.fillStyle = palette.heroBg;
  drawRoundedRect(ctx, 96, y, W - 192, heroBoxH, 28);
  ctx.fill();
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = palette.heroText;
  let arY = y + (heroBoxH - (arLines.length - 1) * 84) / 2 + 16;
  for (const al of arLines) {
    ctx.fillText(al, W / 2, arY);
    arY += 84;
  }
  y += heroBoxH + 34;

  // Subtitle
  if (payload.subtitle) {
    ctx.direction = 'ltr';
    ctx.fillStyle = palette.muted;
    ctx.font = 'italic 26px "Plus Jakarta Sans", system-ui, sans-serif';
    const subLines = wrapLines(ctx, payload.subtitle, W - 200, 2);
    for (const sl of subLines) {
      ctx.fillText(sl, W / 2, y);
      y += 38;
    }
    y += 18;
  }

  // Info Blocks
  const maxBottom = H - 180;
  const blockCount = Math.min(payload.blocks.length, format === 'story' ? 5 : 4);
  for (let i = 0; i < blockCount; i++) {
    const blk = payload.blocks[i];
    if (y > maxBottom - 90) break;

    ctx.direction = blk.arabic ? 'rtl' : 'ltr';
    ctx.font = blk.arabic
      ? 'bold 34px Amiri, serif'
      : '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    const valLines = wrapLines(ctx, blk.value, W - 240, 3);
    const lineH = blk.arabic ? 50 : 34;
    const cardH = 56 + valLines.length * lineH + 26;

    ctx.fillStyle = palette.card;
    drawRoundedRect(ctx, 96, y, W - 192, cardH, 22);
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Accent strip
    ctx.fillStyle = blk.accent ?? palette.accent;
    drawRoundedRect(ctx, 96, y + 18, 8, cardH - 36, 4);
    ctx.fill();

    // Label
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    ctx.fillStyle = blk.accent ?? palette.accent;
    ctx.font = '800 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(blk.label.toUpperCase(), 130, y + 38);

    // Value
    ctx.direction = blk.arabic ? 'rtl' : 'ltr';
    ctx.textAlign = blk.arabic ? 'right' : 'left';
    ctx.fillStyle = palette.text;
    ctx.font = blk.arabic
      ? 'bold 34px Amiri, serif'
      : '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    let vy = y + 76;
    for (const vl of valLines) {
      ctx.fillText(vl, blk.arabic ? W - 130 : 130, vy);
      vy += lineH;
    }

    y += cardH + 20;
  }

  // Footer
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.muted;
  ctx.font = '600 21px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(payload.footerCitation, W / 2, H - 118);

  ctx.fillStyle = palette.accent;
  ctx.font = 'bold 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('nahwu-lab.pages.dev  •  Ensiklopedia Nahwu Interaktif', W / 2, H - 84);

  return canvas.toDataURL('image/png');
}
