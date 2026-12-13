"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { asset, basePath, resumeFiles } from "@/lib/paths";

export function Header({ t, lang }: { t: Dictionary; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggle.current?.focus();
  };
  const onNavBlur = (e: FocusEvent<HTMLElement>) => {
    const next = e.relatedTarget as Node | null;
    if (
      open &&
      next &&
      !e.currentTarget.contains(next) &&
      next !== toggle.current
    )
      setOpen(false);
  };

  // Scrolling down tucks the header away; any scroll up brings it back.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 120);
      last = y;
    };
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

  const download = (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 4v11M7 10.5l5 5 5-5M5 20h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <>
      <div
        className="menu-backdrop"
        data-open={open}
        aria-hidden="true"
        onClick={() => close(false)}
      />
      <header
        className="header"
        data-scrolled={scrolled}
        data-hidden={hidden && !open}
        onFocusCapture={() => setHidden(false)}
      >
        <a className="header__brand" href={`${basePath}/${lang}/`}>
          Matt Hosseini
        </a>
        <a
          className="btn btn--sign btn--download header__cv"
          href={asset(resumeFiles[lang])}
          download
          hrefLang={lang}
          aria-label={t.nav.resume}
        >
          {download}
          <span>{t.nav.resumeShort}</span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t.nav.close : t.nav.menu}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle__bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <nav
          id="site-nav"
          className="header__nav"
          data-open={open}
          aria-label={t.nav.label}
          onBlur={onNavBlur}
        >
          {links.map(([href, label]) => (
            <a
              key={href}
              className="nav-link"
              href={href}
              onClick={() => setOpen(false)}
            >
              <span>{label}</span>
            </a>
          ))}
          <span className="lang" role="group" aria-label={t.nav.langSwitch}>
            <a
              href={`${basePath}/en/`}
              hrefLang="en"
              lang="en"
              aria-label="English"
              aria-current={lang === "en"}
              onClick={() => remember("en")}
            >
              <span className="lang__code">EN</span>
              <span className="lang__name">English</span>
            </a>
            <a
              href={`${basePath}/de/`}
              hrefLang="de"
              lang="de"
              aria-label="Deutsch"
              aria-current={lang === "de"}
              onClick={() => remember("de")}
            >
              <span className="lang__code">DE</span>
              <span className="lang__name">Deutsch</span>
            </a>
          </span>
          <a
            className="btn btn--sign btn--download"
            href={asset(resumeFiles[lang])}
            download
            hrefLang={lang}
          >
            {download}
            <span>{t.nav.resume}</span>
          </a>
        </nav>
      </header>
    </>
  );
}
