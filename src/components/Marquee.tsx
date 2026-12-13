"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The references drift sideways on their own, in an endless loop. Hovering, focusing, touching
 * or opening a quote stops the drift; it picks up again a moment after the visitor lets go.
 * Visitors can always scroll or swipe the row themselves. Reduced motion: no drift at all.
 */
export function Marquee({ children }: { children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = row.current!;
    const first = el.firstElementChild as HTMLElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hover = false;
    let holdUntil = 0;
    let visible = false;
    let pos = el.scrollLeft;
    let last = performance.now();
    let raf = 0;

    const loop = () => first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const hold = (ms: number) => (holdUntil = performance.now() + ms);

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const paused =
        still.matches ||
        !visible ||
        hover ||
        now < holdUntil ||
        el.contains(document.activeElement) ||
        !!el.querySelector('.person__more[aria-expanded="true"]');
      if (paused) {
        pos = el.scrollLeft;
      } else {
        pos += (dt / 1000) * (window.innerWidth < 760 ? 26 : 38);
        const w = loop();
        if (pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };

    const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && (hover = true);
    const onLeave = (e: PointerEvent) => e.pointerType === "mouse" && (hover = false);
    const onTouch = () => hold(3500);
    // a visitor scrolling the row (wheel, trackpad, swipe) wraps around the loop too
    const onScroll = () => {
      const w = loop();
      if (el.scrollLeft >= w) el.scrollLeft -= w;
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("touchmove", onTouch, { passive: true });
    el.addEventListener("wheel", onTouch, { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("touchmove", onTouch);
      el.removeEventListener("wheel", onTouch);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={row} className="people-row">
      <ul className="people" role="list">
        {children}
      </ul>
      {/* the copy that makes the loop seamless; hidden from assistive tech and the keyboard */}
      <ul className="people" aria-hidden="true" inert>
        {children}
      </ul>
    </div>
  );
}
