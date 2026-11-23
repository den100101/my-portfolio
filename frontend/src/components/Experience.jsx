import Reveal from "./Reveal.jsx";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal as="h2" className="t">Experience</Reveal>
        <Reveal as="p" className="sub">Where I’ve worked.</Reveal>
        <Reveal className="tl">
          <h3>Python Developer Intern</h3>
          <p className="meta">Elgada BPO Solutions, 3 months</p>
          <ul>
            <li>Wrote browser automation scripts in Python with Selenium and Playwright.</li>
            <li>Worked in a team, testing and reviewing code to keep quality high.</li>
            <li>Used Linux basics in the daily development environment.</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
