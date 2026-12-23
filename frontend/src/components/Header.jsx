import { profile } from "../data/profile.js";
import { useTheme } from "../hooks/useTheme.js";
import { GitHubIcon, LinkedInIcon } from "./Icons.jsx";

const links = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Background", "#education"],
  ["Contact", "#hire"],
];

function ThemeIcon({ theme }) {
  if (theme === "dark") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="3.8" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.6 8.6 0 1 0 20.2 15.3Z" />
    </svg>
  );
}

export default function Header() {
  const [theme, toggle] = useTheme();

  return (
    <header>
      <div className="wrap header-inner">
        <div className="header-brand">
          <a className="logo" href="#top" aria-label="Back to top">DB<span>.</span></a>
        </div>
        <nav aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="tools">
          <a className="social-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a className="social-link" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <button className="theme-toggle" onClick={toggle} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            <ThemeIcon theme={theme} />
          </button>
          <a className="nav-download" href="/Denmark_Badeo_CV.pdf" download="Denmark_Badeo_CV.pdf">
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </header>
  );
}
