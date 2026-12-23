import { tech } from "../data/tech.js";

export default function Skills() {
  const groups = [
    { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Vite"] },
    { title: "Backend & data", items: ["Python", "Flask", "MySQL"] },
    { title: "Automation & tools", items: ["Selenium", "Playwright", "Linux", "Git", "GitHub", "VS Code", "Render"] },
  ];
  const available = new Set(tech.map((item) => item.name));

  return (
    <section id="skills" className="skills-section">
      <div className="wrap skills-layout">
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" /> 04 / Toolkit</p>
          <h2 className="t">Tools of<br /><em>the trade.</em></h2>
        </div>
        <div className="skill-groups">
          {groups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>{group.items.filter((item) => available.has(item)).map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
