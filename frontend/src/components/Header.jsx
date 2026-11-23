import { profile } from "../data/profile.js";
import { useTheme } from "../hooks/useTheme.js";
import { GitHubIcon, LinkedInIcon } from "./Icons.jsx";

const links = [
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Certificates", "#certificates"],
  ["Skills", "#skills"],
  ["Education", "#education"],
];

export default function Header() {
  const [theme, toggle] = useTheme();

  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top">{profile.name}</a>
        <nav aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <div className="tools">
          <a className="ic li" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Denmark on LinkedIn" title="LinkedIn">
            <LinkedInIcon />
          </a>
          <a className="ic gh" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Denmark on GitHub" title="GitHub">
            <GitHubIcon />
          </a>
          <button className="tg" onClick={toggle} aria-label="Switch between light and dark mode" title="Switch theme">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <a className="btn p sm" href="#hire">Hire me</a>
        </div>
      </div>
    </header>
  );
}
