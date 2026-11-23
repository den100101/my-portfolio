import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import Reveal from "./Reveal.jsx";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal as="h2" className="t">Projects</Reveal>
        <Reveal as="p" className="sub">
          Tap or hover a project for details, or open the live demo to try the app. Free hosting can
          take a few seconds to wake up.
        </Reveal>
        <div className="grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} order={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
