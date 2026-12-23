import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  return (
    <section id="projects" className="work-section">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" /> 02 / Selected work</p>
            <h2 className="t">Projects with a purpose.</h2>
          </div>
          <p className="section-aside">A selection of websites, management systems, and tools I’ve worked on.</p>
        </div>
        <div className="project-list">
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} order={index} />)}
        </div>
      </div>
    </section>
  );
}
