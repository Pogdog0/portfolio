"use client";
import { useState, type FormEvent } from "react";
import type { SiteContent } from "@/lib/content";
function ContactForm({ responseTime }: { responseTime: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    try {
      const fields = Object.fromEntries(new FormData(form).entries());
      const contact = String(fields.contact).trim();
      if (!contact || (!contact.includes("@") && contact.length > 100))
        throw new Error("Please enter an email or Discord username.");
      if (contact.includes("@") && !contact.startsWith("@")) fields.email = contact;
      else fields.discord = contact.replace(/^@/, "");
      if (String(fields.description).trim().length < 10)
        throw new Error("Please include at least 10 characters about your project.");
      if (fields.budget) fields.description += "\n\nBudget: " + fields.budget;
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          typeof result.error === "string" ? result.error : "Unable to send your message right now.",
        );
      form.reset();
      setStatus("sent");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to send your message right now.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit}>
      <input className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company" />
      <label>
        Your name
        <input name="name" autoComplete="name" minLength={2} maxLength={120} required />
      </label>
      <label>
        Budget (optional)
        <input name="budget" maxLength={80} placeholder="Amount and currency" />
      </label>
      <label className="wide">
        Email or Discord username
        <input name="contact" required maxLength={254} placeholder="How should I reach you?" />
      </label>
      <label className="wide">
        What do you need help with?
        <textarea
          required
          rows={4}
          name="description"
          minLength={10}
          maxLength={4800}
          placeholder="Tell me about your game, the task and any deadlines."
        />
      </label>
      <button className="primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry ↗"}
      </button>
      {status === "sent" && (
        <p className="wide" role="status">
          Thanks, I received your message. {responseTime}.
        </p>
      )}
      {status === "error" && (
        <p className="wide" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
export function Contact({ settings: s }: { settings: SiteContent["settings"] }) {
  const [copy, setCopy] = useState("Copy");
  return (
    <section className="split block-section" id="contact">
      <div>
        <h2>Let’s talk.</h2>
        <p>
          {s.responseTime} · {s.location}
        </p>
        <a className="inline" href={"mailto:" + s.contactEmail}>
          {s.contactEmail} ↗
        </a>
        {s.discord && (
          <p>
            Discord · {s.discord}{" "}
            <button
              className="inline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(s.discord);
                  setCopy("Copied");
                } catch {
                  setCopy("Select the username to copy");
                }
              }}
            >
              {copy}
            </button>
          </p>
        )}
      </div>
      <ContactForm responseTime={s.responseTime} />
    </section>
  );
}
