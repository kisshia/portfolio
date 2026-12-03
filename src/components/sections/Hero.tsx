import { config } from "../../config";
import Monogram from "../Monogram";
import { scrollToId } from "../../lib/lenis";
import Roll from "../Roll";
import "./Hero.css";
import FollowingEyes from "../FollowingEyes";

const { person, headline, personality } = config;

/* small pictures that sit inside the headline sentence */
function Chip({ kind }: { kind: "data" | "ui" | "portrait" }) {
  if (kind === "portrait") {
    if (!person.avatar) return null;
    return (
      <span className={`chip chip--photo${person.portraitColor ? " is-color" : ""}`} aria-hidden="true">
        <img src={person.avatar} alt="" />
      </span>
    );
  }
  return (
    <span className={`chip chip--${kind}`} aria-hidden="true">
      {kind === "data" ? (
        <svg viewBox="0 0 48 28">
          <rect x="7" y="15" width="5" height="8" />
          <rect x="15" y="10" width="5" height="13" />
          <rect x="23" y="13" width="5" height="10" />
          <rect x="31" y="6" width="5" height="17" />
          <path d="M6 9 L17 6 L26 8 L40 3" fill="none" strokeWidth="1.6" />
        </svg>
      ) : (
        <svg viewBox="0 0 48 28">
          <rect x="6" y="4" width="36" height="20" fill="none" strokeWidth="1.6" />
          <path d="M6 9h36" strokeWidth="1.6" />
          <rect x="10" y="12" width="13" height="8" />
          <path d="M26 13h12M26 17h8" strokeWidth="1.6" />
        </svg>
      )}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="hero inverse" id="top" aria-label="Introduction">
      <div className="wrap">
        <div className="hero__meta label">
          <span>Portfolio</span>
          <span className="hero__meta-mid">{person.direction}</span>
          <span>{person.location.replace("Philippines", "PH")}</span>
        </div>

        {/* the full name, centred on one line (two on phones), rising in letter by letter */}
        <h1 className="hero__name" aria-label={person.fullName}>
          {person.fullName
            .split(" ")
            .map((word, w, words) => {
              const before = words.slice(0, w).join("").length;
              return (
                // title case, all italic, in the serif
                <span className="hero__word it" key={w} aria-hidden="true">
                  {word.split("").map((l, i) => (
                    <span className="hero__letter" key={i} style={{ ["--i" as string]: before + i }}>
                      <span>{l}</span>
                    </span>
                  ))}
                </span>
              );
            })}
        </h1>

        <div className="hero__stage">
          <div className="hero__left">
            <p className="hero__headline" data-reveal data-split>
              {headline.map((h, k) =>
                h.chip ? (
                  <Chip key={k} kind={h.chip} />
                ) : (
                  <span key={k} className={[h.muted && "tone-muted", h.italic && "it"].filter(Boolean).join(" ") || undefined}>
                    {h.text}{" "}
                  </span>
                )
              )}
            </p>
          </div>

          <figure className={`hero__portrait is-${person.portraitStyle}${person.portraitColor ? " is-color" : ""}`}>
            {person.portrait ? (
              <div className="hero__frame">
                <FollowingEyes alt={`${person.fullName}'s Memoji at a laptop`} />
              </div>
            ) : (
              <div className="hero__placeholder" role="img" aria-label={`${person.fullName}, portrait coming soon`}>
                <Monogram size={64} title="" />
                <span className="label">Photo coming soon</span>
              </div>
            )}
          </figure>

          <div className="hero__right">
            <p className="hero__status label">{person.status}</p>
            <div className="hero__ctas">
              <a
                href="#work"
                className="btn btn--solid roll-host"
                data-magnetic
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("work");
                }}
              >
                <Roll>See my work</Roll> <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#contact"
                className="btn roll-host"
                data-magnetic
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("contact");
                }}
              >
                <Roll>Get in touch</Roll>
              </a>
            </div>
            <p className="hero__personality">{(personality.join(", ") + ".").replace(/^./, (c) => c.toUpperCase())}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
