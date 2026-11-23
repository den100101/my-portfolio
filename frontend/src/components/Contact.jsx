import { useState } from "react";
import { sendMessage } from "../api/contact.js";
import { profile } from "../data/profile.js";
import Reveal from "./Reveal.jsx";

const empty = { name: "", email: "", message: "", website: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", text: "Sending… if the server was asleep this can take up to a minute." });
    try {
      await sendMessage(form);
      setForm(empty);
      setStatus({ state: "sent", text: "Message sent. I’ll reply to your email soon." });
    } catch (err) {
      const text =
        err.name === "AbortError"
          ? "The server took too long to respond. Please try again, or email me directly."
          : err.message;
      setStatus({ state: "error", text });
    }
  };

  const busy = status.state === "sending";

  return (
    <section id="hire">
      <div className="wrap">
        <Reveal className="hire">
          <div>
            <h2 className="t">Want to hire me?</h2>
            <p>Tell me about the role or project. Your message goes straight to my email, and I’ll reply to the address you give.</p>
            <div className="cl">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.phoneHref}>{profile.phone}</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
          <form onSubmit={submit}>
            <label>Your name
              <input name="name" value={form.name} onChange={update} required maxLength={100} autoComplete="name" />
            </label>
            <label>Your email
              <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
            </label>
            <label>Message
              <textarea name="message" value={form.message} onChange={update} required minLength={10} maxLength={2000} placeholder="Role, company, and what you need built" />
            </label>
            <input className="hp" name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="btn p" type="submit" disabled={busy}>
              {busy ? "Sending…" : "Send my message"}
            </button>
            <p className={`note ${status.state}`} role="status" aria-live="polite">
              {status.text || "I usually reply within a day."}
              {status.state === "error" && (
                <> You can also write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
