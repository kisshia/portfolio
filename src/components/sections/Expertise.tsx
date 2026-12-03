import { config } from "../../config";
import SectionHead from "../SectionHead";
import "./Expertise.css";

export default function Expertise() {
  return (
    <section className="section expertise" id="expertise" aria-labelledby="expertise-title">
      <div className="wrap">
        <SectionHead n="02" title="Expertise" />

        <div className="grid expertise__intro">
          <h2 id="expertise-title" className="display" data-reveal="lines" data-scrub="fill">
            <span className="mask">
              <span>Analysis,</span>
            </span>
            <span className="mask" style={{ ["--i" as string]: 1 }}>
              <span>
                <span className="it">by</span> design
              </span>
            </span>
          </h2>
          <p className="expertise__lede" data-reveal data-split style={{ ["--d" as string]: 2 }}>
            Four areas I work across.{" "}
            <span className="tone-muted">Data is where I'm headed; design and frontend are how I make it usable.</span>
          </p>
        </div>

        <ol className="expertise__list">
          {config.expertise.map((x, i) => (
            <li key={x.title} className="expertise__row" data-reveal style={{ ["--d" as string]: i % 2 }}>
              <h3 className="expertise__title">{x.title}</h3>
              <p className="expertise__line">{x.line}</p>
              <p className="expertise__tools">
                <span className="sr-only">Tools: </span>
                {x.tools.join(" / ")}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
