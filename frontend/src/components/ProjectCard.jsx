import { useSlideshow } from "../hooks/useSlideshow.js";

export default function ProjectCard({ project, order }) {
  const hasShots = project.shots?.length > 0;
  const { index, pause, resume } = useSlideshow(Math.max(project.shots?.length || 0, 1), 2200, order * 250);
  const linkLabel = project.linkLabel || "Open live project";
  const actionLabel = project.previewAction || "Visit project";

  return (
    <article className={`project-entry project-entry-${order + 1}`}>
      <a className={`project-visual${hasShots ? "" : " project-visual-empty"}`} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${linkLabel}: ${project.name}`} onMouseEnter={pause} onMouseLeave={resume} onFocus={pause} onBlur={resume}>
        {hasShots ? (
          <div className="project-screens">
            {project.shots.map((shot, n) => <img key={shot.src} src={shot.src} alt={shot.alt} className={n === index ? "active" : ""} loading="lazy" />)}
          </div>
        ) : (
          <div className="source-placeholder"><span className="placeholder-kicker">BROWSER TOOL / SOURCE CODE</span><strong>{project.name}</strong><span>Project preview image not provided</span></div>
        )}
        <span className="visual-action">{actionLabel} ↗</span>
      </a>
      <div className="project-details">
        <div className="project-index">{String(order + 1).padStart(2, "0")} <span> / </span>{project.meta}</div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.short}</p>
        <ul className="project-points">{project.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
        <ul className="project-tech">{project.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
        <div className="project-actions"><a className="text-link project-link" href={project.url} target="_blank" rel="noopener noreferrer">{linkLabel} <span aria-hidden="true">↗</span></a>{project.sourceUrl && <a className="text-link project-source-link" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">{project.sourceLabel || "View source"} <span aria-hidden="true">↗</span></a>}</div>
      </div>
    </article>
  );
}
