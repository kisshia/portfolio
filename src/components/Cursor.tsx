import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { projectBySlug } from "../config";
import "./Cursor.css";

/*
  Custom cursor: a dot that sits exactly on the pointer and a ring that trails it.
  - over links and buttons the ring grows
  - over anything with data-cursor="…" the ring becomes a disc with that word ("View", "Drag")
  - pressing squeezes it
  Drawn white with a "difference" blend, so it shows black on white sections and white on black.
  Only for mouse/trackpad users who haven't asked for reduced motion; touch screens keep their default.
*/
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ mode: "" | "link" | "label"; text: string; down: boolean; hidden: boolean }>({
    mode: "",
    text: "",
    down: false,
    hidden: true,
  });
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      const t = e.target as Element | null;
      const lab = t?.closest<HTMLElement>("[data-cursor]");
      const link = t?.closest("a, button, [role='button'], .throw__ch");
      setState((s) => {
        const mode = lab ? "label" : link ? "link" : "";
        const text = lab?.dataset.cursor ?? "";
        return s.mode === mode && s.text === text && !s.hidden ? s : { ...s, mode, text, hidden: false };
      });
    };
    const down = () => setState((s) => ({ ...s, down: true }));
    const up = () => setState((s) => ({ ...s, down: false }));
    const leave = () => setState((s) => ({ ...s, hidden: true }));
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!on) return null;
  const cls = ["cursor", state.mode && `is-${state.mode}`, state.down && "is-down", state.hidden && "is-hidden"]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} aria-hidden="true">
      <div ref={ring} className="cursor__ring">
        <span className="cursor__disc">
          <span className="cursor__text">{state.text}</span>
        </span>
      </div>
      <div ref={dot} className="cursor__dot">
        <span />
      </div>
    </div>
  );
}

/* A black panel that wipes across the screen when you move between pages. */
export function PageCurtain() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun((n) => n + 1);
  }, [pathname]);

  const slug = pathname.startsWith("/work/") ? pathname.slice(6) : "";
  const label = slug ? projectBySlug(slug)?.title ?? "Work" : pathname.startsWith("/work") || pathname === "/myworks" ? "Work" : "Home";

  return run ? (
    <div key={run} className="curtain" aria-hidden="true">
      <span className="curtain__label">{label}</span>
    </div>
  ) : null;
}
