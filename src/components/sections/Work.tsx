import { Link } from "react-router-dom";
import { config, featuredProjects } from "../../config";
import SectionHead from "../SectionHead";
import Roll from "../Roll";
import ProjectCover from "../ProjectCover";
import { getLenis } from "../../lib/lenis";
import "./Work.css";

export function linkLabel(url: string) {
  return url.includes("github.com") ? "View on GitHub" : "Visit project";
}

/*
  Selected work: the top 3 projects as a 3D card carousel.
  The section holds the screen while you scroll; each scroll step turns the next card to the front,
  and the page only moves on after the last card ("See all projects").
  Side cards can be clicked to bring them forward; the arrows and ← → keys work too.
  The card positions are set from scroll progress in src/hooks/useMotion.ts (data-scrub="pin" + data-cards).
*/
export default function Work() {
  const top = featuredProjects();
  const count = top.length + 1; // + the "see all" card

  // scroll the page so that card k is at the front
  const goTo = (k: number) => {
    const el = document.querySelector<HTMLElement>(".cards");
    if (!el) return;
    const r = el.getBoundingClientRect();
    const span = el.offsetHeight - window.innerHeight;
    const target = r.top + window.scrollY + span * (Math.max(0, Math.min(count - 1, k)) / (count - 1));
    const l = getLenis();
    if (l) l.scrollTo(target, { duration: 1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };
  const current = () => Number(document.querySelector<HTMLElement>(".cards")?.dataset.active ?? 0);

  return (
    <section className="work inverse" data-scrub="chapter" id="work" aria-labelledby="work-title">
      <div className="wrap work__intro">
        <SectionHead n="03" title="Top picks" />
        <h2 id="work-title" className="work__title" data-reveal="lines" data-scrub="fill">
          <span className="mask">
            <span>Selected</span>
          </span>
          <span className="mask work__title-2" style={{ ["--i" as string]: 1 }}>
            <span className="it">works</span>
          </span>
        </h2>
      </div>

      <div
        className="cards"
        data-scrub="pin"
        data-cards
        style={{ ["--count" as string]: count }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(current() + 1);
          if (e.key === "ArrowLeft") goTo(current() - 1);
        }}
      >
        <div className="cards__pin">
          <div className="cards__stage">
            {top.map((p, i) => (
              <article
                key={p.slug}
                className="card3d"
                id={`work-${p.slug}`}
                aria-labelledby={`p-${p.slug}`}
                onClickCapture={(e) => {
                  // a side card comes to the front instead of opening
                  if (current() !== i) {
                    e.preventDefault();
                    e.stopPropagation();
                    goTo(i);
                  }
                }}
              >
                <Link to={`/work/${p.slug}`} className="card3d__media" data-cursor="View" tabIndex={-1} aria-hidden="true">
                  <ProjectCover project={p} index={i} />
                </Link>
                <div className="card3d__body">
                  <p className="card3d__kicker label num">
                    <span>{p.category}</span>
                    <span>{p.year}</span>
                  </p>
                  <h3 id={`p-${p.slug}`} className="card3d__title">
                    {p.title}
                  </h3>
                  <p className="card3d__sub it">{p.subtitle}</p>
                  <p className="card3d__summary">{p.summary}</p>
                  <Link to={`/work/${p.slug}`} className="card3d__cta roll-host">
                    <Roll>Read the case study</Roll> <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
            <article
              className="card3d card3d--all"
              onClickCapture={(e) => {
                if (current() !== top.length) {
                  e.preventDefault();
                  e.stopPropagation();
                  goTo(top.length);
                }
              }}
            >
              <Link to="/work" className="card3d__media card3d__media--all" data-cursor="Open" tabIndex={-1} aria-hidden="true">
                <span className="card3d__all-n" aria-hidden="true">→</span>
                <span className="card3d__all-stack">
                  {config.projects
                    .filter((p) => !p.featured)
                    .slice(0, 4)
                    .map((p) => (
                      <span key={p.slug}>{p.title}</span>
                    ))}
                </span>
              </Link>
              <div className="card3d__body">
                <p className="card3d__kicker label num">
                  <span>Index</span>
                  <span>2025 — 2026</span>
                </p>
                <h3 className="card3d__title">See all projects</h3>
                <p className="card3d__sub it">That was the top {top.length}.</p>
                <p className="card3d__summary">
                  Every project from my CV, each with its own page: dashboards, data mining, web and mobile apps.
                </p>
                <Link to="/work" className="card3d__cta roll-host">
                  <Roll>Open the index</Roll> <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </div>

          <div className="cards__hud wrap">
            <button type="button" className="cards__arrow" onClick={() => goTo(current() - 1)} aria-label="Previous project">
              ←
            </button>
            <button type="button" className="cards__arrow" onClick={() => goTo(current() + 1)} aria-label="Next project">
              →
            </button>
            <span className="label cards__hint" aria-hidden="true">
              Scroll to turn
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
