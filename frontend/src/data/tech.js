import { FaCss3 } from "react-icons/fa";
import {
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMysql,
  SiPython,
  SiReact,
  SiRender,
  SiSelenium,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const tech = [
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: FaCss3, color: "#1572B6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", Icon: SiReact, color: "#61DAFB", bg: "#20232a" },
  { name: "Vite", Icon: SiVite, color: "#646CFF" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Flask", Icon: SiFlask, color: "#000000" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "Selenium", Icon: SiSelenium, color: "#43B02A" },
  { name: "Playwright", custom: "playwright" },
  { name: "Linux", Icon: SiLinux, color: "#111111", bg: "#FCC624" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "GitHub", Icon: SiGithub, color: "#181717" },
  { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
  { name: "Render", Icon: SiRender, color: "#000000" },
];
