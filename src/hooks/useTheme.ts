import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";
const KEY = "kd-theme";

function stored(): Theme | null {
  try {
    const t = localStorage.getItem(KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

function apply(t: Theme, fade: boolean) {
  const root = document.documentElement;
  if (fade && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("theme-fade");
    window.setTimeout(() => root.classList.remove("theme-fade"), 500);
  }
  root.dataset.theme = t;
  const meta = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
  meta.forEach((m) => (m.content = t === "dark" ? "#0a0a0b" : "#ffffff"));
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme as Theme) || "light"
  );

  // follow the system setting while the visitor hasn't picked one
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (stored()) return;
      const t: Theme = mq.matches ? "dark" : "light";
      apply(t, true);
      setTheme(t);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      apply(next, true);
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* private mode: the choice just isn't remembered */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
