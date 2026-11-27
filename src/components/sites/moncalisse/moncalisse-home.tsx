import { Fragment, type CSSProperties, type ReactNode } from "react";
import "./moncalisse.css";
import {
  asset,
  footer,
  forceOfNature,
  legacy,
  legacyIntro,
  legacyImage,
  heartOfTheLand,
  intro,
  socials,
  vineyardImage,
  letterImage,
} from "./content";
import { Hero } from "./hero";
import { MotionController } from "./motion-controller";
import { SectionsSlider } from "./sections-slider";
import { SiteGate } from "./site-gate";
import { SiteHeader } from "./site-header";
import { ToTop } from "./to-top";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Title whose words fade in one after another (source: GSAP SplitText, opacity .1 → 1). */
function SplitTitle({ text, as: Tag = "h2", className }: { text: string; as?: "h2" | "h3"; className: string }) {
  const words = text.split(" ");
  return (
    <Tag className={`${className} mc-split`}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="mc-word" style={{ "--i": i } as Vars}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

function Column({
  n,
  children,
  className = "",
  reveal = false,
  scale = false,
}: {
  n: 1 | 2 | 3;
  children?: ReactNode;
  className?: string;
  reveal?: boolean;
  scale?: boolean;
}) {
  const classes = ["mc-col", `mc-col--${n}`, reveal && "mc-reveal", !children && "mc-col--empty", className]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={classes} data-scale-trigger={scale ? "" : undefined}>
      <div className="mc-col__content">{children}</div>
    </div>
  );
}

function ResponsiveImage({
  sm,
  lg,
  width,
  height,
  alt = "",
  breakpoint = "(max-width: 700px)",
}: {
  sm: string;
  lg: string;
  width: number;
  height: number;
  alt?: string;
  breakpoint?: string;
}) {
  return (
    <picture>
      <source media={breakpoint} srcSet={sm} type="image/avif" />
      <img src={lg} alt={alt} width={width} height={height} loading="lazy" role={alt ? undefined : "presentation"} />
    </picture>
  );
}

export function MoncalisseHome() {
  return (
    <div className="mc">
      <a className="mc-skip" href="#main-content">
        Skip to main content
      </a>
      <SiteGate />
      <SiteHeader />

      <main id="page-content">
        <Hero />
        <span id="main-content" />

        {/* Title */}
        <section className="mc-cols mc-cols--2 mc-mt-lg mc-mb-md" style={{ "--w1": 7 } as Vars}>
          <div className="mc-container">
            <Column n={1}>
              <SplitTitle className="mc-title2" text={intro.title} />
            </Column>
            <Column n={2} />
          </div>
        </section>

        {/* Intro */}
        <section className="mc-cols mc-cols--3" style={{ "--w1": -6, "--w2": 1 } as Vars}>
          <div className="mc-container">
            <Column n={1} />
            <Column n={2} reveal className="mc-col--v-center mc-col--pad-sm">
              <div className="mc-text">
                {intro.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Column>
            <Column n={3}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="mc-intro-logo" src={asset("/ht/img/loading.gif")} alt="" width={200} height={200} />
            </Column>
          </div>
        </section>

        {/* In the heart of the land */}
        <section className="mc-cols mc-cols--3 mc-mt-lg mc-mb-lg" id="the-house" style={{ "--w1": -1, "--w2": 0 } as Vars}>
          <div className="mc-container">
            <Column n={1}>
              <SplitTitle className="mc-title2" text={heartOfTheLand.title} />
            </Column>
            <Column n={2} reveal>
              <div className="mc-text">
                {heartOfTheLand.paragraphs.map((p, i) => (
                  <p key={i}>{p ?? " "}</p>
                ))}
              </div>
            </Column>
            <Column n={3} reveal scale>
              <figure className="mc-figure mc-figure--left">
                <ResponsiveImage {...heartOfTheLand.image} />
              </figure>
            </Column>
          </div>
        </section>

        {/* Vineyard image */}
        <section className="mc-image-strip mc-mt-lg mc-mb-lg" id="mendoza">
          <div className="mc-container">
            <div className="mc-image-strip__data mc-reveal" data-scale-trigger="">
              <figure className="mc-figure">
                <picture>
                  <source media="(max-width: 800px)" srcSet={vineyardImage.sm} type="image/avif" />
                  <source media="(max-width: 1600px)" srcSet={vineyardImage.md} type="image/avif" />
                  <img
                    src={vineyardImage.lg}
                    alt=""
                    role="presentation"
                    width={vineyardImage.width}
                    height={vineyardImage.height}
                    loading="lazy"
                  />
                </picture>
              </figure>
            </div>
          </div>
        </section>

        {/* Force of nature */}
        <section className="mc-cols mc-cols--3 mc-mb-lg" id="the-man" style={{ "--w1": 0, "--w2": -1 } as Vars}>
          <div className="mc-container">
            <Column n={1} reveal scale>
              <figure className="mc-figure mc-figure--left">
                <ResponsiveImage {...forceOfNature.image} />
              </figure>
            </Column>
            <Column n={2} className="mc-col--mobile-first">
              <SplitTitle className="mc-title2" text={forceOfNature.title} />
            </Column>
            <Column n={3} reveal>
              <div className="mc-text">
                {forceOfNature.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                <p>
                  <br />
                  {forceOfNature.paragraphAfterBreak}
                </p>
                <p>{" "}</p>
                <p>
                  <a className="mc-read-more" href={forceOfNature.link.href} data-hover={forceOfNature.link.label}>
                    <span>{forceOfNature.link.label}</span>
                  </a>
                </p>
              </div>
            </Column>
          </div>
        </section>

        {/* Legacy title */}
        <section className="mc-cols mc-cols--2 mc-mt-lg mc-mb-md" id="legacy" style={{ "--w1": 7 } as Vars}>
          <div className="mc-container">
            <Column n={1}>
              <SplitTitle className="mc-title2" text={legacyIntro.title} />
            </Column>
            <Column n={2} />
          </div>
        </section>

        {/* Legacy intro */}
        <section className="mc-cols mc-cols--3" style={{ "--w1": -6, "--w2": 1 } as Vars}>
          <div className="mc-container">
            <Column n={1} />
            <Column n={2} reveal className="mc-col--v-center mc-col--pad-sm">
              <div className="mc-text">
                {legacyIntro.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Column>
            <Column n={3}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="mc-intro-logo" src={asset("/ht/img/loading.gif")} alt="" width={200} height={200} />
            </Column>
          </div>
        </section>

        {/* Legacy image strip */}
        <section className="mc-image-strip mc-mt-lg mc-mb-lg">
          <div className="mc-container">
            <div className="mc-image-strip__data mc-reveal" data-scale-trigger="">
              <figure className="mc-figure">
                <picture>
                  <source media="(max-width: 800px)" srcSet={legacyImage.sm} type="image/jpeg" />
                  <source media="(max-width: 1600px)" srcSet={legacyImage.md} type="image/jpeg" />
                  <img
                    src={legacyImage.lg}
                    alt="The seven Covenant Cellars bottles"
                    width={legacyImage.width}
                    height={legacyImage.height}
                    loading="lazy"
                  />
                </picture>
              </figure>
            </div>
          </div>
        </section>

        {/* The legacy */}
        <section className="mc-cols mc-cols--3 mc-mb-lg" style={{ "--w1": -1, "--w2": 0 } as Vars}>
          <div className="mc-container">
            <Column n={1}>
              <SplitTitle className="mc-title2 mc-title2--half" text={legacy.title} />
            </Column>
            <Column n={2} reveal>
              <div className="mc-text">
                {legacy.paragraphs.map((p, i) => (
                  <p key={i}>{p ?? " "}</p>
                ))}
              </div>
            </Column>
            <Column n={3} reveal scale>
              <figure className="mc-figure mc-figure--left">
                <ResponsiveImage {...legacy.image} />
              </figure>
            </Column>
          </div>
        </section>

        {/* Legacy video */}
        <section className="mc-letter-strip mc-mb-lg" id="film">
          <div className="mc-container">
            <div className="mc-letter-strip__data mc-reveal">
              <figure className="mc-figure">
                <video
                  className="mc-video"
                  src={asset("/ht/video/larry-final.mp4")}
                  poster={asset("/ht/video/larry-final-poster.jpg")}
                  controls
                  playsInline
                  preload="metadata"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Sections slider */}
        <section className="mc-reveal mc-mb-lg" id="prelude" aria-label="Discover Harvey Trinity">
          <SectionsSlider />
        </section>
        {/* Letter image */}
        <section className="mc-letter-strip mc-mb-lg" id="letters">
          <div className="mc-container">
            <div className="mc-letter-strip__data mc-reveal" data-scale-trigger="">
              <figure className="mc-figure">
                <picture>
                  <source media="(max-width: 800px)" srcSet={letterImage.sm} type="image/jpeg" />
                  <source media="(max-width: 1600px)" srcSet={letterImage.md} type="image/jpeg" />
                  <img
                    src={letterImage.lg}
                    alt={letterImage.alt}
                    width={letterImage.width}
                    height={letterImage.height}
                    loading="lazy"
                  />
                </picture>
              </figure>
            </div>
          </div>
        </section>

      </main>

      <footer className="mc-footer" id="page-footer">
        <div className="mc-container">
          <div className="mc-footer__data-wrap">
            <div className="mc-footer__top">
              <nav className="mc-footer__nav" aria-label="Shortcuts">
                <ul>
                  {footer.shortcuts.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mc-footer__logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="mc-footer__logo-mark" src={asset("/ht/img/harvey-trinity-mark.svg")} alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="mc-footer__logo-word" src={asset("/ht/img/harvey-trinity.svg")} alt="Harvey Trinity" />
              </div>
              <aside className="mc-footer__nav mc-footer__nav--right">
                <ul>
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${social.label}. Open in new window`}
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
            <div className="mc-footer__mid">
              <div className="mc-footer__data">
                <p>
                  Mendoza, Argentina
                  <br />
                  The Woodlands, Texas <span>(United States)</span>
                  <br />
                  Harvey Trinity
                </p>
                <p>
                  Prelude: January 2027
                  <br />
                  The Covenants: 2028
                </p>
                <p>
                  <em>Say what you mean while it is still full.</em>
                  <br />
                  <a href="mailto:hello@harveytrinity.com">hello@harveytrinity.com</a>
                </p>
              </div>
              <aside className="mc-footer__to-top">
                <ToTop />
              </aside>
            </div>
          </div>
        </div>
        <div className="mc-container">
          <div className="mc-footer__bottom">
            <p className="mc-footer__copy">© Harvey Trinity. From a life lived with the whole heart.</p>
            <nav className="mc-footer__legal" aria-label="Legal">
              <ul>
                {footer.legal.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <aside className="mc-footer__credits">
              <a href={footer.credits.href} target="_blank" rel="noopener" title={footer.credits.title}>
                <span>Site by</span> <span>Anna Moura</span>
              </a>
            </aside>
          </div>
        </div>
      </footer>

      <MotionController />
    </div>
  );
}
