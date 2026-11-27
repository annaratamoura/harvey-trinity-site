"use client";

export function ToTop() {
  return (
    <a
      href="#page-content"
      onClick={(event) => {
        event.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <span className="mc-visually-hidden">scroll top</span>
    </a>
  );
}
