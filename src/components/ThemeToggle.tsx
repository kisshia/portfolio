import { useTheme } from "../hooks/useTheme";

// A typographic switch: "Light / Dark", the current one in full ink.
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="theme-toggle__dot" aria-hidden="true" />
      <span className={!dark ? "is-on" : undefined}>Light</span>
      <span aria-hidden="true" className="theme-toggle__sep">/</span>
      <span className={dark ? "is-on" : undefined}>Dark</span>
    </button>
  );
}
