import { config } from "../../config";
import SectionHead from "../SectionHead";
import "./About.css";

const { about } = config;

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      {/* the statement, then the two paragraphs, hold the screen until every word has inked in */}
      <div className="about__pin" data-scrub="pin" data-panels>
        <div className="about__sticky wrap">
          <SectionHead n="01" title="About" />
          <div className="about__panels">
            <div className="about__panel" data-panel>
              <h2 id="about-title" className="about__statement" data-split="scroll">
                {about.statement.map((s, k) =>
                  s.tone === "italic" ? (
                    <span key={k} className="it">
                      {s.text}
                    </span>
                  ) : (
                    <span key={k} className={s.tone === "muted" ? "tone-muted" : undefined}>
                      {s.text}
                    </span>
                  )
                )}
              </h2>
            </div>
            <div className="about__panel about__panel--body" data-panel>
              {about.body.map((p, k) => (
                <p key={k} className="about__para" data-split="scroll">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
