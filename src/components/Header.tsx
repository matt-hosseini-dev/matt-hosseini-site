"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { asset, basePath, resumeFiles } from "@/lib/paths";

export function Header({ t, lang }: { t: Dictionary; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggle.current?.focus();
  };
  const onNavBlur = (e: FocusEvent<HTMLElement>) => {
    const next = e.relatedTarget as Node | null;
    if (open && next && !e.currentTarget.contains(next) && next !== toggle.current) setOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const remember = (l: Locale) => {
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  const links: [string, string][] = [
    ["#work", t.nav.work],
    ["#services", t.nav.services],
    ["#testimonials", t.nav.testimonials],
    ["#about", t.nav.about],
    ["#contact", t.nav.contact],
  ];

  return (
    <header className="header" data-scrolled={scrolled}>
      <a className="header__brand" href={`${basePath}/${lang}/`}>
        Matt Hosseini
      </a>
      <a className="btn btn--sign header__cv" href={asset(resumeFiles[lang])} download aria-label={t.nav.resume}>
        {t.nav.resumeShort}
      </a>
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true">{open ? "✕" : "☰"}</span> <span>{open ? t.nav.close : t.nav.menu}</span>
      </button>
      <nav id="site-nav" className="header__nav" data-open={open} aria-label={t.nav.label} onBlur={onNavBlur}>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <span className="lang" role="group" aria-label={t.nav.langSwitch}>
          <a href={`${basePath}/en/`} hrefLang="en" lang="en" aria-label="English" aria-current={lang === "en"} onClick={() => remember("en")}>
            EN
          </a>
          <a href={`${basePath}/de/`} hrefLang="de" lang="de" aria-label="Deutsch" aria-current={lang === "de"} onClick={() => remember("de")}>
            DE
          </a>
        </span>
        <a className="btn btn--sign" href={asset(resumeFiles[lang])} download>
          {t.nav.resume}
        </a>
      </nav>
    </header>
  );
}
