"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { asset, resumeFiles } from "@/lib/paths";
import { Sign } from "./Sign";
import { Glyph } from "./Icon";
import { socialIcons } from "@/lib/tech";

// Optional: a form backend such as Formspree (https://formspree.io/f/<id>). Without it the form
// opens the visitor's mail app with the message filled in, so nothing is lost.
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

type Status = "idle" | "sending" | "sent" | "error";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="M3 6.5h18v11H3zM3.5 7l8.5 6.5L20.5 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function Contact({ t, lang }: { t: Dictionary; lang: Locale }) {
  const c = t.contact;
  const f = c.form;
  const [type, setType] = useState(f.typeOptions[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      setCopied(true);
    } catch {
      window.prompt(c.email, c.email);
    }
  };

  // Buttons elsewhere on the page ("Book the audit", an offer CTA) preselect the topic.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-offer], a[data-intent]");
      if (!a) return;
      // options: job, the three offers by name, free website check, something else
      if (a.dataset.intent === "audit") setType(f.typeOptions[4] ?? f.typeOptions[0]);
      else if (a.dataset.offer) setType(f.typeOptions.find((o) => o === a.dataset.offer) ?? f.typeOptions[0]);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [f.typeOptions]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `${type}: ${name}`;

    if (!endpoint) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, topic: type, message, subject, language: lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section section--ink on-ink" aria-labelledby="contact-title">
      <div className="contact">
        <div>
          <Sign>{c.kicker}</Sign>
          <h2 id="contact-title" className="contact__title" style={{ marginTop: "1.25rem" }}>
            {c.title}
          </h2>
          <p className="contact__text">{c.text}</p>
          <div className="contact__links">
            <a className="btn btn--line btn--social contact__mail" href={`mailto:${c.email}`}>
              <MailIcon />
              <span>{c.emailCta}</span>
            </a>
            <a className="btn btn--line btn--social" href="https://www.linkedin.com/in/matt--dev/" rel="me noopener" target="_blank">
              <Glyph icon={socialIcons.linkedin} />
              <span>{c.linkedin}</span>
            </a>
            <a className="btn btn--line btn--social" href="https://github.com/matt-hosseini-dev" rel="me noopener" target="_blank">
              <Glyph icon={socialIcons.github} />
              <span>{c.github}</span>
            </a>
          </div>
          <div className="contact__resume">
            <p>{c.resumeNote}</p>
            <div className="contact__links" style={{ marginTop: 0 }}>
              <a className="btn btn--line" href={asset(resumeFiles[lang])} download hrefLang={lang} type="application/pdf">
                <span>{c.resumeCta}</span>
              </a>
            </div>
            <p>{c.location}</p>
          </div>
        </div>

        <form
          className="form"
          onSubmit={onSubmit}
          method="post"
          action={endpoint || `mailto:${c.email}`}
          encType={endpoint ? undefined : "text/plain"}
        >
          <div className="form__row">
            <div className="field">
              <label htmlFor="cf-name">{f.name}</label>
              <input id="cf-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="cf-email">{f.email}</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="cf-type">{f.type}</label>
            <select id="cf-type" name="type" value={type} onChange={(e) => setType(e.target.value)}>
              {f.typeOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cf-message">{f.message}</label>
            <textarea id="cf-message" name="message" required />
          </div>
          <button className="btn btn--sign" type="submit" disabled={status === "sending"}>
            <span>{status === "sending" ? f.sending : f.send}</span>
          </button>
          <p className="form__status" role="status" aria-live="polite">
            {status === "sent" ? (endpoint ? f.success : f.successMail) : status === "error" ? f.error : ""}
          </p>
          {(status === "sent" && !endpoint) || status === "error" ? (
            <button type="button" className="form__copy" onClick={copy}>
              {copied ? f.copied : `${f.copy}: ${c.email}`}
            </button>
          ) : null}
          <p className="form__privacy">{f.privacy}</p>
        </form>
      </div>
    </section>
  );
}
