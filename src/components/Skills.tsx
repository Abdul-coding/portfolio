import type { CSSProperties, PointerEvent } from "react";
import { skillGroups } from "../data";

function followCursor(e: PointerEvent<HTMLDivElement>) {
  for (const card of e.currentTarget.children as HTMLCollectionOf<HTMLElement>) {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - box.left}px`);
    card.style.setProperty("--my", `${e.clientY - box.top}px`);
  }
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 data-reveal>What I work with</h2>
      <div className="skill-grid" onPointerMove={followCursor}>
        {skillGroups.map((g, i) => (
          <div key={g.title} className="skill-card" data-reveal style={{ "--i": i % 3 } as CSSProperties}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
