"use client";

import { useEffect, useState } from "react";
import { asset } from "./content";

const COOKIE = "agegate";

const hasConsent = () => document.cookie.split("; ").some((c) => c === `${COOKIE}=true`);

/** Loading screen (cream + animated mark) followed by the legal-drinking-age modal. */
export function SiteGate() {
  const [loaded, setLoaded] = useState(false);
  const [gate, setGate] = useState<"hidden" | "open" | "closing">("hidden");

  useEffect(() => {
    const finish = () => {
      if (!hasConsent()) {
        window.scrollTo(0, 0);
        setGate("open");
      }
      setLoaded(true);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => window.removeEventListener("load", finish);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("mc-lock-gate", gate === "open");
  }, [gate]);

  const accept = (event: React.MouseEvent) => {
    event.preventDefault();
    document.cookie = `${COOKIE}=true; max-age=${60 * 24 * 60 * 60}; path=/; samesite=lax`;
    setGate("closing");
    window.setTimeout(() => setGate("hidden"), 350);
  };

  return (
    <>
      <aside className={`mc-loading${loaded ? " is-off" : ""}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/ht/img/loading.gif")} alt="" width={200} height={200} />
      </aside>

      {gate !== "hidden" && (
        <div
          className={`mc-agegate${gate === "closing" ? " is-closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="agegate-title"
        >
          <div className="mc-agegate__backdrop" />
          <article className="mc-agegate__box">
            <header className="mc-agegate__header">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="mc-agegate__mark" src={asset("/ht/img/harvey-trinity-mark.svg")} alt="" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="mc-agegate__word" src={asset("/ht/img/harvey-trinity.svg")} alt="Harvey Trinity" />
            </header>
            <section className="mc-agegate__content">
              <p>This is a house for the ones who stayed. To come in, you must be of legal drinking age in your country.</p>
              <h2 id="agegate-title" className="mc-title4">
                Are you of legal age to consume alcohol?
              </h2>
              <p className="mc-agegate__actions">
                <a href="#" className="mc-round-button" onClick={accept}>
                  yes
                </a>
                <a href="https://www.google.com" className="mc-round-button">
                  no
                </a>
              </p>
            </section>
          </article>
        </div>
      )}
    </>
  );
}
