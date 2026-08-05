"use client";

import { useState } from "react";

const categories = [
  "General Inquiry",
  "Bug Report",
  "Feedback / Idea",
  "Press / Business",
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, category, message }),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("sent");
      setName("");
      setEmail("");
      setCategory(categories[0]);
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  const inputClasses =
    "w-full border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted/60 transition-colors focus:border-accent-secondary focus:outline-none";
  const labelClasses =
    "text-xs uppercase tracking-[0.2em] text-foreground-muted";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClasses}>
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className={inputClasses}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="category" className={labelClasses}>
          What&apos;s this about?
        </label>
        <select
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className={`${inputClasses} appearance-none`}
        >
          {categories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Found a bug? Have an idea? Just want to say hi? Let us know."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 border border-accent bg-accent px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:glow-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send Message"}
        </button>
        {status === "sent" && (
          <p className="text-xs text-accent-secondary">
            Message sent — thanks for reaching out. We&apos;ll get back to
            you soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-xs text-accent">
            Something went wrong sending that. Please try again, or email us
            directly at Contact@projectironside.com.
          </p>
        )}
      </div>
    </form>
  );
}
