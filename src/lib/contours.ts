/** Deterministic topographic contour lines for the hero (no randomness, same on every build). */
type Peak = { cx: number; cy: number; levels: number; step: number; base: number; phase: number };

const PEAKS: Peak[] = [
  { cx: 1180, cy: 260, levels: 14, step: 34, base: 26, phase: 0.4 },
  { cx: 260, cy: 860, levels: 9, step: 38, base: 30, phase: 2.1 },
];

function closedPath(points: [number, number][]): string {
  // Catmull-Rom to cubic Bezier, closed
  const n = points.length;
  let d = `M${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

export type Contour = { d: string; major: boolean };

export function buildContours(): Contour[] {
  const out: Contour[] = [];
  for (const peak of PEAKS) {
    for (let k = 0; k < peak.levels; k++) {
      const r = peak.base + k * peak.step;
      const pts: [number, number][] = [];
      const steps = 28;
      for (let s = 0; s < steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        const wobble =
          1 +
          0.16 * Math.sin(2 * a + peak.phase + k * 0.18) +
          0.09 * Math.sin(3 * a - peak.phase * 1.7 + k * 0.31) +
          0.05 * Math.sin(5 * a + k * 0.5);
        const stretch = 1 + k * 0.035; // outer lines spread more to the east
        pts.push([peak.cx + Math.cos(a) * r * wobble * stretch * 1.25, peak.cy + Math.sin(a) * r * wobble]);
      }
      out.push({ d: closedPath(pts), major: k % 5 === 4 });
    }
  }
  return out;
}
