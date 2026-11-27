# moncalisse.com/en — page brief

Source: https://www.moncalisse.com/en (custom "arcocms" CMS, jQuery + GSAP ScrollTrigger + Splide, Tailwind v3 utilities + BEM CSS).
Local route: `/en` (`src/app/en/page.tsx`); `/` redirects to `/en`.
Screenshots: `docs/design-references/moncalisse/` (`d-*` = 1440×900, `m-*` = 390×844, `hero-<scrollY>` = logo transition, `*-menu*`, `*-slide*`).

## Tokens
- Colors: bg `#faf8f1`, text/primary `#271002`, white `#fcfcfc`, contrast `#ad9b87`, contrast-dark `#6e5d4b`, news panel `#ded8cf`.
- Fonts (Adobe Typekit kit `ndv2qqe`): **termina** 400/500/700 (body, UI), **canto** 400 (all titles, uppercase, line-height 1).
- Content font-size = 0.9 × 16 = 14.4px, line-height 1.6.
- `--vpad` (gutter + section unit): 25.6px <576 · 40.96px ≥576 · 50.688px ≥800 · 55.296px ≥960.
- Container: max 1200px content + `--vpad` side padding. Spacing utilities: lg = 2×vpad, md = vpad, sm = vpad/2.
- Titles: title2 `clamp(35.81px, 4.2vw, 60.16px)`, title3 `clamp(34.18px, 3.4vw, 41.78px)`, slide title `clamp(32px, 3.2vw, 44.8px)`, menu items `clamp(18.4px, 2vw, 28px)`.

## Grid
24-col grid at ≥800 (2-col strips) / ≥960 (3-col strips); below, columns stack (flex column, row-gap vpad). Column span = 12 (2-col) or 8 (3-col) adjusted by `--w1/--w2`. Gutter margins: 2-col each side vpad/2; 3-col outer margins vpad×2/3, middle vpad/3 each side.
Empty columns hide when stacked.

## Sections (desktop 1440)
1. Header fixed 100px: lang IT|EN|DE (hidden <576), centered logo 230×42 (150×30 mobile), burger 36px. White over hero; after scrolling half the hero: cream bg + dark text + logo visible.
2. Hero 100dvh: 3-image fade slider (autoplay 5s, 2s fade, dots), parallax drift. Big white logo fixed at center shrinks into the header logo across scroll 0→vh/2 (mark shrinks + fades). Weather widget bottom-right (rgba(0,0,0,.6), "Moncalisse Vineyard 5.0°C 0.0 m/s 70.1%").
3. Title strip "Moncalisse, High-altitude Trentodoc at its finest" (w1:7 → 19/5 cols), mt-lg mb-md.
4. Intro text (cols 2/15/7) + animated logo GIF 200×200 centered in col 3.
5. "In the heart of the land" (cols 7/9/8 with w1:-1) title / text / bottle photo; mt-lg mb-lg.
6. Full-width-in-container vineyard image (1200 wide, ~652 tall) with pt-md pb-md; scroll scale 1.3→1.
7. "Force of nature" (cols 8/7/9; w2:-1): image / title / text + "Our origins" read-more.
8. News panel (#ded8cf, 2-col w1:3 → 15/9): pretitle "NEWS", title3, text, "Read the article"; poster image right.
9. Sections slider (full-bleed, min-height 100dvh − header): background image + centered cream card (max 560px) with counter 0N/04, title, 2:1 image, text, read-more; paging tabs bottom (white uppercase, active bold). Slide transition 2s.
10. Footer: shortcuts / centered logo / socials; address, hours, phone + email; round "to top" button 64.8px; bottom bar with border-top: copy | legal links | credits.

## Interactions
- Age gate modal on first visit (cookie `agegate`, 60 days): blurred vineyard backdrop, logo, copy, YES (sets cookie) / NO (→ google.com).
- Menu overlay: hero image strip on top, 5 columns (title + 2:3 image) desktop; 2-col wrap mobile; lang links on mobile; "News & Awards" + socials footer. Burger → X.
- Reveals: `anima--bottom-in` fade + translateY(5vh) → 0 over 0.6s cubic-bezier(.645,.045,.355,1); column 2 delay .5s, column 3 delay 1s; resets when scrolled back above.
- Titles split into words, opacity .1 → 1 staggered 0.1s when entering viewport (reset on leave back).
- read-more hover: text slides out right, duplicate slides in from left, color → contrast.
- Footer link hover: underline appears, color → contrast. To-top: inverts to outline.

## Assets
Local under `public/sites/moncalisse/` mirroring source paths `/img/*` and `/media/*` (AVIF verified as `image/avif`).

## Not reproduced
- Third-party cookie banner (cookie.arcocms.it) and analytics.
- Live weather data (static snapshot values from capture).
- Typekit fonts are domain-licensed; the kit stylesheet is linked; local fallback faces are used where the kit refuses the origin.
