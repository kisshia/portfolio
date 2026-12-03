import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Monogram from "./Monogram";
import ThemeToggle from "./ThemeToggle";
import Roll from "./Roll";
import { getLenis, scrollToId } from "../lib/lenis";
import "./Header.css";

export const NAV = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string>("");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - lastY.current;
      if (Math.abs(d) > 6) {
        // a jump (page load at #section) shouldn't hide the header
        setHidden(Math.abs(d) < 600 && d > 0 && y > 160);
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scrollspy: the section crossing the middle of the screen
  useEffect(() => {
    if (!onHome) return;
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [onHome]);

  // lock the page behind the mobile menu
  useEffect(() => {
    const l = getLenis();
    if (open) {
      l?.stop();
      document.body.style.overflow = "hidden";
    } else {
      l?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (open) {
      // release the scroll lock before moving
      document.body.style.overflow = "";
      getLenis()?.start();
      setOpen(false);
    }
    if (onHome || (id !== "top" && document.getElementById(id))) {
      scrollToId(id);
      history.replaceState(null, "", id === "top" ? import.meta.env.BASE_URL : `#${id}`);
    } else {
      navigate(id === "top" ? "/" : `/#${id}`);
    }
  };

  return (
    <>
      <header className={`site-header${hidden && !open ? " is-hidden" : ""}`}>
        <div className="wrap site-header__row">
          <a href={import.meta.env.BASE_URL} className="site-header__mark" onClick={go("top")} aria-label="Kisshia De Jesus, home">
            <Monogram size={22} />
          </a>

          <nav className="site-nav" aria-label="Main">
            <ol>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`${import.meta.env.BASE_URL}#${n.id}`}
                    onClick={go(n.id)}
                    className={`roll-host${active === n.id ? " is-active" : ""}`}
                    aria-current={active === n.id ? "true" : undefined}
                  >
                    <Roll>{n.label}</Roll>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="site-header__end">
            {!onHome && (
              <Link to="/" className="site-header__back">
                ← Home
              </Link>
            )}
            <ThemeToggle />
            <button
              type="button"
              className="site-header__menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu inverse${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav className="wrap" aria-label="Mobile">
          <ol>
            {NAV.map((n, i) => (
              <li key={n.id} style={{ ["--i" as string]: i }}>
                <a href={`${import.meta.env.BASE_URL}#${n.id}`} onClick={go(n.id)} tabIndex={open ? 0 : -1}>
                  {n.label}
                </a>
              </li>
            ))}
          </ol>
          <p className="mobile-menu__foot label">Kisshia De Jesus · Manila, PH</p>
        </nav>
      </div>
    </>
  );
}
