"use client";

import { useEffect } from "react";

/**
 * Page-wide scroll effects mirroring the source's ScrollTrigger setup:
 * - `.mc-reveal`: fade/slide in when the top passes `bottom - min(h/4, 100px)`, reset when scrolled back below.
 * - `.mc-split`: title words fade from .1 → 1 when the top passes `bottom - 50px`, reset on leave-back.
 * - `[data-scale-trigger] .mc-figure img`: scale 1.3 → 1 (power1.out) across the trigger's pass, smoothed like scrub: 1.
 */
export function MotionController() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".mc-reveal"));
    const splits = Array.from(document.querySelectorAll<HTMLElement>(".mc-split"));
    const scaleTriggers = Array.from(document.querySelectorAll<HTMLElement>("[data-scale-trigger]")).map((trigger) => ({
      trigger,
      images: Array.from(trigger.querySelectorAll<HTMLImageElement>(".mc-figure img")),
      current: 1.3,
    }));

    const vh = () => window.innerHeight;

    // Initial state: everything that starts below its trigger line waits.
    for (const el of reveals) {
      const rect = el.getBoundingClientRect();
      if (rect.top >= vh() - Math.min(rect.height / 4, 100)) el.classList.add("is-waiting");
    }

    let frame = 0;
    let animating = false;

    const targetScale = (trigger: HTMLElement) => {
      const rect = trigger.getBoundingClientRect();
      const offsetTop = rect.top + window.scrollY;
      const startLine = Math.min(offsetTop, vh());
      const start = offsetTop - startLine;
      const end = offsetTop + rect.height;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
      const eased = 1 - (1 - p) * (1 - p);
      return 1.3 - 0.3 * eased;
    };

    const tick = () => {
      frame = 0;
      const h = vh();
      for (const el of reveals) {
        const rect = el.getBoundingClientRect();
        if (rect.top < h - Math.min(rect.height / 4, 100)) el.classList.remove("is-waiting");
        else if (rect.top > h) el.classList.add("is-waiting");
      }
      for (const el of splits) {
        const top = el.getBoundingClientRect().top;
        if (top < h - 50) el.classList.add("is-in");
        else el.classList.remove("is-in");
      }
      animating = false;
      for (const item of scaleTriggers) {
        const target = targetScale(item.trigger);
        const next = item.current + (target - item.current) * 0.08;
        item.current = Math.abs(target - next) < 0.0005 ? target : next;
        if (item.current !== target) animating = true;
        for (const img of item.images) img.style.transform = `scale(${item.current.toFixed(4)})`;
      }
      if (animating) frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Start scale values at their current targets so nothing jumps on load.
    for (const item of scaleTriggers) item.current = targetScale(item.trigger);
    tick();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
