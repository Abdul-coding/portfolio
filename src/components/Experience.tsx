import type { CSSProperties } from "react";
import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience-head" data-reveal>
        <h2>
          {experience.role}
          <br />
          at {experience.company}
        </h2>
        <p>
          {experience.companyFull}
          <br />
          {experience.period}
        </p>
      </div>
      <div className="highlights">
        {experience.highlights.map((h, i) => (
          <div key={h.title} data-reveal style={{ "--i": i % 2 } as CSSProperties}>
            <h3>{h.title}</h3>
            <p>{h.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
