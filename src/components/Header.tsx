"use client";

import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { asset, basePath, resumeFiles } from "@/lib/paths";

export function Header({ t, lang }: { t: Dictionary; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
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
      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "✕" : "☰"} <span>Menu</span>
      </button>
      <nav id="site-nav" className="header__nav" data-open={open} aria-label="Main">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <span className="lang" role="group" aria-label={t.nav.langSwitch}>
          <a href={`${basePath}/en/`} hrefLang="en" lang="en" aria-current={lang === "en"} onClick={() => remember("en")}>
            EN
          </a>
          <a href={`${basePath}/de/`} hrefLang="de" lang="de" aria-current={lang === "de"} onClick={() => remember("de")}>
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
