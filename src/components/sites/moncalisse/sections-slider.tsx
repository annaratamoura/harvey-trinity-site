"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { sections } from "./content";

type Section = (typeof sections)[number];
type GalleryImage = { src: string; alt: string; full?: string; label?: boolean };
const COUNT = sections.length;
const pad = (n: number) => String(n).padStart(2, "0");

/** Small in-card gallery (bottle / full label) with side arrows. Lives inside the card link, so it stops clicks from navigating. */
function CardGallery({ images, portrait }: { images: readonly GalleryImage[]; portrait?: boolean }) {
  const [i, setI] = useState(0);
  const img = images[i];
  const step = (event: React.MouseEvent, d: number) => {
    event.preventDefault();
    event.stopPropagation();
    setI((i + d + images.length) % images.length);
  };
  const stop = (event: React.SyntheticEvent) => event.stopPropagation();
  return (
    <div
      className={`mc-sections__image mc-gallery${portrait ? " mc-sections__image--portrait" : ""}${img.label ? " mc-sections__image--label" : ""}`}
      onPointerDown={stop}
      onPointerMove={stop}
      onPointerUp={stop}
    >
      <button type="button" className="mc-gallery__arrow mc-gallery__arrow--prev" aria-label="Previous image" onClick={(e) => step(e, -1)}>
        &larr;
      </button>
      {img.full ? (
        <a
          href={img.full}
          target="_blank"
          rel="noopener noreferrer"
          className="mc-gallery__zoom"
          onClick={(e) => e.stopPropagation()}
          draggable={false}
          aria-label="Open the full label"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.src} alt={img.alt} width={800} height={400} loading="lazy" draggable={false} />
        </a>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img.src} alt={img.alt} width={800} height={400} loading="lazy" draggable={false} />
      )}
      <button type="button" className="mc-gallery__arrow mc-gallery__arrow--next" aria-label="Next image" onClick={(e) => step(e, 1)}>
        &rarr;
      </button>
      <div className="mc-gallery__dots" aria-hidden="true">
        {images.map((_, d) => (
          <span key={d} className={d === i ? "is-active" : ""} />
        ))}
      </div>
    </div>
  );
}

/**
 * Looping full-bleed carousel (Splide "loop", 2s slide, draggable) with text paging tabs.
 * Track layout: [clone of last, ...slides, clone of first].
 */
export function SectionsSlider() {
  const [position, setPosition] = useState(1); // index within the track
  const [animate, setAnimate] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragRef = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const justDragged = useRef(false);

  const active = (position - 1 + COUNT) % COUNT;
  const track: { section: Section; index: number; clone: boolean }[] = [
    { section: sections[COUNT - 1], index: COUNT - 1, clone: true },
    ...sections.map((section, index) => ({ section, index, clone: false })),
    { section: sections[0], index: 0, clone: true },
  ];

  const go = (next: number) => {
    setAnimate(true);
    setPosition(next);
  };

  const onTransitionEnd = () => {
    if (position === 0 || position === COUNT + 1) {
      setAnimate(false);
      setPosition(position === 0 ? COUNT : 1);
    }
  };

  // Re-enable transitions after a silent jump between a clone and its original.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId, moved: false };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(event.clientY - drag.y)) {
      drag.moved = true;
      rootRef.current?.setPointerCapture(event.pointerId);
    }
    if (drag.moved) {
      setAnimate(false);
      setDragOffset(dx);
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || !drag.moved) return;
    justDragged.current = true;
    window.setTimeout(() => {
      justDragged.current = false;
    }, 0);
    const width = rootRef.current?.offsetWidth ?? 1;
    const dx = event.clientX - drag.x;
    setDragOffset(0);
    if (Math.abs(dx) > Math.min(80, width * 0.1)) go(position + (dx < 0 ? 1 : -1));
    else go(position);
  };

  const onClickCapture = (event: React.MouseEvent) => {
    // Swallow the click that ends a drag so card links don't navigate.
    if (justDragged.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <div className="mc-sections" aria-roledescription="carousel" aria-label="Harvey Trinity sections">
      <ul className="mc-sections__paging">
        {sections.map((section, index) => (
          <li key={section.title}>
            <button
              type="button"
              className={index === active ? "is-active" : undefined}
              aria-current={index === active ? "true" : undefined}
              onClick={() => go(index + 1)}
            >
              {section.title}
            </button>
          </li>
        ))}
      </ul>
      <div
        ref={rootRef}
        className="mc-sections__viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div
          className={`mc-sections__track${animate ? " is-animating" : ""}`}
          style={{ transform: `translate3d(calc(${-position * 100}% + ${dragOffset}px), 0, 0)` }}
          onTransitionEnd={onTransitionEnd}
        >
          {track.map(({ section, index, clone }, trackIndex) => (
            <div
              key={`${section.title}-${trackIndex}`}
              className="mc-sections__item"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${COUNT}`}
              aria-hidden={clone || index !== active}
            >
              <div className="mc-sections__bg">
                <picture>
                  <source media="(max-width: 50em)" srcSet={section.background.sm} />
                  <img src={section.background.lg} alt={section.alt} width={2500} height={1600} loading="lazy" draggable={false} />
                </picture>
              </div>
              <a
                href={section.href}
                className="mc-sections__link"
                tabIndex={clone || index !== active ? -1 : undefined}
                draggable={false}
              >
                <div className="mc-sections__counter">
                  <span>{pad(index + 1)}</span>
                  <span className="mc-sections__total">{pad(COUNT)}</span>
                </div>
                <h3 className="mc-sections__title">{section.title}</h3>
                {"gallery" in section && section.gallery ? (
                  <CardGallery images={section.gallery as readonly GalleryImage[]} portrait={"portrait" in section && !!section.portrait} />
                ) : (
                  <div className={`mc-sections__image${"portrait" in section && section.portrait ? " mc-sections__image--portrait" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={section.image} alt={section.alt} width={800} height={400} loading="lazy" draggable={false} />
                  </div>
                )}
                <div className="mc-sections__text">
                  <p>{section.text}</p>
                </div>
                <div className="mc-sections__footer">
                  <span className="mc-read-more" data-hover={section.cta}>
                    <span>{section.cta}</span>
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
