import photo from "../assets/photo.jpg";
import { profile } from "../data/profile.js";
import { useTypewriter } from "../hooks/useTypewriter.js";

export default function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <div className="wrap hero">
      <div>
        <p className="hi">Hi, I’m</p>
        <h1>{profile.name}</h1>
        <p className="role">
          <span>{role}</span>
          <span className="caret" />
        </p>
        <p className="lead">
          I build full-stack web apps with React, Flask, and MySQL, and I automate browsers with
          Python, Selenium, and Playwright.
        </p>
        <div className="btns">
          <a className="btn p" href="#hire">Hire me</a>
          <a className="btn" href="#projects">View my work</a>
        </div>
      </div>
      <div className="pic">
        <img src={photo} alt={`Photo of ${profile.name}`} />
      </div>
    </div>
  );
}
