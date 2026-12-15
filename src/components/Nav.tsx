import { useEffect, useRef, type CSSProperties } from "react";
import { profile, sections } from "../data";
import { useActiveSection } from "../motion";
import ResumeButton from "./ResumeButton";
import ThemeToggle from "./ThemeToggle";

const pinkFill = { "--fill": "var(--pink)", "--on-fill": "var(--on-hot)" } as CSSProperties;

function Icon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav() {
  const active = useActiveSection(sections.map((s) => s.id));
  const progress = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${room > 0 ? Math.min(1, scrollY / room) : 0})`;
    };
    // The menu only exists on small screens: don't leave it open if the window grows.
    const wide = matchMedia("(min-width: 861px)");
    const closeMenu = () => menu.current?.close();
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    wide.addEventListener("change", closeMenu);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      wide.removeEventListener("change", closeMenu);
    };
  }, []);

  const close = () => menu.current?.close();

  return (
    <header className="header">
      <a href="#top" className="brand">
        {profile.name}
      </a>
      <nav className="links" aria-label="Sections">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
            {s.label}
          </a>
        ))}
      </nav>
      <div className="flex gap-2.5">
        <ThemeToggle />
        <ResumeButton label="Resume" className="btn solid small" style={pinkFill} />
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <Icon d="M3 6h14M3 14h14" />
        </button>
      </div>
      <div ref={progress} className="progress" aria-hidden="true" />

      {/* A native modal dialog: keeps focus inside, closes on Escape, returns focus on close. */}
      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="flex items-center justify-between">
          <span className="brand">{profile.name}</span>
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
            <Icon d="M4 4l12 12M16 4L4 16" />
          </button>
        </div>
        <nav aria-label="Sections">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} onClick={close} style={{ "--i": i } as CSSProperties}>
              {s.label}
            </a>
          ))}
        </nav>
        <ResumeButton label="Download resume" className="btn solid" style={pinkFill} />
      </dialog>
    </header>
  );
}
