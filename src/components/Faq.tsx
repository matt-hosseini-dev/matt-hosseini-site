"use client";

import type { MouseEvent } from "react";
import type { Dictionary } from "@/lib/i18n";
import { Sign } from "./Sign";

const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Native <details>, so it works without JS. With JS, opening and closing animate the
 * answer's height and fade instead of jumping.
 */
function toggle(e: MouseEvent<HTMLElement>) {
  const details = e.currentTarget.parentElement as HTMLDetailsElement;
  const body = details.querySelector<HTMLElement>(".faq__a");
  if (!body || reduce()) return;
  e.preventDefault();
  if (details.dataset.animating) return;
  details.dataset.animating = "1";
  const opening = !details.open;
  if (opening) details.open = true;
  const full = body.scrollHeight;
  const anim = body.animate(
    opening
      ? [
          { height: "0px", opacity: 0, transform: "translateY(-6px)" },
          { height: `${full}px`, opacity: 1, transform: "none" },
        ]
      : [
          { height: `${full}px`, opacity: 1, transform: "none" },
          { height: "0px", opacity: 0, transform: "translateY(-6px)" },
        ],
    { duration: opening ? 420 : 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  );
  details.dataset.state = opening ? "open" : "closing";
  anim.onfinish = () => {
    if (!opening) details.open = false;
    delete details.dataset.state;
    delete details.dataset.animating;
  };
}

export function Faq({ t }: { t: Dictionary }) {
  const f = t.faq;
  return (
    <section className="section" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
      <div className="section__head">
        <Sign>{f.kicker}</Sign>
        <h2 id="faq-title" className="section__title">
          {f.title}
        </h2>
      </div>
      <div className="faq">
        {f.items.map((i) => (
          <details key={i.q}>
            <summary onClick={toggle}>
              <span>{i.q}</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <p>{i.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
