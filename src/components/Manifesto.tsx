"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { plain } from "@/lib/text";
import { Sign } from "./Sign";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The one orchestrated moment: the positioning statement is revealed word by word
 * while, beside it, a browser frame builds a page from a build log to a finished layout.
 * Desktop pins the section and scrubs; phones play it once when it comes into view.
 * Without JS or with reduced motion, everything is shown finished.
 */
export function Manifesto({ t, lang }: { t: Dictionary; lang: Locale }) {
  const root = useRef<HTMLElement>(null);
  const b = t.build;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const build = (withWords: boolean) => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        if (withWords) tl.from(".word", { opacity: 0.14, stagger: 0.04, ease: "none", duration: 0.4 }, 0);
        tl.from(".frame", { opacity: 0, y: 30, duration: 0.6 }, 0)
          .set(".frame__log", { opacity: 1 }, 0)
          .set(".frame__page", { "--fill": 0 }, 0)
          .from(".frame__log li", { opacity: 0, x: -10, stagger: 0.35, duration: 0.3 }, 0.3)
          .to(".frame__log", { opacity: 0, duration: 0.4 }, ">0.3")
          .from(".frame__wire", { scaleX: 0, transformOrigin: "left center", stagger: 0.12, duration: 0.5 }, ">")
          .from(".frame__img", { clipPath: "inset(0 100% 0 0)", duration: 0.8 }, "<0.2")
          .from(".frame__title span", { opacity: 0, y: "0.4em", stagger: 0.08, duration: 0.4 }, ">-0.2")
          .fromTo(".frame__page", { "--fill": 0 }, { "--fill": 1, duration: 0.6 }, ">")
          .from(".frame__btn", { scale: 0, duration: 0.4, ease: "back.out(2)" }, "<0.2")
          .from(".frame__receipt", { opacity: 0, y: 12, duration: 0.4 }, ">");
        return tl;
      };
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 861px) and (min-height: 740px)", () => {
        const tl = build(true);
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 0.7,
          animation: tl,
        });
      });
      mm.add("(prefers-reduced-motion: no-preference) and ((max-width: 860px) or (max-height: 739px))", () => {
        // phones: text stays readable; only the frame plays, once, when it scrolls in
        const tl = build(false).pause();
        tl.timeScale(1.6);
        ScrollTrigger.create({ trigger: ".frame", start: "top 75%", once: true, onEnter: () => tl.play() });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section manifesto" aria-labelledby="manifesto-title">
      <div className="manifesto__text">
        <Sign>{t.manifesto.kicker}</Sign>
        <div className="manifesto__lines">
          {t.manifesto.lines.map((line, li) => {
            const Tag = li === 0 ? "h2" : "p";
            return (
            <Tag key={li} id={li === 0 ? "manifesto-title" : undefined} className="manifesto__line">
              {plain(line)
                .split(" ")
                .map((w, wi) => (
                  <span key={wi} className="word">
                    {w}{" "}
                  </span>
                ))}
            </Tag>
            );
          })}
        </div>
      </div>

      <figure className="frame" aria-label={b.caption}>
        <div className="frame__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>matt-hosseini.dev/{lang}</span>
        </div>
        <div className="frame__page" aria-hidden="true">
          <ol className="frame__log">
            {b.log.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
          <div className="frame__nav">
            <b className="frame__wire" />
            <b className="frame__wire frame__wire--short" />
          </div>
          <p className="frame__title">
            {b.headline.split(" ").map((w, i) => (
              <span key={i}>{w} </span>
            ))}
          </p>
          <b className="frame__wire frame__wire--text" />
          <b className="frame__wire frame__wire--text2" />
          <span className="frame__btn">{b.button}</span>
          <div className="frame__img" />
        </div>
        <figcaption className="frame__receipt">{b.caption}</figcaption>
      </figure>
    </section>
  );
}
