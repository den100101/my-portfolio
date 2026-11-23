import { tech } from "../data/tech.js";
import TechLogo from "./TechLogo.jsx";

export default function TechMarquee() {
  const items = [...tech, ...tech];
  return (
    <div className="mq" aria-label="Technologies I use">
      <ul className="track">
        {items.map((item, i) => (
          <li className="lg" key={`${item.name}-${i}`} aria-hidden={i >= tech.length}>
            <TechLogo item={item} />
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
