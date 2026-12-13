import type { Dictionary, Locale } from "@/lib/i18n";
import { asset } from "@/lib/paths";
import { rich } from "@/lib/text";
import { clientRatings, recommendations } from "@content/testimonials";
import { Sign } from "./Sign";

function Head({ id, kicker, title, intro }: { id: string; kicker: string; title: string; intro?: string }) {
  return (
    <div className="section__head">
      <Sign>{kicker}</Sign>
      <h2 id={id} className="section__title">
        {rich(title)}
      </h2>
      {intro ? <p className="section__intro">{intro}</p> : null}
    </div>
  );
}

export function Proof({ t }: { t: Dictionary }) {
  return (
    <section className="proof" aria-label={t.proof.label}>
      <p className="proof__label">{t.proof.label}</p>
      <ul className="proof__list">
        {t.proof.items.map((it) => (
          <li key={it.label}>
            <span className="proof__value">{it.value}</span>
            <span className="proof__what">{it.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Services({ t }: { t: Dictionary }) {
  const s = t.services;
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <Head id="services-title" kicker={s.kicker} title={s.title} intro={s.intro} />
      <div className="offers">
        {s.offers.map((o) => (
          <article key={o.name} className="offer">
            <h3 className="offer__name">{o.name}</h3>
            <p className="offer__for">{o.for}</p>
            <p className="offer__promise">{o.promise}</p>
            <ul>
              {o.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <dl className="offer__facts">
              <dt>{s.labels.timeline}</dt>
              <dd>{o.timeline}</dd>
              <dt>{s.labels.guarantee}</dt>
              <dd>{o.guarantee}</dd>
            </dl>
            <a className="btn btn--line" href={`#contact`} data-offer={o.name}>
              {o.cta}
            </a>
          </article>
        ))}
      </div>
      {s.note ? <p className="services__note">{s.note}</p> : null}
    </section>
  );
}

export function Process({ t }: { t: Dictionary }) {
  const p = t.process;
  return (
    <section className="section" aria-labelledby="process-title" style={{ paddingTop: 0 }}>
      <Head id="process-title" kicker={p.kicker} title={p.title} />
      <ol className="steps">
        {p.steps.map((s) => (
          <li key={s.title} className="step">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function LeadMagnet({ t }: { t: Dictionary }) {
  const l = t.leadMagnet;
  return (
    <section className="lead" aria-labelledby="lead-title">
      <div>
        <Sign>{l.kicker}</Sign>
        <h2 id="lead-title">{rich(l.title)}</h2>
      </div>
      <div>
        <p>{l.text}</p>
        <a className="btn btn--sign" href="#contact" data-intent="audit">
          {l.cta}
        </a>
        <p className="lead__fine">{l.fineprint}</p>
      </div>
    </section>
  );
}

function Stars({ label }: { label: string }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path
            fill="currentColor"
            d="M10 1.5l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L10 14.9l-5.3 2.9 1.1-5.9L1.4 7.8l6-.8z"
          />
        </svg>
      ))}
    </span>
  );
}

export function Testimonials({ t, lang }: { t: Dictionary; lang: Locale }) {
  const s = t.testimonials;
  return (
    <section id="testimonials" className="section section--ink on-ink" aria-labelledby="testimonials-title">
      <Head id="testimonials-title" kicker={s.kicker} title={s.title} intro={s.intro} />
      <div className="quotes">
        {recommendations.map((r) => (
          <figure key={r.name} className="quote">
            <blockquote lang="en">
              <p>“{r.quote}”</p>
            </blockquote>
            <figcaption>
              <b>{r.name}</b>
              <span>
                {r.title}, {r.company}
              </span>
              <span className="quote__source">{s.linkedinSource}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <ul className="ratings" aria-label={s.ratingsLabel}>
        {clientRatings.map((c) => (
          <li key={c.name} className="rating">
            <Stars label={s.starsLabel} />
            <div className="rating__who">
              <b>{c.name}</b>
              <span>{c.project[lang]}</span>
              {c.quote ? <p style={{ marginTop: ".5rem" }}>“{c.quote[lang]}”</p> : null}
            </div>
            <span className="rating__note">{s.clientNote}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About({ t }: { t: Dictionary }) {
  const a = t.about;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <Head id="about-title" kicker={a.kicker} title={a.title} />
      <div className="about">
        <div className="about__text">
          {a.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <dl className="facts">
            {a.facts.map((f) => (
              <div key={f.label} style={{ display: "contents" }}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about__frame">
          <img className="about__photo" src={asset("/img/matt.jpg")} alt={a.photoAlt} width={720} height={900} loading="lazy" />
        </div>
      </div>
      <div className="skills" aria-label={t.skills.title}>
        {t.skills.groups.map((g) => (
          <div key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Faq({ t }: { t: Dictionary }) {
  const f = t.faq;
  return (
    <section className="section" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
      <Head id="faq-title" kicker={f.kicker} title={f.title} />
      <div className="faq">
        {f.items.map((i) => (
          <details key={i.q}>
            <summary>{i.q}</summary>
            <p>{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="footer">
      <p>
        {t.footer.line}{" "}
        <a href="https://github.com/matt-hosseini-dev/matt-hosseini-site" rel="noopener" target="_blank">
          {t.footer.source}
        </a>
      </p>
      <p>
        © {new Date().getFullYear()} Matt Hosseini. {t.footer.rights}
      </p>
      <a href="#top">{t.footer.backToTop}</a>
    </footer>
  );
}
