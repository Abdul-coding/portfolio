import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { profile } from "../data";
import { prefersReducedMotion } from "../motion";

/** How far each letter tips when everything has gone wrong, in degrees. */
const FALL = [-8, 15, -21, 30, 70, -14, 20, -30, 38, -24, 13];
const REACH = 150;

const originFor = (angle: number) => (angle > 0 ? "100% 93%" : "0% 93%");

/**
 * The name as loose letters on a ledge. They lean away from the cursor, get
 * knocked over when pressed, and fall as `fall` goes from 0 to 1.
 */
export default function NameLetters({ fall }: { fall: number }) {
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((id) => clearTimeout(id)), []);

  const lean = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const centers = letters.current.map((el) => (el ? el.offsetLeft + el.offsetWidth / 2 : 0));
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
    const base = (e.currentTarget as HTMLElement).offsetLeft;
    letters.current.forEach((el, i) => {
      if (!el) return;
      const away = centers[i] - base - x;
      const push = Math.max(0, 1 - Math.abs(away) / REACH);
      el.style.setProperty("--lean", `${(Math.sign(away) * push * 14).toFixed(1)}deg`);
    });
  };

  const settle = () => letters.current.forEach((el) => el?.style.setProperty("--lean", "0deg"));

  const knock = (i: number) => {
    const el = letters.current[i];
    if (!el || prefersReducedMotion()) return;
    el.style.setProperty("--lean", FALL[i % FALL.length] > 0 ? "78deg" : "-78deg");
    timers.current.push(window.setTimeout(() => el.style.setProperty("--lean", "0deg"), 900));
  };

  let index = 0;
  return (
    <h1 className="name" aria-label={profile.name} onPointerMove={lean} onPointerLeave={settle}>
      {profile.name.toUpperCase().split(" ").map((word) => (
        <span key={word} aria-hidden="true">
          {word.split("").map((char) => {
            const i = index++;
            const angle = FALL[i % FALL.length];
            return (
              <span
                key={i}
                ref={(el) => {
                  letters.current[i] = el;
                }}
                className="letter"
                onPointerDown={() => knock(i)}
                style={
                  { "--fall": `${(angle * fall).toFixed(1)}deg`, "--i": i, transformOrigin: originFor(angle) } as CSSProperties
                }
              >
                <span>{char}</span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
