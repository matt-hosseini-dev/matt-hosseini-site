import type { Dictionary, Locale } from "@/lib/i18n";
import { asset } from "@/lib/paths";
import { rich } from "@/lib/text";
import { clientRatings, recommendations } from "@content/testimonials";
import { Sign } from "./Sign";
import { TechTag } from "./Icon";
import { Photo } from "./Photo";
import { ScrollText } from "./ScrollText";
import { Offers } from "./Offers";
import { Quote } from "./Quote";
import { Marquee } from "./Marquee";

function Head({
  id,
  kicker,
  title,
  intro,
}: {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
}) {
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

const swipePos = (all: { featured?: boolean }[], o: { featured?: boolean }) =>
  o.featured ? 0 : all.filter((x) => !x.featured).indexOf(o) + 1;

export function Services({ t }: { t: Dictionary }) {
  const s = t.services;
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <Head
        id="services-title"
        kicker={s.kicker}
        title={s.title}
        intro={s.intro}
      />
      <Offers count={s.offers.length} label={s.title}>
        {s.offers.map((o) => (
          // data-pos is the card's place in the swipe row, where the recommended offer comes first
          <article
            key={o.name}
            className="offer"
            data-featured={o.featured || undefined}
            data-pos={swipePos(s.offers, o)}
          >
            <p className="offer__badge">
              {o.featured ? <span>{s.labels.recommended}</span> : null}
            </p>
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
            <a
              className={o.featured ? "btn btn--sign" : "btn btn--line"}
              href="#contact"
              data-offer={o.name}
            >
              <span>{o.cta}</span>
            </a>
          </article>
        ))}
      </Offers>
      {s.note ? <p className="services__note">{s.note}</p> : null}
    </section>
  );
}

export function Process({ t }: { t: Dictionary }) {
  const p = t.process;
  return (
    <section
      className="section"
      aria-labelledby="process-title"
      style={{ paddingTop: 0 }}
    >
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

/** A browser window under a magnifying glass, with the three things the check looks at. */
function CheckArt() {
  return (
    <svg
      className="lead__art"
      viewBox="0 0 360 250"
      aria-hidden="true"
      focusable="false"
    >
      <g className="lead__window">
        <rect
          x="10"
          y="20"
          width="270"
          height="190"
          rx="10"
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="3"
        />
        <path d="M10 48h270" stroke="var(--ink)" strokeWidth="3" />
        <circle cx="28" cy="34" r="4" fill="var(--ink)" />
        <circle cx="42" cy="34" r="4" fill="var(--ink)" />
        <circle cx="56" cy="34" r="4" fill="var(--ink)" />
        <rect x="30" y="66" width="120" height="14" rx="7" fill="var(--ink)" />
        <rect
          x="30"
          y="90"
          width="150"
          height="8"
          rx="4"
          fill="var(--ink)"
          opacity=".35"
        />
        <rect
          x="30"
          y="106"
          width="110"
          height="8"
          rx="4"
          fill="var(--ink)"
          opacity=".35"
        />
        <rect x="30" y="128" width="70" height="22" rx="11" fill="var(--ink)" />
        <rect
          x="190"
          y="66"
          width="70"
          height="84"
          rx="6"
          fill="var(--ice)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
        <g
          className="lead__rows"
          fontFamily="var(--font-body)"
          fontSize="13"
          fontWeight="700"
          fill="var(--ink)"
        >
          <g transform="translate(30 166)">
            <path
              className="lead__tick"
              d="M0 6l5 5 9-10"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="22" y="2" width="58" height="8" rx="4" opacity=".55" />
          </g>
          <g transform="translate(110 166)">
            <path
              className="lead__tick"
              d="M0 6l5 5 9-10"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="22" y="2" width="44" height="8" rx="4" opacity=".55" />
          </g>
          <g transform="translate(184 166)">
            <path
              className="lead__cross"
              d="M1 1l11 11M12 1L1 12"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="22" y="2" width="52" height="8" rx="4" opacity=".55" />
          </g>
        </g>
      </g>
      <g className="lead__glass">
        <circle
          cx="262"
          cy="150"
          r="52"
          fill="color-mix(in srgb, var(--paper) 55%, transparent)"
          stroke="var(--ink)"
          strokeWidth="7"
        />
        <path
          d="M300 190l42 42"
          stroke="var(--ink)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M236 128a34 34 0 0 1 22-12"
          stroke="var(--paper)"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function LeadMagnet({ t }: { t: Dictionary }) {
  const l = t.leadMagnet;
  return (
    <section className="lead" aria-labelledby="lead-title">
      <div className="lead__head">
        <Sign>{l.kicker}</Sign>
      </div>
      <div className="lead__main">
        <h2 id="lead-title">{rich(l.title)}</h2>
        <CheckArt />
      </div>
      <div className="lead__side">
        <p>{l.text}</p>
        <a className="btn btn--ink" href="#contact" data-intent="audit">
          <span>{l.cta}</span>
        </a>
        <p className="lead__fine">{l.fineprint}</p>
      </div>
    </section>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Round avatar: the person's photo once it is added, their initials until then. */
function Avatar({
  name,
  src,
  soon,
}: {
  name: string;
  src?: string;
  soon: string;
}) {
  return (
    <span className="avatar">
      {src ? (
        <img src={asset(src)} alt="" width={64} height={64} loading="lazy" />
      ) : (
        <span className="avatar__initials" title={soon}>
          {initials(name)}
        </span>
      )}
    </span>
  );
}

export function Testimonials({ t, lang }: { t: Dictionary; lang: Locale }) {
  const s = t.testimonials;
  return (
    <section
      id="testimonials"
      className="section section--ink on-ink"
      aria-labelledby="testimonials-title"
    >
      <Head
        id="testimonials-title"
        kicker={s.kicker}
        title={s.title}
        intro={s.intro}
      />
      <Marquee>
        {clientRatings.map((c) => (
          <li key={c.name} className="person person--client">
            <div className="person__head">
              <Avatar name={c.name} src={c.avatar} soon={s.photoSoon} />
              <div className="person__who">
                <b>{c.name}</b>
                <span>
                  {c.role}, {c.company}
                </span>
              </div>
            </div>
            <p className="person__project">{c.project[lang]}</p>
            {c.quote ? (
              <p className="person__quote">“{c.quote[lang]}”</p>
            ) : null}
          </li>
        ))}
        {recommendations.map((r) => (
          <li key={r.name} className="person">
            <div className="person__head">
              <Avatar name={r.name} src={r.avatar} soon={s.photoSoon} />
              <div className="person__who">
                <b>{r.name}</b>
                <span>{[r.title, r.company].filter(Boolean).join(", ")}</span>
              </div>
            </div>
            <Quote text={r.quote} more={s.readMore} less={s.readLess} />
            <span className="person__source">{s.linkedinSource}</span>
          </li>
        ))}
      </Marquee>
    </section>
  );
}

export function About({ t }: { t: Dictionary }) {
  const a = t.about;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="about">
        <div className="about__main">
          <Head id="about-title" kicker={a.kicker} title={a.title} />
          <ScrollText paragraphs={a.paragraphs} />
        </div>
        <Photo src={asset("/img/matt.jpg")} alt={a.photoAlt} />
      </div>
      <dl className="facts">
        {a.facts.map((f) => (
          <div key={f.label} className="fact">
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="skills" aria-label={t.skills.title}>
        {t.skills.groups.map((g) => (
          <div key={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((i) => (
                <TechTag key={i} name={i} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Matt Hosseini. {t.footer.rights}
      </p>
    </footer>
  );
}
