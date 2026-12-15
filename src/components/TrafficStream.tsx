import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../motion";

interface Dot {
  x: number;
  y: number;
  speed: number;
  /** Where this dot waits when the lock holds it. */
  stop: number;
  state: "go" | "wait" | "lead" | "answer" | "back";
}

const PINK = "#ffc6d3";
const HOT = "#ff5a36";
const DIM = "#8a4a5c";
const MAX_DOTS = 220;

/**
 * Live picture of a cache miss under load. Requests enter from the left.
 * Lock on: one goes through to the database and the rest wait for its answer.
 * Lock off: every request reaches the database.
 */
export default function TrafficStream({ requests, locked }: { requests: number; locked: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ requests, locked });
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    settings.current = { requests, locked };
    redraw.current();
  }, [requests, locked]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = prefersReducedMotion();
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let owed = 0;
    let heat = 0;

    const gateX = () => width * 0.56;
    const dbX = () => width - 58;

    const spawn = (x = -6): Dot => ({
      x,
      y: 12 + Math.random() * (height - 24),
      speed: 150 + Math.random() * 110,
      stop: gateX() - 14 - Math.random() ** 1.6 * width * 0.26,
      state: "go",
    });

    const step = (dt: number) => {
      const { requests, locked } = settings.current;
      owed += dt * (4 + (requests / 2000) * 90);
      while (owed >= 1) {
        owed -= 1;
        if (dots.length < MAX_DOTS) dots.push(spawn());
      }
      heat = Math.max(0, heat - dt * 1.4);
      const middle = height / 2;
      let hasLead = dots.some((d) => d.state === "lead" || d.state === "answer");
      let answered = false;

      for (const d of dots) {
        if (!locked && d.state !== "go") d.state = "go";
        if (d.state === "go") {
          d.x += d.speed * dt;
          if (locked && d.x >= d.stop && d.x < gateX()) {
            d.state = hasLead ? "wait" : "lead";
            hasLead = true;
          }
        } else if (d.state === "lead") {
          d.y += (middle - d.y) * Math.min(1, dt * 9);
          if (d.x < gateX() - 12 && Math.abs(d.y - middle) > 5) continue;
          d.x += 230 * dt;
          if (d.x >= dbX()) {
            d.state = "answer";
            heat = Math.max(heat, 0.35);
          }
        } else if (d.state === "answer") {
          d.x -= 300 * dt;
          if (d.x <= gateX()) {
            d.state = "back";
            answered = true;
          }
        } else if (d.state === "back") {
          d.x -= 420 * dt;
        }
      }
      if (answered) for (const d of dots) if (d.state === "wait") d.state = "back";
      dots = dots.filter((d) => {
        if (d.state === "go" && d.x >= dbX()) {
          heat = Math.min(1, heat + 0.05);
          return false;
        }
        return d.x > -10;
      });
    };

    const draw = () => {
      const { locked } = settings.current;
      ctx.clearRect(0, 0, width, height);
      const middle = height / 2;

      for (const d of dots) {
        const lead = d.state === "lead" || d.state === "answer";
        ctx.fillStyle = lead || (!locked && d.x > gateX()) ? HOT : d.state === "wait" ? DIM : PINK;
        ctx.beginPath();
        ctx.arc(d.x, d.y, lead ? 7 : 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // The lock: a wall with one gap. It opens fully when the lock is off.
      const gap = locked ? 13 : middle - 4;
      ctx.fillStyle = PINK;
      ctx.fillRect(gateX() - 3, 0, 6, middle - gap);
      ctx.fillRect(gateX() - 3, middle + gap, 6, middle - gap);

      // The database: a cylinder that heats up and shakes as reads land.
      const shake = !still && heat > 0.6 ? (Math.random() - 0.5) * 7 * heat : 0;
      const x = dbX() + shake;
      const top = middle - 42 + shake / 2;
      ctx.fillStyle = `rgb(${138 + 117 * heat}, ${35 + 55 * heat}, ${64 - 10 * heat})`;
      ctx.beginPath();
      ctx.ellipse(x + 26, top + 84, 26, 9, 0, 0, Math.PI);
      ctx.lineTo(x, top);
      ctx.ellipse(x + 26, top, 26, 9, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(x + 52, top + 84);
      ctx.fill();
      ctx.strokeStyle = PINK;
      ctx.lineWidth = 2;
      for (const y of [0, 28, 56]) {
        ctx.beginPath();
        ctx.ellipse(x + 26, top + y, 26, 9, 0, 0, y ? Math.PI : Math.PI * 2);
        ctx.stroke();
      }
    };

    /** One representative frame, for people who prefer no motion. */
    const drawStill = () => {
      const { requests, locked } = settings.current;
      const count = Math.ceil((requests / 2000) * 120);
      heat = locked ? 0.2 : requests / 2000;
      dots = Array.from({ length: count }, (_, i) => {
        const d = spawn(Math.random() * (locked ? gateX() - 16 : dbX()));
        if (locked && i === 0) return { ...d, x: (gateX() + dbX()) / 2, y: height / 2, state: "lead" as const };
        return locked ? { ...d, state: "wait" as const } : d;
      });
      draw();
    };

    const tick = (now: number) => {
      step(Math.min(0.05, Math.max(0, (now - last) / 1000)));
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = [];
      if (still) drawStill();
    });
    resize.observe(canvas);

    // Only run while the simulator is on screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visible.observe(canvas);
    if (still) redraw.current = drawStill;

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      redraw.current = () => {};
    };
  }, []);

  return <canvas ref={canvasRef} className="stream" aria-hidden="true" />;
}
