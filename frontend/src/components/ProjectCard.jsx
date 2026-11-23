import { useSlideshow } from "../hooks/useSlideshow.js";
import Reveal from "./Reveal.jsx";

export default function ProjectCard({ project, order }) {
  const { index, pause, resume } = useSlideshow(project.shots.length, 1500, order * 300);

  return (
    <Reveal as="article" className="card" delay={(order % 2) * 70}>
      <a
        className="pv"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the live demo of ${project.name}`}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
      >
        <span className="bar">
          <i /><i /><i />
          <em>{project.domain}</em>
        </span>
        <span className="shots">
          {project.shots.map((shot, n) => (
            <img key={shot.src} src={shot.src} alt={shot.alt} className={n === index ? "on" : ""} />
          ))}
          <small>Open live demo</small>
        </span>
      </a>
      <h3>{project.name}</h3>
      <p className="meta">{project.meta}</p>
      <p className="sum">{project.short}</p>
      <p className="hint">Hover for details</p>
      <div className="more">
        <div>
          <ul>
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="chips">
        {project.chips.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <a className="link" href={project.url} target="_blank" rel="noopener noreferrer">
        Open the live demo
      </a>
    </Reveal>
  );
}
