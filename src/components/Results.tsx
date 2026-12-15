import type { CSSProperties } from "react";
import { metrics } from "../data";
import CountUp from "./CountUp";

export default function Results() {
  return (
    <section className="results" aria-label="Results">
      <dl>
        {metrics.map((m, i) => (
          <div key={m.label} data-reveal style={{ "--i": i } as CSSProperties}>
            <dt>
              <strong>{m.label}</strong>
              <br />
              {m.detail}
            </dt>
            <dd>
              <CountUp value={m.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
