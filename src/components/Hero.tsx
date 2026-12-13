"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Dictionary } from "@/lib/i18n";
import { buildContours } from "@/lib/contours";
import { rich } from "@/lib/text";

gsap.registerPlugin(useGSAP);

const contours = buildContours();
const NAME = ["Matt", "Hosseini"];

/** Each word's first letter is the yellow trail-sign initial. */
function Word({ word }: { word: string }) {
  return (
    <span className="hero__word">
      {word.split("").map((ch, i) => (
        <span key={i} className={i === 0 ? "hero__ch hero__ch--initial" : "hero__ch"} aria-hidden="true">
          {ch}
        </span>
      ))}
      <span className="sr-only">{`${word} `}</span>
    </span>
  );
}

export function Hero({ t }: { t: Dictionary }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const paths = gsap.utils.toArray<SVGPathElement>(".hero__contours--base path");
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to(paths, { strokeDashoffset: 0, duration: 2.2, stagger: 0.035, ease: "power2.inOut" }, 0)
          .fromTo(
            ".hero__word",
            { yPercent: 40, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.12 },
            0.15,
          )
          .fromTo(".hero__ch", { "--s": 50 }, { "--s": 118, duration: 1.4, stagger: 0.03 }, 0.15)
          .from(".hero__reveal", { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.8);

        // the map drifts slower than the page: a quiet depth cue
        gsap.to(".hero__map", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Pointer and touch: a lens lights up the contour lines under the cursor or finger,
  // the letters nearby widen, and the map leans slightly away.
  useEffect(() => {
    const hero = root.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const map = hero.querySelector<HTMLElement>(".hero__map")!;
    const letters = Array.from(hero.querySelectorAll<HTMLElement>(".hero__ch"));
    const pin = hero.querySelector<HTMLElement>(".hero__pin")!;
    // The marker replaces the system cursor here, so it is placed directly on every event:
    // no easing, no lag. The lens is set the same way, on the map's own coordinates.
    let centers: { x: number; y: number }[] = [];
    let ready = false;
    let leaveTimer = 0;

    const measure = () => {
      const box = hero.getBoundingClientRect();
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });
    };
    const settle = () => {
      gsap.to(letters, { "--s": 118, duration: 0.9, ease: "power3.out", overwrite: "auto" });
      gsap.to(map, { "--r": 0, duration: 0.6, ease: "power2.out", overwrite: "auto" });
      pin.dataset.on = "false";
    };
    // the intro sets the widths; start reacting to the name once it is done
    const start = window.setTimeout(() => {
      measure();
      ready = true;
    }, 2000);

    const move = (cx: number, cy: number, overLink = false) => {
      const box = hero.getBoundingClientRect();
      const x = cx - box.left;
      const y = cy - box.top;
      if (y < 0 || y > box.height) return;
      window.clearTimeout(leaveTimer);
      const m = map.getBoundingClientRect();
      map.style.setProperty("--mx", `${cx - m.left}`);
      map.style.setProperty("--my", `${cy - m.top}`);
      pin.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // over a button the normal pointer comes back and the marker steps aside
      pin.dataset.on = overLink ? "false" : "true";
      gsap.to(map, { "--r": Math.min(260, box.width * 0.32), duration: 0.5, ease: "power2.out", overwrite: "auto" });
      if (!ready) return;
      const reach = Math.max(180, box.width * 0.18);
      letters.forEach((l, i) => {
        const c = centers[i];
        const d = Math.hypot(c.x - x, (c.y - y) * 1.4);
        const k = Math.max(0, 1 - d / reach);
        // letters near the pointer widen, the rest ease back a little to make room
        gsap.to(l, { "--s": 108 + 30 * k * k, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      });
    };

    // letter positions are read fresh at the start of every hover or touch
    const onEnter = () => ready && measure();
    const onPointer = (e: PointerEvent) =>
      move(e.clientX, e.clientY, !!(e.target as Element).closest("a, button"));
    const onTouch = (e: TouchEvent) => {
      if (e.type === "touchstart") onEnter();
      const p = e.touches[0];
      if (p) move(p.clientX, p.clientY);
    };
    const onLeave = () => {
      window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(settle, 120);
    };
    const onTouchEnd = () => {
      window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(settle, 900);
    };

    hero.addEventListener("pointerenter", onEnter);
    hero.addEventListener("pointermove", onPointer);
    hero.addEventListener("pointerleave", onLeave);
    hero.addEventListener("touchstart", onTouch, { passive: true });
    hero.addEventListener("touchmove", onTouch, { passive: true });
    hero.addEventListener("touchend", onTouchEnd);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(leaveTimer);
      hero.removeEventListener("pointerenter", onEnter);
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerleave", onLeave);
      hero.removeEventListener("touchstart", onTouch);
      hero.removeEventListener("touchmove", onTouch);
      hero.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={root} className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero__map" aria-hidden="true">
        <svg className="hero__contours hero__contours--base" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice">
          {contours.map((c, i) => (
            <path key={i} d={c.d} className={c.major ? "major" : undefined} />
          ))}
        </svg>
        <svg className="hero__contours hero__contours--lit" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice">
          {contours.map((c, i) => (
            <path key={i} d={c.d} className={c.major ? "major" : undefined} />
          ))}
        </svg>
      </div>
      <span className="hero__pin" aria-hidden="true" data-on="false" />
      <div className="hero__inner">
        <p className="hero__status hero__reveal">{t.hero.availability}</p>
        <h1 id="hero-name" className="hero__name">
          {NAME.map((w) => (
            <Word key={w} word={w} />
          ))}
        </h1>
        <div className="hero__lede">
          <div className="hero__reveal">
            <p className="hero__headline">{rich(t.hero.headline)}</p>
            <div className="hero__actions">
              <a className="btn btn--sign" href="#contact">
                <span>{t.hero.primaryCta}</span>
              </a>
              <a className="btn btn--line" href="#work">
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
