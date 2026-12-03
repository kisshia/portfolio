import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import ProjectCover from "../components/ProjectCover";
import Contact from "../components/sections/Contact";
import { Link } from "react-router-dom";
import Roll from "../components/Roll";
import { config } from "../config";
import { useReveal } from "../hooks/useReveal";
import { useMotion } from "../hooks/useMotion";
import { resetScroll } from "../lib/lenis";
import "../components/sections/Work.css";
import "./Works.css";

const FILTERS = ["All", "Analytics", "Web", "Mobile"] as const;
type Filter = (typeof FILTERS)[number];

export default function Works() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = useMemo(
    () =>
      config.projects
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => filter === "All" || p.tags.includes(filter)),
    [filter]
  );

  useEffect(() => {
    document.title = "Work · Kisshia De Jesus";
    resetScroll();
    return () => {
      document.title = "Kisshia De Jesus · Business Analytics & Design";
    };
  }, []);
  useMotion([filter]);
  useReveal([filter]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" className="works">
        <div className="works__hero inverse">
        <div className="wrap">
          <h1 className="works__title" data-reveal="lines">
            <span className="mask">
              <span>
                All <span className="it">works</span>
              </span>
            </span>
          </h1>

          <div className="works__filters" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`works__filter${filter === f ? " is-on" : ""}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        </div>
        <div className="wrap">

          <ul className="works__grid" key={filter}>
            {list.map(({ p, i }, k) => (
              <li key={p.slug} className="wcard inverse" data-reveal style={{ ["--d" as string]: k % 2 }}>
                <Link to={`/work/${p.slug}`} className="wcard__media" data-cursor="View" tabIndex={-1} aria-hidden="true">
                  <ProjectCover project={p} index={i} />
                </Link>
                <p className="wcard__kicker label num">
                  <span>{p.category}</span>
                  <span>{p.period}</span>
                </p>
                <h2 className="wcard__title" data-reveal data-split>
                  {p.title}
                </h2>
                <p className="wcard__summary">{p.summary}</p>
                <p className="wcard__role label">{p.role}</p>
                <Link className="wcard__link roll-host" to={`/work/${p.slug}`}>
                  <Roll>Read the case study</Roll> <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Contact />
    </>
  );
}
