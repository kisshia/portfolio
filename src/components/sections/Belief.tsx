import { config } from "../../config";
import "./Belief.css";

/*
  "I believe data is ___" as its own chapter. The section holds the screen while you
  scroll, and each scroll step swaps in the next word; it lets go after the last one.
  The step is set from scroll progress in src/hooks/useMotion.ts (data-scrub="pin" + data-steps).
*/
export default function Belief() {
  const words = config.about.beliefs;
  return (
    <section className="belief-sec inverse" aria-label={`I believe data is ${words.join(", ")}.`}>
      <div className="belief-sec__pin" data-scrub="pin" data-steps style={{ ["--n" as string]: words.length }}>
        <div className="belief-sec__sticky wrap" aria-hidden="true">
          <p className="label belief-sec__label">A belief</p>
          <p className="belief-sec__lead">I believe data is</p>
          <div className="belief-sec__words">
            {words.map((w, i) => (
              <span key={w} className="belief-sec__word it" data-i={i}>
                {w}.
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
