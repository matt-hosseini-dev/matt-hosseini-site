"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * On phones and tablets the offers become a swipeable row (recommended offer first), with the
 * next card peeking in and dots that show and pick the current card. Wide screens keep the
 * three-column grid; the dots are hidden there by CSS.
 */
export function Offers({ children, count, label }: { children: ReactNode; count: number; label: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = row.current!;
    const cards = Array.from(el.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.pos));
        });
      },
      { root: el, threshold: 0.6 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const card = row.current!.querySelector<HTMLElement>(`[data-pos="${i}"]`);
    if (card) row.current!.scrollTo({ left: card.offsetLeft - row.current!.offsetLeft, behavior: "smooth" });
  };

  return (
    <>
      <div ref={row} className="offers">
        {children}
      </div>
      <div className="offers__dots" role="group" aria-label={label}>
        {Array.from({ length: count }, (_, i) => (
          <button key={i} type="button" aria-label={`${i + 1} / ${count}`} aria-current={active === i} onClick={() => go(i)} />
        ))}
      </div>
    </>
  );
}
