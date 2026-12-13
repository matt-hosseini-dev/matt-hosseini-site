"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Long text that reads itself in: each word starts faint and darkens as the paragraphs
 * scroll up through the screen, so the eye follows one line at a time.
 * The full text is always in the DOM; reduced motion shows it at full strength.
 */
export function ScrollText({ paragraphs }: { paragraphs: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        root.current!.querySelectorAll("p").forEach((p) => {
          gsap.fromTo(
            p.querySelectorAll(".w"),
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.08,
              scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 58%", scrub: 0.4 },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="about__text">
      {paragraphs.map((p, i) => (
        <p key={i}>
          {p.split(" ").map((w, j) => (
            <span key={j} className="w">
              {w}{" "}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
