import type { CSSProperties } from "react";
import { certifications, education } from "../data";

export default function Education() {
  return (
    <section id="education" className="education">
      <h2 data-reveal>Education and certification</h2>
      <div>
        <div data-reveal>
          <h3>{education.degree}</h3>
          <p>
            {education.school}
            <br />
            {education.period}
          </p>
        </div>
        {certifications.map((c) => (
          <div key={c.name} data-reveal style={{ "--i": 1 } as CSSProperties}>
            <h3>
              <a href={c.url} target="_blank" rel="noreferrer">
                {c.name}
              </a>
            </h3>
            <p>{c.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
