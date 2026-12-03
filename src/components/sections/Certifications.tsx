import { config } from "../../config";
import SectionHead from "../SectionHead";
import "./Experience.css";

/* Certifications & training, laid out like the Experience ledger. */
export default function Certifications() {
  return (
    <section className="section experience certs-sec" id="certifications" aria-labelledby="certs-title">
      <div className="wrap">
        <SectionHead title="Certifications" />

        <div className="grid experience__layout">
          <h2 id="certs-title" className="display experience__title" data-reveal="lines" data-scrub="fill">
            <span className="mask">
              <span>What I've</span>
            </span>
            <span className="mask" style={{ ["--i" as string]: 1 }}>
              <span>
                <span className="it">earned</span>
              </span>
            </span>
          </h2>

          <ol className="ledger">
            {config.certifications.map((c, i) => (
              <li key={c.name} className="ledger__row" data-reveal style={{ ["--d" as string]: i % 3 }}>
                <span className="ledger__period label num">{c.date}</span>
                <div className="ledger__what">
                  <h3>{c.name}</h3>
                  <p className="tone-muted">{c.by}</p>
                </div>
                <div className="ledger__note">
                  {c.credentialId && (
                    <p className="ledger__cred">
                      <span className="label">Credential ID</span>
                      <span className="ledger__cred-id">{c.credentialId}</span>
                    </p>
                  )}
                  {c.url && (
                    <a className="link ledger__link" href={c.url} target="_blank" rel="noreferrer">
                      View certificate <span className="arrow" aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
