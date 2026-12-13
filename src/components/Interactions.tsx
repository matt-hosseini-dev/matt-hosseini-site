"use client";

import { useEffect } from "react";

/**
 * Button hover, for every .btn on the page (one delegated listener):
 * - the fill grows from the point where the pointer came in and leaves toward where it went out
 * - the button leans a few pixels toward the cursor, like a magnet
 * Mouse only; touch keeps the plain tap state. Off with reduced motion.
 */
export function Interactions() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    const at = (btn: HTMLElement, e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      btn.style.setProperty("--bx", `${x}px`);
      btn.style.setProperty("--by", `${y}px`);
      return { x, y, r };
    };

    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const btn = (e.target as Element).closest<HTMLElement>(".btn");
      if (!btn) return;
      const { x, y, r } = at(btn, e);
      btn.style.setProperty("--mx-btn", `${((x / r.width - 0.5) * 8).toFixed(1)}px`);
      btn.style.setProperty("--my-btn", `${((y / r.height - 0.5) * 6).toFixed(1)}px`);
    };

    const out = (e: PointerEvent) => {
      const btn = (e.target as Element).closest<HTMLElement>(".btn");
      if (!btn || btn.contains(e.relatedTarget as Node)) return;
      at(btn, e);
      btn.style.setProperty("--mx-btn", "0px");
      btn.style.setProperty("--my-btn", "0px");
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointermove", over);
    document.addEventListener("pointerout", out);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointermove", over);
      document.removeEventListener("pointerout", out);
    };
  }, []);
  return null;
}
