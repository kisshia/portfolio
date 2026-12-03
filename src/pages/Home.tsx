import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Belief from "../components/sections/Belief";
import Certifications from "../components/sections/Certifications";
import Marquee from "../components/Marquee";
import Expertise from "../components/sections/Expertise";
import Experience from "../components/sections/Experience";
import Work from "../components/sections/Work";
import Contact from "../components/sections/Contact";
import { useReveal } from "../hooks/useReveal";
import { useMotion } from "../hooks/useMotion";
import { resetScroll, scrollToId } from "../lib/lenis";

export default function Home() {
  const { hash } = useLocation();
  useMotion();
  useReveal();

  // arriving from another page with #section: jump there; otherwise start at the top
  useEffect(() => {
    const id = hash.replace("#", "");
    if (id) {
      const t = window.setTimeout(() => scrollToId(id, true), 60);
      return () => window.clearTimeout(t);
    } else {
      resetScroll();
    }
  }, [hash]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Belief />
        <Expertise />
        <Work />
        <Experience />
        <Marquee words={["Frontend with React", "pixel-perfect", "Dashboards that decide", "data stories", "Python & SQL", "clean interfaces", "Figma to code", "forecasting"]} />
        <Certifications />
      </main>
      <Contact />
    </>
  );
}
