/**
 * A shape is a flat list of grain positions: x runs 0..1 across the shape and
 * y uses the same unit, so y goes from 0 to `aspect` (height / width).
 */
export interface Shape {
  points: Float32Array;
  aspect: number;
}

/** Deterministic PRNG, so a shape looks the same on every visit. */
const prng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * Order grains in vertical strips. Grain i then sits in roughly the same place
 * in every shape, so a morph reads as sand sweeping across, not as static.
 */
const order = (pts: Float32Array): Float32Array => {
  const n = pts.length / 2;
  const key = new Float64Array(n);
  const rnd = prng(3);
  // The jitter blurs the strip edges, otherwise a morph breaks into square chunks.
  for (let i = 0; i < n; i++) {
    key[i] = Math.floor((pts[i * 2] + (rnd() + rnd() - 1) * 0.05) * 48) * 16 + pts[i * 2 + 1] + (rnd() + rnd() - 1) * 0.12;
  }
  const idx = Uint32Array.from({ length: n }, (_, i) => i).sort((a, b) => key[a] - key[b]);
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    out[i * 2] = pts[idx[i] * 2];
    out[i * 2 + 1] = pts[idx[i] * 2 + 1];
  }
  return out;
};

const GRID = 2048;

/** Portraits are pre-computed stipples: sorted grid cells, stored as varint deltas. */
export const loadStipple = async (url: string, aspect: number): Promise<Shape> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sand shape ${url}: ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  const pts: number[] = [];
  let cell = 0;
  let value = 0;
  let shift = 0;
  for (const b of bytes) {
    value |= (b & 127) << shift;
    if (b & 128) {
      shift += 7;
    } else {
      cell += value;
      pts.push((cell % GRID) / GRID, Math.floor(cell / GRID) / GRID);
      value = 0;
      shift = 0;
    }
  }
  return { points: order(Float32Array.from(pts)), aspect };
};

/** Scatter `count` grains evenly over the dark pixels of a canvas. */
const fromCanvas = (canvas: HTMLCanvasElement, count: number, seed: number): Float32Array => {
  const { width: w, height: h } = canvas;
  const px = canvas.getContext("2d")!.getImageData(0, 0, w, h).data;
  const cells: number[] = [];
  for (let i = 0; i < w * h; i++) if (px[i * 4] < 128) cells.push(i);
  const rnd = prng(seed);
  const pts = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const c = cells[Math.floor(((i + rnd()) / count) * cells.length)] ?? 0;
    pts[i * 2] = ((c % w) + rnd()) / w;
    pts[i * 2 + 1] = (Math.floor(c / w) + rnd()) / w;
  }
  return pts;
};

const sheet = (w: number, h: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#000";
  return { canvas, ctx };
};

export const imageShape = async (url: string, count: number): Promise<Shape> => {
  const img = new Image();
  img.src = url;
  await img.decode();
  const { canvas, ctx } = sheet(img.width * 2, img.height * 2);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return { points: order(fromCanvas(canvas, count, 11)), aspect: canvas.height / canvas.width };
};

/**
 * Two lines of type in a box of the given aspect. `scale` sets how much of the
 * box width the type fills; `spill` is the share of grains that miss the
 * letters and settle as a low dune along the bottom edge, `dune` times as high.
 */
export const textShape = async (
  lines: string[],
  count: number,
  { aspect, scale, spill = 0, dune = 1, font }: { aspect: number; scale: number; spill?: number; dune?: number; font: string },
): Promise<Shape> => {
  // "expanded" is the wide end of the font's width axis.
  await document.fonts.load(`700 expanded 100px ${font}`);
  const W = 1200;
  const { canvas, ctx } = sheet(W, Math.round(W * aspect));
  ctx.font = `700 expanded 100px ${font}`;
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const size = Math.min((100 * W * scale) / widest, (canvas.height * 0.92) / (lines.length * 0.9));
  ctx.font = `700 expanded ${size}px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lead = size * 0.86;
  lines.forEach((l, i) =>
    ctx.fillText(l, W / 2, canvas.height / 2 + (i - (lines.length - 1) / 2) * lead),
  );

  const fallen = Math.floor(count * spill);
  const text = fromCanvas(canvas, count - fallen, 23);
  const pts = new Float32Array(count * 2);
  pts.set(text);
  const rnd = prng(5);
  for (let i = count - fallen; i < count; i++) {
    const x = rnd();
    const crest = dune * 0.15 * Math.exp(-(((x - 0.5) / 0.17) ** 2)) + 0.014 * Math.sin(x * 19) + 0.03;
    // Wider than any window, with a ragged lower edge instead of a ruled one.
    pts[i * 2] = x * 2.4 - 0.7;
    pts[i * 2 + 1] = aspect * (1 - crest * Math.sqrt(rnd()) + 0.05 * rnd() ** 3);
  }
  return { points: order(pts), aspect };
};

/** A recorded voice, as the bars of a waveform. */
export const waveShape = (count: number, bars: number, aspect: number): Shape => {
  const rnd = prng(41);
  const tall = Array.from({ length: bars }, (_, i) => {
    const x = i / (bars - 1);
    const phrase = Math.abs(Math.sin(x * 11.5)) ** 0.7 * (0.55 + 0.45 * Math.sin(x * 37 + 1));
    return (0.05 + 0.95 * Math.abs(phrase) * (0.5 + 0.5 * rnd())) * Math.sin(Math.PI * (0.06 + 0.88 * x)) ** 0.6;
  });
  const total = tall.reduce((a, b) => a + b, 0);
  const pts = new Float32Array(count * 2);
  let i = 0;
  let sum = 0;
  tall.forEach((h, b) => {
    sum += h;
    const end = b === bars - 1 ? count : Math.round((sum / total) * count);
    for (; i < end; i++) {
      pts[i * 2] = (b + 0.22 + rnd() * 0.56) / bars;
      pts[i * 2 + 1] = aspect * (0.5 + (rnd() - 0.5) * h);
    }
  });
  return { points: order(pts), aspect };
};
