import { useEffect, useRef, useState } from "react";

const ICONS = {
  idle: "M6 9h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3zM9 9V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-3",
  copied: "M4 12.5l5.5 5.5L20 7",
  failed: "M6 6l12 12M18 6L6 18",
};
const MESSAGES = { idle: "", copied: "Copied", failed: "Couldn't copy" };

export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<keyof typeof ICONS>("idle");
  const timer = useRef<number>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <span className="copy">
      <button type="button" onClick={copy} aria-label={label}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d={ICONS[state]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <span className="copy-message" role="status" data-show={state !== "idle" || undefined}>
        {MESSAGES[state]}
      </span>
    </span>
  );
}
