import { config } from "../../config";
import SectionHead from "../SectionHead";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHead n="04" title="Experience" />

        <div className="grid experience__layout">
          <h2 id="experience-title" className="display experience__title" data-reveal="lines" data-scrub="fill">
            <span className="mask">
              <span>Where</span>
            </span>
            <span className="mask" style={{ ["--i" as string]: 1 }}>
              <span>
                I've <span className="it">been</span>
              </span>
            </span>
          </h2>

          <ol className="ledger">
            {config.experience.map((e, i) => (
              <li key={e.role + e.org} className="ledger__row" data-reveal style={{ ["--d" as string]: i % 3 }}>
                <span className="ledger__period label num">{e.period}</span>
                <div className="ledger__what">
                  <h3>{e.role}</h3>
                  <p className="tone-muted">{e.org}</p>
                </div>
                <div className="ledger__note">
                  <p>{e.note}</p>
                  {e.tags.length > 0 && <p className="ledger__tags label">{e.tags.join(" · ")}</p>}
                </div>
              </li>
            ))}
          </ol>

        </div>
      </div>
    </section>
  );
}
