"use client";

import { useEffect, useRef, useState } from "react";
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
    const ro = new ResizeObserver(build);
    ro.observe(page);
    return () => ro.disconnect();
  }, []);

  // Draw on scroll.
  useEffect(() => {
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

    // length lookup by y so the tip tracks a fixed point in the viewport
    const samples: { len: number; y: number }[] = [];
    for (let i = 0; i <= 400; i++) {
      const len = (total * i) / 400;
      samples.push({ len, y: guide.getPointAtLength(len).y });
    }
    const lenAtY = (y: number) => {
      if (y <= samples[0].y) return 0;
      let lo = 0;
      let hi = samples.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (samples[mid].y < y) lo = mid + 1;
        else hi = mid;
      }
      return samples[lo].len;
    };

    line.forEach((p) => {
      p.style.strokeDasharray = `${total}`;
      p.style.strokeDashoffset = `${total}`;
    });

    const pageTop = () => svg.current!.getBoundingClientRect().top + window.scrollY;
    const update = () => {
      const tipY = window.scrollY + window.innerHeight * 0.62 - pageTop();
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const len = atEnd ? total : lenAtY(tipY);
      line.forEach((p) => (p.style.strokeDashoffset = `${total - len}`));
      const pt = guide.getPointAtLength(len);
      hiker.setAttribute("cx", `${pt.x}`);
      hiker.setAttribute("cy", `${pt.y}`);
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
      preserveAspectRatio="none"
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
