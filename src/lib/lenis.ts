import Lenis from "lenis";

// One smooth-scroll instance for the whole site.
let lenis: Lenis | null = null;

export function startLenis() {
  if (lenis || typeof window === "undefined") return lenis;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  const raf = (t: number) => {
    lenis?.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  return lenis;
}

export function getLenis() {
  return lenis;
}

/** Scroll to an element id (or the top), with the header height as an offset. */
export function scrollToId(id: string, immediate = false) {
  const el = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !el) return;
  if (lenis) {
    lenis.resize(); // the page may have just changed height (route change)
    lenis.scrollTo(el ?? 0, { offset: 0, immediate, force: true });
  } else {
    const y = el ? el.getBoundingClientRect().top + window.scrollY : 0;
    window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
  }
}

/** Jump to the very top, cancelling any smooth-scroll still in flight (used on page change). */
export function resetScroll() {
  const run = () => {
    if (lenis) {
      lenis.stop();
      lenis.resize();
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.start();
    }
    window.scrollTo(0, 0);
  };
  run();
  window.setTimeout(run, 60);
  window.setTimeout(run, 320);
}
