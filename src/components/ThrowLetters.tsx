import { useEffect, useRef, useState } from "react";

/*
  A word whose letters you can grab and throw. Until someone touches it, it sits
  still as normal type; the first grab switches on gravity and the letters tumble
  into a pile on the line below. "Tidy up" puts them back.
  Letters are treated as circles for collisions: simple, light, and good enough.
*/
type Body = { x: number; y: number; vx: number; vy: number; a: number; va: number; r: number; w: number; h: number; hx: number; hy: number };

const G = 2600; // gravity, px/s²

export default function ThrowLetters({ text, className }: { text: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const bodies = useRef<Body[]>([]);
  const live = useRef(false);
  const grab = useRef<{ i: number; dx: number; dy: number; px: number; py: number; pt: number } | null>(null);
  const raf = useRef(0);
  const [active, setActive] = useState(false);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // read each letter's resting position from the normal text layout
  const measure = () => {
    const b = box.current;
    if (!b) return;
    const o = b.getBoundingClientRect();
    bodies.current = els.current.map((el) => {
      const r = el!.getBoundingClientRect();
      const w = r.width, h = r.height;
      const x = r.left - o.left + w / 2, y = r.top - o.top + h / 2;
      return { x, y, vx: 0, vy: 0, a: 0, va: 0, r: Math.max(12, ((w + h) / 4) * 0.78), w, h, hx: x, hy: y };
    });
  };

  const paint = () => {
    bodies.current.forEach((p, i) => {
      const el = els.current[i];
      if (el) el.style.transform = `translate(${p.x - p.hx}px, ${p.y - p.hy}px) rotate(${p.a}rad)`;
    });
  };

  const step = (dt: number) => {
    const b = box.current!;
    const W = b.clientWidth, H = b.clientHeight;
    const list = bodies.current;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (grab.current?.i === i) continue;
      p.vy += G * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.a += p.va * dt;
      p.va *= 0.995;
      // floor & walls
      // rest the glyph on the line (its box is taller than its collision circle)
      const fy = H - Math.max(p.r, p.h * 0.42);
      if (p.y > fy) { p.y = fy; p.vy *= -0.32; p.vx *= 0.86; p.va = p.vx / p.r; }
      if (p.x < p.r) { p.x = p.r; p.vx *= -0.5; }
      if (p.x > W - p.r) { p.x = W - p.r; p.vx *= -0.5; }
    }
    // letter vs letter
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < list.length; i++)
        for (let j = i + 1; j < list.length; j++) {
          const p = list[i], q = list[j];
          const dx = q.x - p.x, dy = q.y - p.y;
          const d = Math.hypot(dx, dy) || 0.01, min = p.r + q.r;
          if (d >= min) continue;
          const nx = dx / d, ny = dy / d, push = (min - d) / 2;
          const gi = grab.current?.i;
          if (gi !== i) { p.x -= nx * push; p.y -= ny * push; }
          if (gi !== j) { q.x += nx * push; q.y += ny * push; }
          const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (rel < 0) {
            const imp = -rel * 0.6;
            p.vx -= nx * imp; p.vy -= ny * imp;
            q.vx += nx * imp; q.vy += ny * imp;
          }
        }
  };

  const loop = () => {
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      step(dt);
      paint();
      raf.current = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(tick);
  };

  const onDown = (i: number) => (e: React.PointerEvent) => {
    if (reduce) return;
    e.preventDefault();
    if (!live.current) {
      measure();
      live.current = true;
      setActive(true);
      loop();
    }
    const o = box.current!.getBoundingClientRect();
    const p = bodies.current[i];
    const px = e.clientX - o.left, py = e.clientY - o.top;
    grab.current = { i, dx: p.x - px, dy: p.y - py, px, py, pt: performance.now() };
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const g = grab.current;
    if (!g) return;
    const o = box.current!.getBoundingClientRect();
    const px = e.clientX - o.left, py = e.clientY - o.top;
    const now = performance.now();
    const dt = Math.max(0.008, (now - g.pt) / 1000);
    const p = bodies.current[g.i];
    p.vx = (px - g.px) / dt;
    p.vy = (py - g.py) / dt;
    p.x = px + g.dx;
    p.y = py + g.dy;
    p.va = p.vx / 900;
    g.px = px; g.py = py; g.pt = now;
  };
  const onUp = () => {
    const g = grab.current;
    if (g) {
      const p = bodies.current[g.i];
      const cap = 2600;
      p.vx = Math.max(-cap, Math.min(cap, p.vx));
      p.vy = Math.max(-cap, Math.min(cap, p.vy));
    }
    grab.current = null;
  };

  const tidy = () => {
    cancelAnimationFrame(raf.current);
    live.current = false;
    setActive(false);
    els.current.forEach((el) => el && (el.style.transform = ""));
  };

  useEffect(() => {
    const onResize = () => live.current && tidy();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={box} className={`throw${active ? " is-live" : ""} ${className ?? ""}`}>
      <p className="throw__word" aria-label={text}>
        {text.split("").map((ch, i) => (
          <span
            key={i}
            ref={(el) => (els.current[i] = el)}
            className="throw__ch"
            aria-hidden="true"
            onPointerDown={onDown(i)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            {ch}
          </span>
        ))}
      </p>
      {!reduce && (
        <button type="button" className="throw__btn label" onClick={active ? tidy : undefined} aria-hidden={!active} tabIndex={active ? 0 : -1}>
          {active ? "Tidy up ↺" : "Psst, the letters move"}
        </button>
      )}
    </div>
  );
}
