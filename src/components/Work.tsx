"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { Sign } from "./Sign";
import { TechTag } from "./Icon";

/** A small icon for the headline number: a falling trend for reductions, a rising one for gains, stacked layers for counts. */
function MetricIcon({ value }: { value: string }) {
  const d = /^[-−]/.test(value)
    ? "M3 7l6 6 4-4 8 8M15 17h6v-6"
    : value.includes("%")
      ? "M3 17l6-6 4 4 8-8M15 7h6v6"
      : "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5";
  return (
    <svg className="case__metric-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Work({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState<string | null>(t.work.cases[0]?.slug ?? null);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const labels = t.work.labels;

  return (
    <section id="work" className="section section--ink on-ink" aria-labelledby="work-title">
      <div className="section__head">
        <Sign>{t.work.kicker}</Sign>
        <h2 id="work-title" className="section__title">
          {t.work.title}
        </h2>
        <p className="section__intro">{t.work.intro}</p>
      </div>
      <ul className="cases" role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {t.work.cases.map((c, ci) => {
          const isOpen = !hydrated || open === c.slug;
          const panelId = `case-${c.slug}`;
          return (
            <li key={c.slug} className="case" data-open={isOpen} style={{ "--i": ci } as React.CSSProperties}>
              <h3 style={{ margin: 0, font: "inherit" }}>
                <button
                  className="case__toggle"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : c.slug)}
                >
                  <span className="case__client">{c.client}</span>
                  <span className="case__role">
                    {c.role}
                    <br />
                    {c.period}
                  </span>
                  <span className="case__more" aria-hidden="true">
                    {isOpen ? labels.less : labels.more}
                  </span>
                  <span className="case__plus" aria-hidden="true" />
                </button>
              </h3>
              <div id={panelId} className="case__panel" role="region" aria-label={c.client} inert={!isOpen}>
                <div className="case__body">
                  <div className="case__grid">
                    <p className="case__meta">
                      {c.tag}. {c.location}
                    </p>
                    <div>
                      <h4>{labels.problem}</h4>
                      <p>{c.problem}</p>
                    </div>
                    <div>
                      <h4>{labels.did}</h4>
                      <p>{c.did}</p>
                    </div>
                    <div>
                      <h4>{labels.result}</h4>
                      <p>{c.result}</p>
                    </div>
                    {c.metric?.value ? (
                      <p className="case__metric">
                        <MetricIcon value={c.metric.value} />
                        <span>
                          <strong>{c.metric.value}</strong>
                          {c.metric.label}
                        </span>
                      </p>
                    ) : (
                      <span />
                    )}
                    <ul className="case__stack" aria-label={labels.stack}>
                      {c.stack.map((s) => (
                        <TechTag key={s} name={s} />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
