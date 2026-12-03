import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import ProjectCover from "../components/ProjectCover";
import Roll from "../components/Roll";
import Marquee from "../components/Marquee";
import Contact from "../components/sections/Contact";
import { config, projectBySlug } from "../config";
import { useReveal } from "../hooks/useReveal";
import { useMotion } from "../hooks/useMotion";
import { getLenis, resetScroll } from "../lib/lenis";
import "../components/sections/Work.css";
import "./Project.css";

/*
  One page per project.
  Black opening band (title, subtitle, facts), a framed hero screenshot that sits half on the
  black and half on the white, what I did as cards, the stack as a moving band, the screenshots
  as framed cards you can open full screen, and a big card for the next project.
*/
export default function Project() {
  const { slug = "" } = useParams();
  const p = projectBySlug(slug);
  const all = config.projects;
  const i = p ? all.indexOf(p) : -1;
  const next = i >= 0 ? all[(i + 1) % all.length] : undefined;
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (!p) return;
    document.title = `${p.title} · Kisshia De Jesus`;
    resetScroll();
    setOpen(null);
    return () => {
      document.title = "Kisshia De Jesus · Business Analytics & Design";
    };
  }, [p]);
  useMotion([slug]);
  useReveal([slug]);

  const count = p?.images.length ?? 0;
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + count) % count)), [count]);

  // the full-screen viewer: Esc closes, arrows step, the page stops scrolling underneath
  useEffect(() => {
    if (open === null) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [open, step]);

  if (!p || !next) return <Navigate to="/work" replace />;

  const hasShots = p.images.length > 0;
  const gallery = p.images.slice(1);
  const facts = [
    { k: "Role", v: p.role },
    ...(p.team ? [{ k: "Team", v: p.team }] : []),
    { k: "When", v: p.period },
    { k: "Type", v: p.category },
  ];

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" className="pcase" key={p.slug}>
        {/* ── opening band ─────────────────────────── */}
        <div className="pcase__top inverse">
          <div className="wrap">
            <Link to="/work" className="pcase__back label roll-host">
              ← <Roll>All work</Roll>
            </Link>

            <h1 className="pcase__title">
              <span className="pcase__title-main" data-reveal data-split>
                {p.title}
              </span>
              <span className="pcase__title-sub it" data-reveal data-split style={{ ["--d" as string]: 3 }}>
                {p.subtitle}
              </span>
            </h1>

            <div className="pcase__intro">
              <p className="pcase__summary" data-reveal data-split>
                {p.summary}
              </p>
              <div className="pcase__side" data-reveal style={{ ["--d" as string]: 3 }}>
                <dl className="pcase__facts">
                  {facts.map((f) => (
                    <div key={f.k}>
                      <dt className="label">{f.k}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </dl>
                {p.links.length > 0 && (
                  <div className="pcase__links">
                    {p.links.map((l, k) => (
                      <a
                        key={l.url}
                        className={`btn roll-host${k === 0 ? " btn--solid" : ""}`}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        data-magnetic
                      >
                        <Roll>{l.label}</Roll> <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── hero screenshot, framed, straddling black and white ── */}
        <div className="pcase__stage">
          <div className="wrap">
            <figure className="pcase__frame pcase__frame--hero" data-reveal="wipe">
              {hasShots ? (
                <button type="button" className="pcase__zoom" onClick={() => setOpen(0)} data-cursor="Open" aria-label="Open screenshot full screen">
                  <ProjectCover project={p} index={i} />
                </button>
              ) : (
                <ProjectCover project={p} index={i} />
              )}
            </figure>
          </div>
        </div>

        {/* ── what I did ───────────────────────────── */}
        <section className="wrap pcase__did" aria-labelledby="did">
          <h2 id="did" className="pcase__h2" data-reveal="lines">
            <span className="mask">
              <span>
                What I <span className="it">did</span>
              </span>
            </span>
          </h2>
          <ul className="pcase__cards">
            {p.highlights.map((h, k) => (
              <li key={k} className="pcase__card" data-reveal style={{ ["--d" as string]: k % 3 }}>
                <span className="pcase__star" aria-hidden="true">
                  ✦
                </span>
                <p>{h}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── the stack, as a moving band ──────────── */}
        <div className="pcase__band" aria-label={`Built with ${p.stack.join(", ")}`}>
          <Marquee words={[...p.stack, ...p.stack].slice(0, Math.max(6, p.stack.length))} />
        </div>

        {/* ── more screenshots, as framed cards ────── */}
        {gallery.length > 0 && (
          <section className="wrap pcase__gallery-sec" aria-labelledby="look">
            <div className="pcase__gallery-head">
              <h2 id="look" className="pcase__h2" data-reveal="lines">
                <span className="mask">
                  <span>
                    A closer <span className="it">look</span>
                  </span>
                </span>
              </h2>
              <p className="label" data-reveal>
                Click any screen to open it
              </p>
            </div>
            <div className={`pcase__gallery pcase__gallery--${gallery.length}`}>
              {gallery.map((src, k) => (
                <figure key={src} className="pcase__frame" data-reveal="wipe" style={{ ["--d" as string]: k % 2 }}>
                  <button type="button" className="pcase__zoom" onClick={() => setOpen(k + 1)} data-cursor="Open" aria-label={`Open screenshot ${k + 2} full screen`}>
                    <ProjectCover project={p} index={i} shot={k + 1} />
                  </button>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* ── next project: a big centred title; a preview of it floats after the cursor ── */}
        <Link
          to={`/work/${next.slug}`}
          className="pnext"
          data-cursor="Open"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
          }}
        >
          <span className="pnext__label label" data-reveal>
            Up next
          </span>
          <span className="pnext__title" data-reveal data-split>
            {next.title}
          </span>
          <span className="pnext__sub it" data-reveal style={{ ["--d" as string]: 2 }}>
            {next.subtitle}
          </span>
          <span className="pnext__go" aria-hidden="true" data-reveal style={{ ["--d" as string]: 3 }}>
            →
          </span>
          <span className="pnext__float" aria-hidden="true">
            <ProjectCover project={next} index={all.indexOf(next)} />
          </span>
        </Link>
      </main>
      <Contact />

      {/* ── full-screen viewer ─────────────────────── */}
      {open !== null && hasShots && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${p.title} screenshot ${open + 1} of ${count}`} onClick={() => setOpen(null)}>
          <img src={p.images[open]} alt={`${p.title}, screen ${open + 1}`} onClick={(e) => e.stopPropagation()} />
          <div className="lightbox__bar label" onClick={(e) => e.stopPropagation()}>
            {count > 1 && (
              <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot">
                ←
              </button>
            )}
            <span>
              {open + 1} / {count}
            </span>
            {count > 1 && (
              <button type="button" onClick={() => step(1)} aria-label="Next screenshot">
                →
              </button>
            )}
            <button type="button" className="lightbox__close" onClick={() => setOpen(null)} aria-label="Close">
              Close ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
