"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Dictionary } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Splits "10M+" into "", 10, "M+" so the number can count up while the rest stays put. */
function split(value: string) {
  const m = value.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);
  return m ? { pre: m[1], n: Number(m[2].replace(",", ".")), post: m[3] } : null;
}

/**
 * Numbers from shipped work. They count up from 0 like a stopwatch when the strip scrolls in.
 * The server renders the final numbers, so without JS or with reduced motion they are simply there.
 */
export function Proof({ t }: { t: Dictionary }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const nums = gsap.utils.toArray<HTMLElement>(".proof__num");
        nums.forEach((el) => {
          const target = Number(el.dataset.n);
          const counter = { v: 0 };
          el.textContent = "0";
          gsap.to(counter, {
            v: target,
            duration: 1.6 + Math.min(target, 100) / 120,
            ease: "power2.out",
            snap: { v: 1 },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.v));
            },
            scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
          });
        });
        gsap.from(".proof__list li", {
          y: 18,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="proof" aria-label={t.proof.label}>
      <ul className="proof__list">
        {t.proof.items.map((it) => {
          const parts = split(it.value);
          return (
            <li key={it.label}>
              <span className="proof__value">
                <span className="sr-only">{it.value}</span>
                <span aria-hidden="true">
                  {parts ? (
                    <>
                      {parts.pre}
                      <span className="proof__num" data-n={parts.n}>
                        {parts.n}
                      </span>
                      {parts.post}
                    </>
                  ) : (
                    it.value
                  )}
                </span>
              </span>
              <span className="proof__what">{it.label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
