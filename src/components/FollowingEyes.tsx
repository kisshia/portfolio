import { useEffect, useRef } from "react";
import face from "../assets/portrait-eyes.webp";
import irisL from "../assets/eye-iris-l.png";
import irisR from "../assets/eye-iris-r.png";
import maskL from "../assets/eye-mask-l.png";
import maskR from "../assets/eye-mask-r.png";

/*
  The hero Memoji, with eyes that follow the cursor.
  The picture has its irises painted out; each iris is its own layer, moved inside a mask
  shaped like the eye opening, so the lids and lashes always stay on top.
  All numbers are pixels of the 742 × 979 source picture.
*/
const W = 742;
const H = 979;
const EYES = [
  { box: [237, 296, 102, 51], iris: [255.5, 280.5, 66], src: irisL, mask: maskL },
  { box: [416, 297, 102, 50], iris: [432.5, 280.5, 66], src: irisR, mask: maskR },
] as const;
const MAX_X = 10; // how far an iris may travel sideways (source pixels)
const MAX_Y = 3.5;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function FollowingEyes({ alt }: { alt: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const irises = Array.from(el.querySelectorAll<HTMLElement>(".hero__iris"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let tx = 0, ty = 0; // target, -1..1
    let x = 0, y = 0;
    let raf = 0;
    let idle = 0;

    const aim = (cx: number, cy: number) => {
      const r = el.getBoundingClientRect();
      // the point between the eyes
      const ex = r.left + r.width * (377 / W);
      const ey = r.top + r.height * (320 / H);
      const dx = cx - ex;
      const dy = cy - ey;
      const reach = Math.max(140, r.width * 0.45);
      tx = Math.max(-1, Math.min(1, dx / reach));
      ty = Math.max(-1, Math.min(1, dy / reach));
    };
    const onMove = (e: PointerEvent) => {
      idle = 0;
      aim(e.clientX, e.clientY);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };

    const tick = (t: number) => {
      // on touch screens, or after the cursor rests a while, the eyes glance around on their own
      if (!fine || ++idle > 420) {
        const p = t / 1000;
        tx = Math.sin(p * 0.7) * 0.8 * (Math.sin(p * 0.23) > -0.2 ? 1 : 0);
        ty = Math.sin(p * 0.5 + 1) * 0.35;
      }
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      const k = el.clientWidth / W;
      const px = x * MAX_X * k;
      const py = y * MAX_Y * k;
      for (const i of irises) i.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hero__face" ref={root}>
      <img src={face} alt={alt} width={W} height={H} fetchPriority="high" />
      {EYES.map((e, n) => {
        const [bx, by, bw, bh] = e.box;
        const [ix, iy, size] = e.iris;
        return (
          <span
            key={n}
            className="hero__eye"
            aria-hidden="true"
            style={{
              left: pct(bx, W),
              top: pct(by, H),
              width: pct(bw, W),
              height: pct(bh, H),
              WebkitMaskImage: `url(${e.mask})`,
              maskImage: `url(${e.mask})`,
            }}
          >
            <span
              className="hero__iris"
              style={{
                left: pct(ix - bx, bw),
                top: pct(iy - by, bh),
                width: pct(size, bw),
                height: pct(size, bh),
                backgroundImage: `url(${e.src})`,
              }}
            />
          </span>
        );
      })}
    </div>
  );
}
