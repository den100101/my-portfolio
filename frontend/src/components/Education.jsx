const schools = [
  ["Bachelor of Science in Information Systems", "Makati Science Technological Institute", "2023 — 2027"],
  ["Information Technology and Communications", "Villamor Senior High School", "2018 — 2020"],
  ["Secondary Education", "Villamor High School", "2012 — 2016"],
];

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="wrap">
        <div className="section-heading compact-heading">
          <div><p className="eyebrow"><span className="eyebrow-rule" /> 05 / Background</p><h2 className="t">Where I learned.</h2></div>
          <p className="section-aside">The foundation behind the work.</p>
        </div>
        <div className="education-list">
          {schools.map(([name, school, years], index) => (
            <article className="education-row" key={name}>
              <span className="education-number">0{index + 1}</span>
              <div><h3>{name}</h3><p>{school}</p></div>
              <span className="education-years">{years}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
