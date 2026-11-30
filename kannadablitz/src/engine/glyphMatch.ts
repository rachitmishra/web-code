import type { ForgeTile } from "./wordForge";

const GRID = 64;

/** Render a glyph centered onto a square canvas context, sized to ~70% of the board. */
export function drawCenteredGlyph(
  ctx: CanvasRenderingContext2D,
  glyph: string,
  size: number,
  font: string,
) {
  let px = size * 0.62;
  ctx.font = `600 ${px}px ${font}`;
  let m = ctx.measureText(glyph);
  const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const scale = Math.min((size * 0.7) / Math.max(1, w), (size * 0.7) / Math.max(1, h));
  px *= scale;
  ctx.font = `600 ${px}px ${font}`;
  m = ctx.measureText(glyph);
  const x = size / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
  const y = size / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  return {
    x,
    y,
    px,
    box: {
      left: x - m.actualBoundingBoxLeft,
      right: x + m.actualBoundingBoxRight,
      top: y - m.actualBoundingBoxAscent,
      bottom: y + m.actualBoundingBoxDescent,
    },
  };
}

/** Downsample a canvas into a binary 64x64 ink mask, normalized to its bounding box if requested. */
export function rasterizeMask(canvas: HTMLCanvasElement, normalizeBounds = false): Uint8Array {
  const small = document.createElement("canvas");
  small.width = GRID;
  small.height = GRID;
  const sctx = small.getContext("2d");
  if (!sctx) return new Uint8Array(GRID * GRID);

  if (!normalizeBounds) {
    sctx.drawImage(canvas, 0, 0, GRID, GRID);
  } else {
    // First pass: find bounding box of drawn ink so slightly off-center drawings still match well
    const probe = document.createElement("canvas");
    probe.width = GRID;
    probe.height = GRID;
    const pctx = probe.getContext("2d");
    if (!pctx) return new Uint8Array(GRID * GRID);
    pctx.drawImage(canvas, 0, 0, GRID, GRID);
    const pdata = pctx.getImageData(0, 0, GRID, GRID).data;
    let minX = GRID, minY = GRID, maxX = -1, maxY = -1;
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (pdata[(y * GRID + x) * 4 + 3] > 35) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return new Uint8Array(GRID * GRID);
    const bw = Math.max(1, maxX - minX + 1);
    const bh = Math.max(1, maxY - minY + 1);
    const targetSpan = GRID * 0.72;
    const scale = Math.min(targetSpan / bw, targetSpan / bh);
    const dw = bw * scale;
    const dh = bh * scale;
    const dx = (GRID - dw) / 2;
    const dy = (GRID - dh) / 2;
    sctx.drawImage(probe, minX, minY, bw, bh, dx, dy, dw, dh);
  }

  const data = sctx.getImageData(0, 0, GRID, GRID).data;
  const out = new Uint8Array(GRID * GRID);
  for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + 3] > 35 ? 1 : 0;
  return out;
}

function dilateMask(src: Uint8Array, r: number): Uint8Array {
  const out = new Uint8Array(src.length);
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (!src[y * GRID + x]) continue;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < GRID && ny < GRID) out[ny * GRID + nx] = 1;
        }
      }
    }
  }
  return out;
}

/** F1 overlap score (0..1) between two 64x64 binary masks with tolerance radius. */
export function scoreMaskOverlap(target: Uint8Array, ink: Uint8Array, radius = 2): number {
  const tD = dilateMask(target, radius);
  const iD = dilateMask(ink, radius);
  let t = 0;
  let i = 0;
  let hitT = 0;
  let hitI = 0;
  for (let k = 0; k < target.length; k++) {
    if (target[k]) {
      t++;
      if (iD[k]) hitT++;
    }
    if (ink[k]) {
      i++;
      if (tD[k]) hitI++;
    }
  }
  if (!t || !i) return 0;
  const recall = hitT / t;
  const precision = hitI / i;
  return (2 * recall * precision) / (recall + precision || 1);
}

export interface GlyphMatchCandidate {
  tile: ForgeTile;
  /** The rendered glyph that matched (either tile.text or a fused consonant+vowel syllable) */
  glyph: string;
  score: number;
  /** True when the matched glyph was a fused syllable (e.g. previous consonant + this vowel) */
  fusedSyllable?: boolean;
}

/**
 * Compare a learner's drawn ink canvas against a set of candidate letters/vowels
 * (and optional fused consonant+vowel syllables) and return the top matches ranked by similarity.
 */
export function recognizeDrawnGlyph(
  inkCanvas: HTMLCanvasElement,
  candidates: { tile: ForgeTile; glyph: string; fusedSyllable?: boolean }[],
  font: string,
  limit = 4,
): GlyphMatchCandidate[] {
  const inkMask = rasterizeMask(inkCanvas, true);
  let inkPixels = 0;
  for (let i = 0; i < inkMask.length; i++) inkPixels += inkMask[i];
  if (inkPixels < 6) return [];

  const refCanvas = document.createElement("canvas");
  refCanvas.width = 160;
  refCanvas.height = 160;
  const rctx = refCanvas.getContext("2d");
  if (!rctx) return [];

  const scored: GlyphMatchCandidate[] = [];
  for (const cand of candidates) {
    rctx.clearRect(0, 0, 160, 160);
    const d = drawCenteredGlyph(rctx, cand.glyph, 160, font);
    rctx.fillStyle = "#000";
    rctx.fillText(cand.glyph, d.x, d.y);
    const targetMask = rasterizeMask(refCanvas, true);
    const score = scoreMaskOverlap(targetMask, inkMask, 3);
    scored.push({
      tile: cand.tile,
      glyph: cand.glyph,
      score,
      fusedSyllable: cand.fusedSyllable,
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}
