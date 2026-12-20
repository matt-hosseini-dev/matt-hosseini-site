"use client";

import { useEffect, useRef } from "react";

/**
 * The portrait as a grid of pixels on an ink panel. The photo is sampled in the browser and
 * the blue studio backdrop is dropped. Every pixel has two colours: its own, and a shade of
 * the site's yellow picked by its brightness.
 * - At rest the portrait is in the photo's own colours.
 * - First time in view: rows type in from the left at their own pace, in yellow first,
 *   with the photo's own colours following a moment later.
 * - Pointer: pixels around the cursor turn yellow and linger as a soft trail. Pixels stay
 *   where they are.
 * - Click or tap: a ripple runs through the whole portrait from that point.
 * The grid is rebuilt to fit the box, so pixels stay crisp and whole at any size.
 * With reduced motion the portrait is drawn once and stays still.
 */

const MAX_COLS = 120;
const MIN_COLS = 56;
const MIN_CELL = 6; // device pixels per cell before the grid gets coarser
const ASPECT = 1.25; // rows per column (4:5 box)
const ZOOM = 1.3; // crop in on the head so the face gets more pixels
const FOCUS_X = 0.505; // horizontal centre of the face in the photo, 0..1
const TOP = 0.045; // where the crop starts, as a share of the photo height
const SUB = 3; // samples per cell side, averaged
// brightness -> shade of the brand yellow
const BRAND: [number, [number, number, number]][] = [
  [0, [38, 40, 22]],
  [0.5, [199, 155, 23]],
  [0.8, [244, 194, 27]],
  [1, [253, 238, 176]],
];
const REACH = 0.085; // hover reach, as a share of the grid width
const TRAIL = 0.012; // how much of the reveal fades per frame
const WAVE_SPEED = 0.9; // grid widths per second
const WAVE_BAND = 0.065; // ripple thickness, as a share of the grid width
const WAVE_REACH = 1.6; // grid widths a ripple travels before it is gone

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function brand(l: number): [number, number, number] {
  for (let s = 1; s < BRAND.length; s++) {
    if (l <= BRAND[s][0]) {
      const [a, ca] = BRAND[s - 1];
      const [b, cb] = BRAND[s];
      const t = (l - a) / (b - a);
      return [0, 1, 2].map((j) => Math.round(ca[j] + (cb[j] - ca[j]) * t)) as [number, number, number];
    }
  }
  return BRAND[BRAND.length - 1][1];
}

type Grid = {
  cols: number;
  rows: number;
  on: Uint8Array; // 1 where the person is, 0 where the backdrop was
  real: Uint8Array; // rgb per cell, the photo's own colours
  tint: Uint8Array; // rgb per cell, brand yellow by brightness
  realCss: string[];
  tintCss: string[];
  noise: Float32Array; // roughens the edge of the hover reveal
  at: Float32Array; // seconds into the intro at which the cell appears
  e: Float32Array; // how much of the yellow shows, 0..1
  w: Float32Array; // ripple push, 0..1
  vx: Float32Array;
  vy: Float32Array;
};

function build(img: HTMLImageElement, cols: number): Grid {
  const rows = Math.round(cols * ASPECT);
  const n = cols * rows;
  const w = cols * SUB;
  const h = rows * SUB;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  // the 4:5 window of the photo, zoomed in on the head
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (sw / sh > 1 / ASPECT) sw = sh / ASPECT;
  else sh = sw * ASPECT;
  sw /= ZOOM;
  sh /= ZOOM;
  const sx = Math.max(0, Math.min(img.naturalWidth - sw, img.naturalWidth * FOCUS_X - sw / 2));
  const sy = img.naturalHeight * TOP;
  g.imageSmoothingQuality = "high";
  g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data;

  const grid: Grid = {
    cols,
    rows,
    on: new Uint8Array(n),
    real: new Uint8Array(n * 3),
    tint: new Uint8Array(n * 3),
    realCss: new Array(n).fill(""),
    tintCss: new Array(n).fill(""),
    noise: new Float32Array(n),
    at: new Float32Array(n),
    e: new Float32Array(n),
    w: new Float32Array(n),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
  };
  // a little more contrast, then snap to 18 steps per channel for the pixel-art look
  const snap = (v: number) => Math.round(Math.max(0, Math.min(255, (v - 128) * 1.12 + 132)) / 15) * 15;
  for (let cy = 0; cy < rows; cy++) {
    // each row types in at its own moment and its own speed
    const start = Math.random() * 0.7;
    const dur = 0.45 + Math.random() * 0.55;
    for (let cx = 0; cx < cols; cx++) {
      const i = cy * cols + cx;
      grid.noise[i] = Math.random() * 0.3 - 0.15;
      grid.at[i] = start + (cx / cols) * dur;
      let kept = 0;
      let sr = 0;
      let sg = 0;
      let sb = 0;
      for (let y = 0; y < SUB; y++) {
        for (let x = 0; x < SUB; x++) {
          const p = ((cy * SUB + y) * w + cx * SUB + x) * 4;
          const r = d[p];
          const gr = d[p + 1];
          const b = d[p + 2];
          if (b > 110 && b > r * 1.35 && b > gr * 1.12) continue; // backdrop blue
          sr += r;
          sg += gr;
          sb += b;
          kept++;
        }
      }
      if (kept < (SUB * SUB) / 2) continue;
      grid.on[i] = 1;
      const r = snap(sr / kept);
      const gr = snap(sg / kept);
      const b = snap(sb / kept);
      const t = brand(clamp(((0.2126 * r + 0.7152 * gr + 0.0722 * b) / 255) * 1.08));
      grid.real.set([r, gr, b], i * 3);
      grid.tint.set(t, i * 3);
      grid.realCss[i] = `rgb(${r},${gr},${b})`;
      grid.tintCss[i] = `rgb(${t[0]},${t[1]},${t[2]})`;
    }
  }
  return grid;
}

export function Photo({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let img: HTMLImageElement | null = null;
    let grid: Grid | null = null;
    let xs = new Int32Array(0); // left edge of each column, in device pixels
    let ys = new Int32Array(0);
    let gap = 1;
    let waves: { x: number; y: number; t: number }[] = [];
    let intro = still ? -1 : 0; // 0 waiting to come into view, >0 start time, -1 done
    let raf = 0;
    let dead = false;

    const draw = (now: number) => {
      raf = 0;
      if (!grid || dead) return;
      // "rest" is what the portrait shows when left alone, "lit" is what the pointer brings out
      const { cols, rows, on, real: rest, tint: lit, realCss: restCss, tintCss: litCss, at, e, w, vx, vy } = grid;
      const cw = canvas.width / cols;

      for (const wv of waves) {
        const r = ((now - wv.t) / 1000) * WAVE_SPEED * cols;
        const band = WAVE_BAND * cols;
        const fade = Math.max(0, 1 - r / (WAVE_REACH * cols));
        for (let cy = 0; cy < rows; cy++) {
          for (let cx = 0; cx < cols; cx++) {
            const dx = cx + 0.5 - wv.x;
            const dy = cy + 0.5 - wv.y;
            const dist = Math.hypot(dx, dy);
            const k = (1 - Math.abs(dist - r) / band) * fade;
            if (k <= 0) continue;
            const i = cy * cols + cx;
            if (k > w[i]) {
              w[i] = k;
              vx[i] = dx / (dist || 1);
              vy[i] = dy / (dist || 1);
            }
            if (k > e[i]) e[i] = k;
          }
        }
      }
      waves = waves.filter((wv) => (now - wv.t) / 1000 < WAVE_REACH / WAVE_SPEED);

      const t = intro > 0 ? (now - intro) / 1000 : 0;
      if (intro > 0 && t > 2.4) intro = -1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let busy = waves.length > 0 || intro > 0;
      if (intro !== 0) {
        for (let cy = 0; cy < rows; cy++) {
          const y0 = ys[cy];
          const ch = ys[cy + 1] - y0 - gap;
          for (let cx = 0; cx < cols; cx++) {
            const i = cy * cols + cx;
            if (!on[i]) continue;
            // 0 = the photo's own colour, 1 = brand yellow
            let m = e[i] <= 0.15 ? 0 : e[i] >= 0.6 ? 1 : (e[i] - 0.15) / 0.45;
            if (intro > 0) {
              const a = t - at[i];
              if (a < 0) continue; // not typed in yet
              m = Math.max(m, 1 - clamp((a - 0.45) / 0.45));
            }
            if (m <= 0) ctx.fillStyle = restCss[i];
            else if (m >= 1) ctx.fillStyle = litCss[i];
            else {
              const o = i * 3;
              const mix = (j: number) => Math.round(rest[o + j] + (lit[o + j] - rest[o + j]) * m);
              ctx.fillStyle = `rgb(${mix(0)},${mix(1)},${mix(2)})`;
            }
            const x0 = xs[cx];
            const cwi = xs[cx + 1] - x0 - gap;
            const k = w[i];
            if (k > 0) {
              // ripple: the pixel grows and leans away from the click
              const grow = cw * 0.4 * k;
              ctx.fillRect(
                x0 + vx[i] * k * cw * 0.9 - grow / 2,
                y0 + vy[i] * k * cw * 0.9 - grow / 2,
                cwi + grow,
                ch + grow,
              );
              w[i] = k * 0.9 < 0.012 ? 0 : k * 0.9;
              busy = true;
            } else ctx.fillRect(x0, y0, cwi, ch);
            if (e[i] > 0) {
              e[i] = Math.max(0, e[i] - TRAIL);
              busy = true;
            }
          }
        }
      }
      if (busy) kick();
    };
    const kick = () => {
      if (!raf && !dead) raf = requestAnimationFrame(draw);
    };

    const fit = () => {
      if (!img) return;
      const dpr = window.devicePixelRatio || 1;
      const r = canvas.getBoundingClientRect();
      if (r.width < 1) return;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      const cols = Math.max(MIN_COLS, Math.min(MAX_COLS, Math.floor(canvas.width / MIN_CELL)));
      if (!grid || grid.cols !== cols) {
        grid = build(img, cols);
        waves = [];
      }
      // whole-pixel edges that add up to the full box: no blur, no cropping, no empty margin
      xs = Int32Array.from({ length: cols + 1 }, (_, i) => Math.round((i * canvas.width) / cols));
      ys = Int32Array.from({ length: grid.rows + 1 }, (_, i) => Math.round((i * canvas.height) / grid!.rows));
      const cell = canvas.width / cols;
      gap = cell >= 5 ? Math.max(1, Math.round(cell * 0.14)) : 1;
      kick();
    };

    const toCell = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((ev.clientX - r.left) / r.width) * grid!.cols,
        y: ((ev.clientY - r.top) / r.height) * grid!.rows,
      };
    };
    const move = (ev: PointerEvent) => {
      if (!grid || intro === 0) return;
      const { cols, rows, e, noise } = grid;
      const p = toCell(ev);
      const reach = REACH * cols;
      const x0 = Math.max(0, Math.floor(p.x - reach));
      const x1 = Math.min(cols - 1, Math.ceil(p.x + reach));
      const y0 = Math.max(0, Math.floor(p.y - reach));
      const y1 = Math.min(rows - 1, Math.ceil(p.y + reach));
      for (let cy = y0; cy <= y1; cy++) {
        for (let cx = x0; cx <= x1; cx++) {
          const i = cy * cols + cx;
          const k = clamp((1 - Math.hypot(cx + 0.5 - p.x, cy + 0.5 - p.y) / reach) * 1.5 + noise[i]);
          if (k > e[i]) e[i] = k;
        }
      }
      kick();
    };
    const down = (ev: PointerEvent) => {
      if (!grid || intro === 0) return;
      const p = toCell(ev);
      waves.push({ x: p.x, y: p.y, t: performance.now() });
      kick();
    };

    const ro = new ResizeObserver(fit);
    let io: IntersectionObserver | null = null;

    const image = new Image();
    image.src = src;
    image
      .decode()
      .then(() => {
        if (dead) return;
        img = image;
        ro.observe(canvas);
        fit();
        canvas.dataset.ready = "true";
        if (still) return;
        canvas.addEventListener("pointermove", move);
        canvas.addEventListener("pointerdown", down);
        io = new IntersectionObserver(
          (entries) => {
            if (!entries[0].isIntersecting) return;
            intro = performance.now();
            kick();
            io?.disconnect();
          },
          { threshold: 0.35 },
        );
        io.observe(canvas);
      })
      .catch(() => {});

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
    };
  }, [src]);

  return (
    <div className="photo">
      <div className="photo__frame">
        <canvas ref={ref} className="photo__pixels" role="img" aria-label={alt} />
        <noscript>
          <img src={src} alt={alt} width={720} height={900} />
        </noscript>
      </div>
    </div>
  );
}
