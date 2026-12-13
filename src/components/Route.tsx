"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Geo = { w: number; h: number; d: string };

/**
 * The signature moment: a hiking route that draws itself down the left gutter as
 * the visitor scrolls, with a yellow marker at its tip. Decorative, so aria-hidden.
 */
export function Route() {
  const svg = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);

  // Build the path from the page height; rebuild when layout changes.
  useEffect(() => {
    const page = svg.current?.parentElement;
    if (!page) return;
    const build = () => {
      const w = svg.current!.clientWidth;
      const h = page.scrollHeight;
      const cx = w / 2;
      const amp = Math.min(w * 0.22, 14);
      const start = Math.min(window.innerHeight * 0.92, 900);
      let d = `M${cx.toFixed(1)},${start.toFixed(1)}`;
      for (let y = start + 40; y <= h - 40; y += 40) {
        const x = cx + amp * Math.sin(y / 260) + amp * 0.4 * Math.sin(y / 97);
        d += ` L${x.toFixed(1)},${y.toFixed(1)}`;
      }
      setGeo((g) => (g && g.h === h && g.w === w ? g : { w, h, d }));
    };
    build();
    // The svg has a fixed pixel height, so a page that grows or shrinks (an FAQ answer
    // animating open) leaves the drawn trail untouched. Rebuild once the page settles,
    // not every frame: rebuilding mid-animation is what made the trail flicker.
    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 250);
    });
    ro.observe(page);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  // Draw on scroll. A layout effect, so a rebuilt path gets its dash set before it is painted:
  // otherwise it shows at the old dash length for one frame, which reads as a flash.
  useLayoutEffect(() => {
    if (!geo || !svg.current) return;
    const line = svg.current.querySelectorAll<SVGPathElement>(".route__casing, .route__line");
    const guide = svg.current.querySelector<SVGPathElement>(".route__line")!;
    const hiker = svg.current.querySelector<SVGCircleElement>(".route__hiker")!;
    const total = guide.getTotalLength();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      line.forEach((p) => {
        p.style.strokeDasharray = "none";
        p.style.strokeDashoffset = "0";
      });
      hiker.style.display = "none";
      return;
    }

    // Length lookup by y, linearly interpolated between dense samples so the tip
    // moves continuously instead of stepping from sample to sample.
    const N = Math.max(400, Math.ceil(total / 4));
    const lens = new Float32Array(N + 1);
    const ys = new Float32Array(N + 1);
    for (let i = 0; i <= N; i++) {
      lens[i] = (total * i) / N;
      ys[i] = guide.getPointAtLength(lens[i]).y;
    }
    const lenAtY = (y: number) => {
      if (y <= ys[0]) return 0;
      if (y >= ys[N]) return total;
      let lo = 0;
      let hi = N;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] <= y) lo = mid;
        else hi = mid;
      }
      const span = ys[hi] - ys[lo];
      const t = span > 0 ? (y - ys[lo]) / span : 0;
      return lens[lo] + (lens[hi] - lens[lo]) * t;
    };

    line.forEach((p) => {
      p.style.strokeDasharray = `${total}`;
      p.style.strokeDashoffset = `${total}`;
    });

    const update = () => {
      const vh = window.innerHeight;
      const scroll = window.scrollY;
      const max = Math.max(0, document.documentElement.scrollHeight - vh);
      const top = svg.current!.getBoundingClientRect().top + scroll;
      let tipY = scroll + vh * 0.62 - top;
      // Over the last screen of scrolling, ease the tip toward the trail's end so it
      // arrives exactly at the bottom instead of snapping there.
      const shortfall = ys[N] - (max + vh * 0.62 - top);
      if (shortfall > 0) {
        const t = Math.min(1, Math.max(0, (scroll - (max - vh)) / vh));
        tipY += shortfall * t;
      }
      const len = lenAtY(tipY);
      const offset = `${total - len}`;
      line.forEach((p) => (p.style.strokeDashoffset = offset));
      const pt = guide.getPointAtLength(len);
      hiker.setAttribute("cx", pt.x.toFixed(2));
      hiker.setAttribute("cy", pt.y.toFixed(2));
      hiker.style.opacity = len > 2 ? "1" : "0";
    };
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: update });
    update();
    return () => st.kill();
  }, [geo]);

  return (
    <svg
      ref={svg}
      className="route"
      aria-hidden="true"
      focusable="false"
      viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined}
      style={geo ? { height: geo.h } : undefined}
    >
      {geo && (
        <>
          <path className="route__ghost" d={geo.d} />
          <path className="route__casing" d={geo.d} />
          <path className="route__line" d={geo.d} />
          <circle className="route__hiker" r="8" cx="-20" cy="-20" />
        </>
      )}
    </svg>
  );
}
