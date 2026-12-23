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

export default function Header() {
  const [theme, toggle] = useTheme();

  return (
    <header>
      <div className="wrap header-inner">
        <a className="logo" href="#top" aria-label="Back to top">DB<span>.</span></a>
        <nav aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className="nav-download" href="/Denmark_Badeo_CV.pdf" download="Denmark_Badeo_CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
        </nav>
        <div className="tools">
          <a className="social-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a className="social-link" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <button className="theme-toggle" onClick={toggle} aria-label="Toggle color theme" title="Toggle color theme">{theme === "dark" ? "Light" : "Dark"}</button>
        </div>
      </div>
    </header>
  );
}
