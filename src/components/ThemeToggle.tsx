import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../motion";
import { useTheme } from "../theme";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition || prefersReducedMotion()) {
      toggleTheme();
      return;
    }
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc
      .startViewTransition(() => {
        flushSync(toggleTheme);
        // The browser snapshots the page right after this, so don't wait for the effect.
        document.documentElement.setAttribute("data-theme", next);
      })
      .ready.then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {
        /* Transition skipped (e.g. tab hidden). The theme has still changed. */
      });
  };

  return (
    <button type="button" className="icon-btn" onClick={onClick} aria-label={`Switch to ${next} theme`}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d={theme === "light" ? "M10 2a8 8 0 0 1 0 16z" : "M10 2a8 8 0 0 0 0 16z"} fill="currentColor" />
      </svg>
    </button>
  );
}
