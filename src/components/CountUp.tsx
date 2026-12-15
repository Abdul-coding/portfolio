import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../motion";

const DURATION = 1200;

/** Counts the number inside a label such as "~40%" up from zero when it is first seen. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const match = value.match(/^(\D*)(\d+)(.*)$/);
    const el = ref.current;
    if (!match || !el || prefersReducedMotion()) return;
    const [, before, digits, after] = match;
    const target = Number(digits);
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / DURATION));
        setShown(before + Math.round(target * (1 - (1 - t) ** 3)) + after);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
