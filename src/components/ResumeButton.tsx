import type { CSSProperties } from "react";
import { useLatestResume } from "../hooks/useLatestResume";

export default function ResumeButton({
  label,
  className = "btn",
  style,
}: {
  label: string;
  className?: string;
  style?: CSSProperties;
}) {
  const { resume } = useLatestResume();
  // Same-origin fallback: force a file download. Drive links are cross-origin
  // so the download attr is ignored — open those in a new tab instead.
  const isLocal = resume.url.startsWith("/");

  return (
    <a
      href={resume.url}
      {...(isLocal ? { download: resume.name || "Resume.pdf" } : { target: "_blank", rel: "noreferrer" })}
      className={className}
      style={style}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </a>
  );
}
