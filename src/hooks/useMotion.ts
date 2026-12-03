import { useEffect } from "react";

/*
  The site's motion system, in one place.

  data-split        text that comes in word by word (blur → sharp, slight rise)
  data-reveal="pop" small things that pop in with a little spring
  data-scrub="chapter"  dark chapters that open from a rounded card to full width as they scroll in
  data-scrub="cover"    project covers that settle (scale + straighten) as they scroll in
  data-scrub="fill"     outlined titles that fill with ink as they scroll up the screen
  data-scrub="words"    long statements whose words ink in one by one as you scroll (use with data-split="scroll")
  data-scrub="stack"    cards that pin at the top while the next one slides over them
  data-scrub="pin"      a tall block with a sticky inside: holds the screen until you've scrolled through it
                        (with data-track it also drives a sideways carousel)
  data-magnetic     buttons that lean toward the cursor

  Everything is skipped for visitors who ask for reduced motion.
*/

const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Wrap each word of an element in <span class="w">, keeping nested markup (italics, chips). */
function split(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = "1";
  let i = 0;
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const w = document.createElement("span");
            w.className = "w";
            w.style.setProperty("--wi", String(i++));
            w.textContent = part;
            frag.appendChild(w);
          }
        });
        child.replaceWith(frag);
      } else if (child instanceof HTMLElement) {
        if (child.classList.contains("chip")) {
          child.style.setProperty("--wi", String(i++));
        } else {
          walk(child);
        }
      }
    });
  };
  walk(el);
  el.style.setProperty("--n", String(i));
  // paragraphs that share a panel ink in one after another, as one passage
  if (el.dataset.split === "scroll" && el.parentElement?.hasAttribute("data-panel")) {
    const siblings = Array.from(el.parentElement.querySelectorAll<HTMLElement>('[data-split="scroll"]'));
    let offset = 0;
    for (const sib of siblings) {
      if (sib === el) break;
      offset += Number(sib.style.getPropertyValue("--n")) || 0;
    }
    if (offset) el.querySelectorAll<HTMLElement>(".w").forEach((w) => w.style.setProperty("--wi", String(Number(w.style.getPropertyValue("--wi")) + offset)));
    const total = siblings.reduce((t, sib) => t + (sib === el ? i : Number(sib.style.getPropertyValue("--n")) || 0), 0);
    siblings.forEach((sib) => sib.style.setProperty("--n", String(total)));
  }
}

/*
  3D card carousel. Scroll sets a target; the cards glide toward it with a little inertia,
  so turning feels physical rather than glued to the scrollbar. The front card also tilts
  toward the mouse.
*/
type CardState = { target: number; a: number; raf: number; tx: number; ty: number; ctx: number; cty: number };
const cardState = new WeakMap<HTMLElement, CardState>();

function cardTarget(p: number, n: number) {
  const raw = p * (n - 1);
  const k = Math.min(n - 1, Math.floor(raw));
  let f = raw - k;
  // each card rests at the front for the first and last fifth of its step
  f = f < 0.2 ? 0 : f > 0.8 ? 1 : (f - 0.2) / 0.6;
  return k + f;
}

function placeCards(el: HTMLElement, st: CardState) {
  const cards = Array.from(el.querySelectorAll<HTMLElement>(".card3d"));
  const narrow = window.innerWidth < 760;
  cards.forEach((c, i) => {
    const d = i - st.a;
    const ad = Math.abs(d);
    const w = c.offsetWidth;
    const cd = Math.max(-1.6, Math.min(1.6, d));
    // cards sit on a curved track: slide sideways, sink back, swing round
    const x = Math.sin(cd * 0.9) * w * (narrow ? 1.05 : 1.02);
    const z = -(1 - Math.cos(cd * 0.9)) * (narrow ? 700 : 900) - ad * 60;
    const ry = -cd * (narrow ? 38 : 48);
    const lift = ad < 0.5 ? (0.5 - ad) * 2 : 0; // 1 at the front
    const tiltX = st.cty * 6 * lift;
    const tiltY = st.ctx * 8 * lift;
    const y = Math.sin(ad * Math.PI) * -10;
    c.style.transform =
      `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${(z + lift * 40).toFixed(1)}px) ` +
      `rotateY(${(ry + tiltY).toFixed(2)}deg) rotateX(${(-tiltX).toFixed(2)}deg)`;
    c.style.opacity = String(Math.max(0, 1 - Math.max(0, ad - 0.3) * 0.38));
    c.style.zIndex = String(100 - Math.round(ad * 10));
    c.style.setProperty("--dim", Math.min(1, ad * 0.9).toFixed(3));
    c.style.setProperty("--sheen", (cd * 0.8 + st.ctx * 0.5 * lift).toFixed(3));
    c.classList.toggle("is-front", ad < 0.5);
    c.style.visibility = ad > 2.8 ? "hidden" : "visible";
  });
  const front = Math.round(st.a);
  el.dataset.active = String(front);
  const now = el.querySelector<HTMLElement>(".cards__now");
  if (now) now.textContent = String(front + 1).padStart(2, "0");
}

function layoutCards(el: HTMLElement, p: number) {
  const n = el.querySelectorAll(".card3d").length;
  if (!n) return;
  let st = cardState.get(el);
  if (!st) {
    st = { target: 0, a: cardTarget(p, n), raf: 0, tx: 0, ty: 0, ctx: 0, cty: 0 };
    cardState.set(el, st);
    // mouse tilt on the front card
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      st!.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      st!.ty = ((e.clientY - (r.top + Math.max(0, -r.top))) / window.innerHeight - 0.5) * 2;
      kick(el, st!);
    });
    el.addEventListener("pointerleave", () => {
      st!.tx = 0;
      st!.ty = 0;
      kick(el, st!);
    });
    placeCards(el, st);
  }
  st.target = cardTarget(p, n);
  kick(el, st);
}

function kick(el: HTMLElement, st: CardState) {
  if (st.raf) return;
  const step = () => {
    st.a += (st.target - st.a) * 0.12;
    st.ctx += (st.tx - st.ctx) * 0.1;
    st.cty += (st.ty - st.cty) * 0.1;
    placeCards(el, st);
    const still =
      Math.abs(st.target - st.a) < 0.0005 && Math.abs(st.tx - st.ctx) < 0.002 && Math.abs(st.ty - st.cty) < 0.002;
    if (still) {
      st.a = st.target;
      placeCards(el, st);
      st.raf = 0;
    } else {
      st.raf = requestAnimationFrame(step);
    }
  };
  st.raf = requestAnimationFrame(step);
}

export function useMotion(deps: unknown[] = []) {
  useEffect(() => {
    if (reduce()) return;

    // 1. word-by-word text
    document.querySelectorAll<HTMLElement>("[data-split]").forEach(split);

    // 2. scroll-linked chapters and covers
    const scrubbed = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const el of scrubbed) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const kind = el.dataset.scrub;
        let p: number;
        if (kind === "words") {
          // starts when the block's top reaches 85% of the screen, ends as its bottom passes ~45%
          p = (vh * 0.85 - r.top) / (vh * 0.4 + r.height);
        } else if (kind === "fill") {
          p = (vh * 0.95 - r.top) / (vh * 0.6);
        } else if (kind === "pin") {
          // a tall block whose inner part is position: sticky — progress through the pinned stretch
          p = -r.top / Math.max(1, r.height - vh);
          if (el.hasAttribute("data-cards")) layoutCards(el, Math.min(1, Math.max(0, p)));
          if (el.hasAttribute("data-panels")) {
            // several panels share one pinned screen: each gets its own slice of the progress
            const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-panel]"));
            const q = Math.min(1, Math.max(0, p)) * panels.length;
            const active = Math.min(panels.length - 1, Math.floor(q));
            panels.forEach((pn, i) => {
              // finish inking a little before the panel's slice ends, so it can be read whole
              pn.style.setProperty("--p", Math.min(1, Math.max(0, (q - i) / 0.8)).toFixed(3));
              pn.classList.toggle("is-on", i === active);
              pn.classList.toggle("is-past", i < active);
            });
          }
          if (el.hasAttribute("data-steps")) {
            // one word per step: mark the current one, and the ones already passed
            const words = Array.from(el.querySelectorAll<HTMLElement>("[data-i]"));
            const n = Number(el.style.getPropertyValue("--n")) || 1;
            const k = Math.min(n - 1, Math.max(0, Math.floor(Math.min(0.9999, Math.max(0, p)) * n)));
            words.forEach((w) => {
              const i = Number(w.dataset.i);
              w.classList.toggle("is-on", i === k);
              w.classList.toggle("is-past", i < k && w.classList.contains("belief-sec__word"));
            });
            const now = el.querySelector<HTMLElement>(".belief-sec__now");
            if (now) now.textContent = String(k + 1).padStart(2, "0");
          }
          if (el.hasAttribute("data-track")) {
            const track = el.querySelector<HTMLElement>(".carousel__track");
            const pin = el.querySelector<HTMLElement>(".carousel__pin");
            if (track && pin) el.style.setProperty("--dist", `${Math.max(0, track.scrollWidth - pin.clientWidth)}px`);
            const now = el.querySelector<HTMLElement>(".carousel__now");
            const n = Number(el.style.getPropertyValue("--n")) || 3;
            const k = Math.min(n, Math.max(1, Math.round(Math.min(1, Math.max(0, p)) * n + 0.5)));
            if (now) now.textContent = String(k).padStart(2, "0");
          }
        } else if (kind === "stack") {
          // how far the next card has slid over this one
          const next = el.nextElementSibling as HTMLElement | null;
          if (!next) continue;
          const n = next.getBoundingClientRect();
          p = (r.top + r.height - n.top) / r.height;
        } else {
          // chapter / cover: 0 when the top edge is at the bottom of the screen
          p = (vh - r.top) / (vh * (kind === "chapter" ? 0.6 : 0.45));
        }
        p = Math.min(1, Math.max(0, p));
        el.style.setProperty("--p", p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // 3. magnetic buttons (mouse only)
    const fine = window.matchMedia("(pointer: fine)").matches;
    const mags = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]")) : [];
    const offs: (() => void)[] = [];
    mags.forEach((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
        el.style.translate = `${x}px ${y}px`;
      };
      const leave = () => (el.style.translate = "");
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      offs.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      offs.forEach((f) => f());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
