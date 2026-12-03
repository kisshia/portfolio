import { useState } from "react";
import { config, gmailHref } from "../../config";
import SectionHead from "../SectionHead";
import Roll from "../Roll";
import ThrowLetters from "../ThrowLetters";
import { scrollToId } from "../../lib/lenis";
import "./Contact.css";

const { contact, person } = config;

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = contact.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button type="button" className="contact__copy label" onClick={copy} data-magnetic>
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <ThrowLetters text={person.firstName} className="footer__mark it" />
        <div className="footer__row label">
          <span>
            © {year} {person.fullName}
          </span>
          <a
            href="#top"
            className="link"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("top");
            }}
          >
            Back to top <span className="arrow" aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Contact() {
  const links = [
    { label: "LinkedIn", href: contact.linkedin, handle: "in/kisshiadejesus" },
    { label: "GitHub", href: contact.github, handle: "@kisshia" },
    { label: "Instagram", href: contact.instagram, handle: "@kisshia.jpeg" },
    { label: "Résumé", href: contact.resume, handle: "PDF" },
  ].filter((l) => l.href);

  return (
    <div className="inverse contact-wrap" data-scrub="chapter">
      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <SectionHead n="06" title="Contact" aside={person.status} />

          <h2 id="contact-title" className="contact__title" data-reveal="lines" data-scrub="fill">
            <span className="mask">
              <span>Let's</span>
            </span>
            <span className="mask" style={{ ["--i" as string]: 1 }}>
              <span className="it">talk.</span>
            </span>
          </h2>

          <div className="grid contact__grid">
            <div className="contact__email" data-reveal>
              <p className="label">Email</p>
              <a className="contact__address" href={gmailHref(contact.email)} target="_blank" rel="noreferrer">
                {contact.email}
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
              <div className="contact__actions">
                <CopyEmail />
                <a className="label link" href={`mailto:${contact.email}`}>
                  Open in mail app
                </a>
              </div>
            </div>

            <ul className="contact__links" data-reveal style={{ ["--d" as string]: 1 }}>
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="roll-host">
                    <Roll>{l.label}</Roll>
                    <span className="tone-muted">{l.handle}</span>
                    <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
