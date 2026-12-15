import type { CSSProperties } from "react";
import { profile } from "../data";
import CopyButton from "./CopyButton";
import ResumeButton from "./ResumeButton";

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <h2 data-reveal>Building something that needs to hold up under real traffic? Let's talk.</h2>
      <div className="row" data-reveal style={{ "--i": 1 } as CSSProperties}>
        <div className="email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyButton text={profile.email} label="Copy email address" />
        </div>
        <a className="btn" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
          {profile.phone}
        </a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <ResumeButton label="Download resume" />
      </div>
      <p>
        {profile.name}, {profile.role}, {profile.location}
      </p>
    </footer>
  );
}
