import type {RamadanStatusCard} from '../data/ramadanData';

export type StatusCardThemeId = 'navy' | 'emerald' | 'ivory';

interface CardPalette {
  id: StatusCardThemeId;
  label: string;
  bgTop: string;
  bgBottom: string;
  glow: string;
  frameOuter: string;
  frameInner: string;
  titleColor: string;
  arabicColor: string;
  bodyColor: string;
  mutedColor: string;
  brandColor: string;
  badgeBg: string;
}

export const STATUS_CARD_PALETTES: Record<StatusCardThemeId, CardPalette> = {
  navy: {
    id: 'navy',
    label: 'Duhu da Zinare',
    bgTop: '#061329',
    bgBottom: '#0E244D',
    glow: 'rgba(201, 162, 39, 0.22)',
    frameOuter: '#C9A227',
    frameInner: 'rgba(243, 220, 148, 0.35)',
    titleColor: '#F3DC94',
    arabicColor: '#FBE8A6',
    bodyColor: '#F1F5F9',
    mutedColor: '#C5D2E8',
    brandColor: '#FFFFFF',
    badgeBg: 'rgba(201, 162, 39, 0.16)',
  },
  emerald: {
    id: 'emerald',
    label: 'Kore da Zinare',
    bgTop: '#06231B',
    bgBottom: '#0F4434',
    glow: 'rgba(212, 175, 55, 0.20)',
    frameOuter: '#D4AF37',
    frameInner: 'rgba(246, 227, 161, 0.35)',
    titleColor: '#F5DF96',
    arabicColor: '#FFF0B8',
    bodyColor: '#ECFDF5',
    mutedColor: '#B8E0D2',
    brandColor: '#FFFFFF',
    badgeBg: 'rgba(212, 175, 55, 0.16)',
  },
  ivory: {
    id: 'ivory',
    label: 'Fari na Littafi',
    bgTop: '#FCF9F2',
    bgBottom: '#F1E9D6',
    glow: 'rgba(201, 162, 39, 0.14)',
    frameOuter: '#081732',
    frameInner: 'rgba(140, 109, 35, 0.55)',
    titleColor: '#8C6D23',
    arabicColor: '#081732',
    bodyColor: '#1E293B',
    mutedColor: '#475569',
    brandColor: '#081732',
    badgeBg: 'rgba(8, 23, 50, 0.08)',
  },
};

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRubAlHizb(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  stroke: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4;

  const half = size / 2;
  ctx.strokeRect(-half, -half, size, size);
  ctx.save();
  ctx.rotate(Math.PI / 4);
  ctx.strokeRect(-half, -half, size, size);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, 0, size * 0.24, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, size * 0.08, 0, Math.PI * 2);
  ctx.fillStyle = stroke;
  ctx.fill();
  ctx.restore();
}

export async function renderStatusCardPngBlob(
  card: RamadanStatusCard,
  themeId: StatusCardThemeId,
): Promise<Blob> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts
    }
  }

  const width = 1080;
  const height = 1350;
  const p = STATUS_CARD_PALETTES[themeId];

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, p.bgTop);
  grad.addColorStop(1, p.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Soft golden aura near top center & gentle bottom glow
  const aura = ctx.createRadialGradient(width / 2, 230, 30, width / 2, 230, 460);
  aura.addColorStop(0, p.glow);
  aura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, width, height);

  const bottomAura = ctx.createRadialGradient(width / 2, height - 150, 20, width / 2, height - 150, 400);
  bottomAura.addColorStop(0, p.glow);
  bottomAura.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bottomAura;
  ctx.fillRect(0, 0, width, height);

  // Double frame border
  ctx.strokeStyle = p.frameOuter;
  ctx.lineWidth = 5;
  ctx.strokeRect(42, 42, width - 84, height - 84);
  ctx.strokeStyle = p.frameInner;
  ctx.lineWidth = 2;
  ctx.strokeRect(62, 62, width - 124, height - 124);

  // Subtle corner diamond ornaments
  const cornerCoords = [
    [62, 62],
    [width - 62, 62],
    [62, height - 62],
    [width - 62, height - 62],
  ];
  ctx.fillStyle = p.frameOuter;
  for (const [cx, cy] of cornerCoords) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 11);
    ctx.lineTo(cx + 11, cy);
    ctx.lineTo(cx, cy + 11);
    ctx.lineTo(cx - 11, cy);
    ctx.closePath();
    ctx.fill();
  }

  // Top decorative emblem + Day label
  drawRubAlHizb(ctx, width / 2, 160, 58, p.frameOuter);

  const isOddLastTen = [21, 23, 25, 27, 29].includes(card.day);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = p.titleColor;
  ctx.font = '700 26px "Plus Jakarta Sans", "Noto Sans", system-ui, sans-serif';
  ctx.fillText(
    isOddLastTen
      ? `RAMADAN  ·  DAREN MARA (${card.day} CIKIN 30)`
      : `RAMADAN  ·  KWANA NA ${card.day} CIKIN 30`,
    width / 2,
    252,
  );

  // Theme heading
  ctx.fillStyle = p.brandColor;
  ctx.font = '700 42px "Plus Jakarta Sans", "Noto Sans", system-ui, sans-serif';
  const themeLines = wrapTextLines(ctx, card.theme, width - 210);
  let y = 328;
  for (const line of themeLines) {
    ctx.fillText(line, width / 2, y);
    y += 52;
  }

  // Thin divider
  ctx.strokeStyle = p.frameInner;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, y + 18);
  ctx.lineTo(width / 2 + 120, y + 18);
  ctx.stroke();

  // Arabic Quote (RTL)
  ctx.save();
  ctx.direction = 'rtl';
  ctx.fillStyle = p.arabicColor;
  ctx.font = '600 54px "Amiri", "Traditional Arabic", serif';
  const arLines = wrapTextLines(ctx, card.arabic, width - 200);
  const arLineHeight = 96;
  const haFont = '500 34px "Plus Jakarta Sans", "Noto Sans", system-ui, sans-serif';
  ctx.direction = 'ltr';
  ctx.font = haFont;
  const haLines = wrapTextLines(ctx, `“${card.hausa}”`, width - 210);
  const haLineHeight = 52;

  const contentTotalHeight =
    arLines.length * arLineHeight + 58 + haLines.length * haLineHeight + 48;
  const contentAreaStart = Math.max(y + 62, 680 - contentTotalHeight / 2);

  // Render Arabic lines
  ctx.direction = 'rtl';
  ctx.fillStyle = p.arabicColor;
  ctx.font = '600 54px "Amiri", "Traditional Arabic", serif';
  let cy = contentAreaStart + 36;
  for (const line of arLines) {
    ctx.fillText(line, width / 2, cy);
    cy += arLineHeight;
  }
  ctx.restore();

  // Small center ornament
  ctx.strokeStyle = p.frameOuter;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 80, cy - 10);
  ctx.lineTo(width / 2 - 18, cy - 10);
  ctx.moveTo(width / 2 + 18, cy - 10);
  ctx.lineTo(width / 2 + 80, cy - 10);
  ctx.stroke();
  ctx.fillStyle = p.frameOuter;
  ctx.beginPath();
  ctx.moveTo(width / 2, cy - 20);
  ctx.lineTo(width / 2 + 10, cy - 10);
  ctx.lineTo(width / 2, cy);
  ctx.lineTo(width / 2 - 10, cy - 10);
  ctx.closePath();
  ctx.fill();

  // Hausa translation
  cy += 52;
  ctx.fillStyle = p.bodyColor;
  ctx.font = haFont;
  for (const line of haLines) {
    ctx.fillText(line, width / 2, cy);
    cy += haLineHeight;
  }

  // Source line
  cy += 22;
  ctx.fillStyle = p.titleColor;
  ctx.font = '600 25px "Plus Jakarta Sans", "Noto Sans", system-ui, sans-serif';
  ctx.fillText(`— ${card.source}`, width / 2, cy);

  // Bottom Brand Plaque (clean name only — no download link!)
  const plaqueY = height - 178;
  const plaqueH = 82;
  ctx.fillStyle = p.badgeBg;
  ctx.fillRect(220, plaqueY, width - 440, plaqueH);
  ctx.strokeStyle = p.frameInner;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(220, plaqueY, width - 440, plaqueH);

  ctx.fillStyle = p.brandColor;
  ctx.font = '700 34px "Plus Jakarta Sans", "Noto Sans", system-ui, sans-serif';
  ctx.fillText('Ɗalibin Sunnah', width / 2, plaqueY + plaqueH / 2 + 1);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to create PNG blob'));
    }, 'image/png');
  });
}

export async function downloadOrShareStatusCard(
  card: RamadanStatusCard,
  themeId: StatusCardThemeId,
  mode: 'download' | 'share',
): Promise<'shared' | 'downloaded'> {
  const blob = await renderStatusCardPngBlob(card, themeId);
  const filename = `Dalibin-Sunnah-Ramadan-Kwana-${card.day}.png`;
  const file = new File([blob], filename, {type: 'image/png'});

  if (
    mode === 'share' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({files: [file]})
  ) {
    await navigator.share({
      title: `Ramadan · Kwana na ${card.day} — ${card.theme}`,
      text: `${card.theme}\n\n${card.arabic}\n\n«${card.hausa}»\n— ${card.source}\n\nDaga Manhajar Ɗalibin Sunnah`,
      files: [file],
    });
    return 'shared';
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return 'downloaded';
}
