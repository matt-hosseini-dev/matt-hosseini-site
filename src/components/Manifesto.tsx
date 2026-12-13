"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Dictionary } from "@/lib/i18n";
import { plain } from "@/lib/text";
import { Sign } from "./Sign";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The story in three sentences, one at a time. The section pins while the visitor scrolls,
 * and the browser beside it acts out each sentence: a site on launch day, the same site a
 * year later (slow, insecure, broken), and the site built to last.
 * Without JS or with reduced motion, all sentences show and the frame shows the last stage.
 */
export function Manifesto({ t }: { t: Dictionary }) {
  const root = useRef<HTMLElement>(null);
  const s = t.story;
  const lines = t.manifesto.lines;

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-height: 560px)", () => {
        el.classList.add("story--staged");
        el.dataset.stage = "0";
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: `+=${lines.length * 75}%`,
          pin: true,
          onUpdate: (self) => {
            const stage = Math.min(lines.length - 1, Math.floor(self.progress * lines.length));
            if (el.dataset.stage !== String(stage)) el.dataset.stage = String(stage);
          },
        });
        return () => {
          st.kill();
          el.classList.remove("story--staged");
          el.dataset.stage = String(lines.length - 1);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section story" data-stage={lines.length - 1} aria-labelledby="story-title">
      <div className="story__text">
        <Sign>{t.manifesto.kicker}</Sign>
        <div className="story__lines">
          {lines.map((line, i) => {
            const Tag = i === 0 ? "h2" : "p";
            return (
              <Tag key={i} id={i === 0 ? "story-title" : undefined} className="story__line" data-i={i}>
                {plain(line)}
              </Tag>
            );
          })}
        </div>
        <ol className="story__steps" aria-hidden="true">
          {lines.map((_, i) => (
            <li key={i} data-i={i} />
          ))}
        </ol>
      </div>

      <figure className="frame" aria-label={s.caption}>
        <div className="frame__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span className="frame__url">
            <svg className="frame__lock" viewBox="0 0 16 16" width="12" height="12">
              <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v7h-9z" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <svg className="frame__warn" viewBox="0 0 16 16" width="12" height="12">
              <path d="M8 1.5l7 13H1zM8 6v4M8 12v.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            {s.url}
          </span>
          <span className="frame__chips">
            {s.stages.map((st, i) => (
              <b key={i} className="frame__chip" data-i={i}>
                {st.chip}
              </b>
            ))}
          </span>
        </div>
        <div className="frame__page" aria-hidden="true">
          <div className="frame__nav">
            <b className="frame__wire" />
            <b className="frame__wire frame__wire--short" />
          </div>
          <p className="frame__title">{s.headline}</p>
          <b className="frame__wire frame__wire--text" />
          <b className="frame__wire frame__wire--text2" />
          <span className="frame__btn">{s.button}</span>
          <div className="frame__img" />
          <div className="frame__badges">
            {s.stages.map((st, i) => (
              <span key={i} className="frame__badge" data-i={i}>
                <strong>{st.score}</strong>
                <span>
                  {st.scoreLabel}
                  <br />
                  {st.note}
                </span>
              </span>
            ))}
          </div>
          <span className="frame__shine" />
          <span className="frame__sparkles">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="frame__loading">
            <i />
            {s.loading}
          </span>
        </div>
      </figure>
    </section>
  );
}
