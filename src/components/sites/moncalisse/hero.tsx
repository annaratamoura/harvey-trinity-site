"use client";

import { useEffect, useRef, useState } from "react";
import { asset, heroSlides } from "./content";

const INTERVAL = 5000;

/** Full-viewport fade slideshow with eased parallax drift and the vineyard weather card. */
export function Hero() {
  const [active, setActive] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setActive((i) => (i + 1) % heroSlides.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [active]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = slider.offsetHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / height));
      const eased = 1 - (1 - p) * (1 - p);
      slider.style.transform = `translate3d(0, ${height * 0.2 * eased}px, 0)`;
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

  return (
    <div className="mc-hero">
      <div ref={sliderRef} className="mc-hero__slider" aria-roledescription="carousel" aria-label="Harvey Trinity">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.landscape}
            className={`mc-hero__slide${index === active ? " is-active" : ""}`}
            aria-hidden={index !== active}
          >
            <picture>
              <source media="(max-width: 64em) and (orientation: portrait)" srcSet={slide.portrait} type="image/avif" />
              <img
                src={slide.landscape}
                alt=""
                width={2400}
                height={1600}
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </picture>
          </div>
        ))}
      </div>

      {heroSlides.length > 1 && <ul className="mc-dots" aria-label="Slides">
        {heroSlides.map((slide, index) => (
          <li key={slide.landscape}>
            <button
              type="button"
              className={index === active ? "is-active" : undefined}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            />
          </li>
        ))}
      </ul>}
    </div>
  );
}
