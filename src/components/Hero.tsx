import { useState, type CSSProperties } from "react";
import { profile } from "../data";
import NameLetters from "./NameLetters";
import TrafficStream from "./TrafficStream";

export default function Hero() {
  const [requests, setRequests] = useState(1200);
  const [locked, setLocked] = useState(true);

  const fall = locked ? 0 : Math.min(1, Math.max(0, (requests - 100) / 1300));
  const reads = locked ? 1 : requests;
  const status = locked
    ? "One request fetches the answer and the rest wait for it, so the name stays standing."
    : fall < 0.15
      ? "Every request hits the database. With traffic this light, you get away with it."
      : "Every request runs the same query at once. This is a cache stampede, and things start to fall.";

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <NameLetters fall={fall} />
      <div className="floor" aria-hidden="true" />

      <div className="hero-grid">
        <div className="intro">
          <p className="tagline">{profile.tagline}</p>
          <div className="bio">
            <img src="/profile.jpg" alt={`Portrait of ${profile.name}`} width={148} height={184} />
            <p>{profile.summary}</p>
          </div>
          <div className="row">
            <a className="btn solid" href="#projects" style={{ "--fill": "var(--hot)", "--on-fill": "var(--on-hot)" } as CSSProperties}>
              See the projects
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="lab">
          <div className="lab-head">
            <h2>Try to knock my name over</h2>
            <button
              type="button"
              className="btn solid"
              onClick={() => setLocked(!locked)}
              style={
                {
                  "--fill": locked ? "var(--hot)" : "var(--pink)",
                  "--on-fill": "var(--on-hot)",
                } as CSSProperties
              }
            >
              {locked ? "Turn my lock off" : "Turn my lock back on"}
            </button>
          </div>
          <div>
            <label htmlFor="traffic">Requests arriving at the same moment</label>
            <input
              id="traffic"
              type="range"
              min={20}
              max={2000}
              step={20}
              value={requests}
              onChange={(e) => setRequests(Number(e.target.value))}
            />
          </div>
          <div className="counts">
            <div>
              <b>{requests.toLocaleString("en-US")}</b>
              requests miss the cache
            </div>
            <div>
              <b className={locked ? "" : "hot"}>{reads.toLocaleString("en-US")}</b>
              {reads === 1 ? "reaches the database" : "reach the database"}
            </div>
          </div>
          <TrafficStream requests={requests} locked={locked} />
          <p className="status" aria-live="polite">
            {status}
          </p>
          <p className="note">A simplified model of the single-flight cache protection I've built in production.</p>
        </div>
      </div>
    </section>
  );
}
