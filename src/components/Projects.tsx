import { Fragment, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { projects } from "../data";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[selected];

  const onKeyDown = (e: KeyboardEvent) => {
    const last = projects.length - 1;
    const next = {
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="projects" className="projects">
      <h2 data-reveal>Platforms shipped to production</h2>
      <div className="projects-grid" data-reveal>
        <div className="tabs" role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={onKeyDown}>
          {projects.map((p, i) => (
            <button
              key={p.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`project-tab-${i}`}
              aria-selected={i === selected}
              aria-controls="project-panel"
              tabIndex={i === selected ? 0 : -1}
              className="tab"
              style={{ "--color": p.color } as CSSProperties}
              onClick={() => setSelected(i)}
            >
              <b>{p.name}</b>
              <span>{p.subtitle}</span>
            </button>
          ))}
        </div>

        {/* The key restarts the entrance animation for each project. */}
        <div
          key={project.name}
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${selected}`}
          className="project"
          style={{ "--color": project.color } as CSSProperties}
        >
          <div className="project-head" style={delay(0)}>
            <p>
              <b>{project.stat.value}</b>
              <span>{project.stat.label}</span>
            </p>
            <a className="btn" href={project.url} target="_blank" rel="noreferrer">
              Visit {project.name}
            </a>
          </div>
          <div className="flow" role="img" aria-label={`How it flows: ${project.flow.join(", then ")}`} style={delay(1)}>
            {project.flow.map((step, i) => (
              <Fragment key={step}>
                {i > 0 && <div className="wire" />}
                <div className="step">{step}</div>
              </Fragment>
            ))}
          </div>
          <ul style={delay(2)}>
            {project.bullets.map((b) => (
              <li key={b.text}>
                {b.lead && <strong>{b.lead} </strong>}
                {b.text}
              </li>
            ))}
          </ul>
          <p className="tags" style={delay(3)}>
            {project.tags.join(", ")}
          </p>
        </div>
      </div>
    </section>
  );
}
