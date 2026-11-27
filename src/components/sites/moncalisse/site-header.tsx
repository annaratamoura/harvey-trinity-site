"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset, languages, menuItems, newsLink, socials } from "./content";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Fixed header + menu overlay + the large hero logo that shrinks into the
 * header logo while the first half-viewport of the hero scrolls away.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLImageElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const progress = clamp01(window.scrollY / (vh / 2));
      setScrolled(progress >= 1);

      const logo = logoRef.current;
      const mark = markRef.current;
      if (!logo || !mark) return;
      const wide = vw >= 576;
      const startWidth = Math.min(360, (vw - 57.6) * 0.9);
      const endWidth = wide ? 230 : 150;
      const endCenter = 28.8 + (wide ? 42 : 30) / 2;
      const markStart = Math.min(78, vw * 0.18);
      logo.style.top = `${lerp(vh / 2, endCenter, progress)}px`;
      logo.style.width = `${lerp(startWidth, endWidth, progress)}px`;
      mark.style.width = `${lerp(markStart, endWidth * 0.2, progress)}px`;
      mark.style.opacity = `${1 - progress}`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("mc-lock-menu", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab" || !headerRef.current) return;
      const focusable = headerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const visible = Array.from(focusable).filter((el) => el.offsetParent !== null);
      if (!visible.length) return;
      const first = visible[0];
      const last = visible[visible.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        last.focus();
        event.preventDefault();
      } else if (!event.shiftKey && document.activeElement === last) {
        first.focus();
        event.preventDefault();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.classList.remove("mc-lock-menu");
    };
  }, [open, close]);

  const headerClass = ["mc-header", !scrolled && "is-hero", open && "is-open"].filter(Boolean).join(" ");

  return (
    <>
      <header ref={headerRef} id="page-header" className={headerClass}>
        <div className="mc-header__bar">
          <div className="mc-header__tools">
            <nav className="mc-lang" aria-label="Language">
              <LanguageList />
            </nav>
          </div>
          <div className="mc-header__logo">
            <a href="/en" aria-label="Harvey Trinity. Go to home page">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="is-dark" src={asset("/ht/img/harvey-trinity.svg")} alt="" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="is-white" src={asset("/ht/img/harvey-trinity-white.svg")} alt="" />
            </a>
          </div>
          <div className="mc-header__tools mc-header__tools--right">
            <button
              type="button"
              className="mc-burger"
              aria-expanded={open}
              aria-controls="menu-main"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="mc-burger__lines" aria-hidden="true">
                <i />
              </span>
              <span className="mc-visually-hidden">{open ? "Close menu" : "Menu"}</span>
            </button>
          </div>
        </div>

        <div className="mc-menu" aria-hidden={!open}>
          <h2 className="mc-visually-hidden">Site map</h2>
          <div className="mc-menu__bg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/ht/img/menu-bg-base.jpg")} alt="" />
          </div>
          <div className="mc-menu__columns">
            <nav className="mc-menu__main" id="menu-main" aria-label="Main">
              <ul>
                {menuItems.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} tabIndex={open ? undefined : -1}>
                      <div className="mc-menu__title">
                        <span>{item.label}</span>
                        <span aria-hidden="true">{item.label}</span>
                      </div>
                      <div className="mc-menu__image">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.label} width={400} height={600} loading="lazy" />
                        <p className="mc-menu__desc">{item.text}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="mc-menu__lang" aria-label="Language">
              <LanguageList tabbable={open} />
            </nav>
            <div className="mc-menu__footer">
              <ul>
                <li>
                  <a href={newsLink.href} tabIndex={open ? undefined : -1}>
                    {newsLink.label}
                  </a>
                </li>
              </ul>
              <ul className="mc-menu__socials">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${social.label}. Open in new window`}
                      tabIndex={open ? undefined : -1}
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <div ref={logoRef} className={`mc-hero-logo${scrolled ? " is-hidden" : ""}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={markRef} className="mc-hero-logo__mark" src={asset("/ht/img/harvey-trinity-mark-white.svg")} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mc-hero-logo__word" src={asset("/ht/img/harvey-trinity-white.svg")} alt="" />
      </div>
    </>
  );
}

function LanguageList({ tabbable = true }: { tabbable?: boolean }) {
  return (
    <ul>
      {languages.map((lang) => (
        <li key={lang.code}>
          <a
            href={lang.href}
            className={lang.active ? "is-active" : undefined}
            aria-current={lang.active ? "page" : undefined}
            tabIndex={tabbable ? undefined : -1}
          >
            {lang.code}
          </a>
        </li>
      ))}
    </ul>
  );
}
