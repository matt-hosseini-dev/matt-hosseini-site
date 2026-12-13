"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Dictionary } from "@/lib/i18n";
import { buildContours } from "@/lib/contours";
import { rich } from "@/lib/text";

gsap.registerPlugin(useGSAP);

const contours = buildContours();

export function Hero({ t }: { t: Dictionary }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const paths = gsap.utils.toArray<SVGPathElement>(".hero__contours path");
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to(paths, { strokeDashoffset: 0, duration: 2.2, stagger: 0.035, ease: "power2.inOut" }, 0)
          .fromTo(
            ".hero__name span",
            { fontStretch: "50%", yPercent: 40, opacity: 0 },
            { fontStretch: "118%", yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.12 },
            0.15,
          )
          .from(".hero__reveal", { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.8);

        // the map drifts slower than the page: a quiet depth cue
        gsap.to(".hero__contours", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero" id="top" aria-labelledby="hero-name">
      <svg className="hero__contours" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {contours.map((c, i) => (
          <path key={i} d={c.d} className={c.major ? "major" : undefined} />
        ))}
      </svg>
      <div className="hero__inner">
        <p className="hero__status hero__reveal">{t.hero.availability}</p>
        <h1 id="hero-name" className="hero__name">
          <span>Matt</span>
          <span>Hosseini</span>
        </h1>
        <div className="hero__lede">
          <div className="hero__reveal">
            <p className="hero__headline">{rich(t.hero.headline)}</p>
            <p className="hero__sub">{t.hero.sub}</p>
          </div>
          <div className="hero__meta hero__reveal">
            <div className="hero__actions">
              <a className="btn btn--sign" href="#contact">
                {t.hero.primaryCta}
              </a>
              <a className="btn btn--line" href="#work">
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
