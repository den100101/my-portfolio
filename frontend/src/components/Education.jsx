import Reveal from "./Reveal.jsx";

const schools = [
  ["Bachelor of Science in Information Systems", "Makati Science, 2023 to 2027"],
  ["Information Technology and Communications", "Villamor Senior High, 2018 to 2020"],
  ["Villamor High School", "2012 to 2016"],
];

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Reveal as="h2" className="t">Education</Reveal>
        <div className="edu">
          {schools.map(([name, detail], i) => (
            <Reveal key={name} className="card" delay={i * 70}>
              <b>{name}</b>
              <span>{detail}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
