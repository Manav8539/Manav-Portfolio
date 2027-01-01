"use client";
import { FormEvent, useState } from "react";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus("Message was not sent. Please email me directly.");
    }
    setBusy(false);
  }
  return (
    <section id="contact" className="bg-card/40 py-20">
      <div className="shell grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-4 text-mute">Open to software engineering internships and SDE roles.</p>
          <a className="link mt-4 break-all text-mint" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <form onSubmit={send} className="space-y-3">
          <input className="field" name="name" placeholder="Name" aria-label="Name" required maxLength={100} />
          <input className="field" name="email" type="email" placeholder="Email" aria-label="Email" required maxLength={200} />
          <input className="field" name="subject" placeholder="Subject" aria-label="Subject" required maxLength={150} />
          <textarea className="field" name="message" rows={5} placeholder="Message" aria-label="Message" required maxLength={3000} />
          <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
          <p role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
