import photo from "../assets/photo.jpg";
import { profile } from "../data/profile.js";
import { useTypewriter } from "../hooks/useTypewriter.js";

export default function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <section className="intro-section" aria-labelledby="intro-title">
      <div className="wrap intro-layout">
        <div className="intro-copy">
          <p className="eyebrow"><span className="eyebrow-rule" /> Developer · Philippines</p>
          <h1 id="intro-title">Building useful things for <em>real businesses.</em></h1>
          <p className="intro-role">{role}<span className="caret" /></p>
          <p className="lead">I’m {profile.name}. I build web applications, business systems, and browser automation tools with React, Python, and Flask.</p>
          <div className="intro-links">
            <a className="text-link" href="#projects">Explore selected work <span aria-hidden="true">↘</span></a>
            <a className="text-link muted-link" href="#hire">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="portrait">
          <img src={photo} alt={`Portrait of ${profile.name}`} />
          <figcaption><span>01 / ABOUT</span><span>{profile.name}</span></figcaption>
        </figure>
        <div className="intro-note">
          <span className="note-number">01</span>
          <p>From the first screen to the database behind it, I like building tools that solve everyday problems.</p>
        </div>
      </div>
    </section>
  );
}
