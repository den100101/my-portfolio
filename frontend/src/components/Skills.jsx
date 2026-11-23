import { tech } from "../data/tech.js";
import Reveal from "./Reveal.jsx";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal as="h2" className="t">Skills</Reveal>
        <Reveal as="p" className="sub">The tools I use every day.</Reveal>
        <Reveal as="ul" className="chips big">
          {tech.map((t) => (
            <li key={t.name}>{t.name}</li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
