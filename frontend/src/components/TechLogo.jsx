function PlaywrightMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6l9-2.5 1 7.5-3 7L3 17z" fill="#2ead33" />
      <path d="M21 8l-8-2 1 9 2 5 5-3z" fill="#e2574c" />
      <circle cx="7.5" cy="10" r="1.1" fill="#fff" />
      <circle cx="16.5" cy="12" r="1.1" fill="#fff" />
    </svg>
  );
}

export default function TechLogo({ item }) {
  const { Icon, color, bg = "#ffffff", custom } = item;
  return (
    <span className="tile" style={{ background: bg }}>
      {custom === "playwright" ? <PlaywrightMark /> : <Icon color={color} size={22} aria-hidden="true" />}
    </span>
  );
}
