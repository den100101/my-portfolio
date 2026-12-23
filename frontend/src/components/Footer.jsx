import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top ↑</a>
        <span>Designed & built with care.</span>
      </div>
    </footer>
  );
}
