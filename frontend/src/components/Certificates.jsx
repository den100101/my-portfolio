import { useEffect, useState } from "react";
import { certificates } from "../data/certificates.js";
import Reveal from "./Reveal.jsx";

export default function Certificates() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="certificates">
      <div className="wrap">
        <Reveal as="h2" className="t">Certificates</Reveal>
        <Reveal as="p" className="sub">Courses I’ve completed. Click a certificate to view it.</Reveal>
        <div className="certs">
          {certificates.map((c, i) => (
            <Reveal key={c.id} className="card cert" delay={i * 70}>
              <button type="button" className="thumb" onClick={() => setOpen(c)} aria-label={`View the ${c.title} certificate`}>
                <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />
                <span>View certificate</span>
              </button>
              <h3>{c.title}</h3>
              <p className="meta">{c.issuer}</p>
              <p className="meta">Completed {c.date}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <button type="button" className="close" onClick={() => setOpen(null)} aria-label="Close">×</button>
          <img src={open.image} alt={`${open.title} certificate`} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
