"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";

const inputCls =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors duration-150 focus:border-gold focus:outline-none";

/**
 * Zero-backend appointment request: submitting composes a prefilled email
 * in the visitor's mail client. Swap for a form provider or API route when
 * the clinic connects one.
 */
export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "Highland Village",
    service: "",
    message: "",
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Appointment request — ${form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        `Preferred location: ${form.location}`,
        form.service && `Interested in: ${form.service}`,
        "",
        form.message,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            Name
          </span>
          <input required value={form.name} onChange={set("name")} placeholder="Your name" className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            Phone
          </span>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="(555) 555-5555"
            className={inputCls}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            Preferred Location
          </span>
          <select value={form.location} onChange={set("location")} className={inputCls}>
            <option>Highland Village</option>
            <option>Highland Park</option>
            <option>Either / Telemedicine</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            Interested In <span className="normal-case opacity-60">(optional)</span>
          </span>
          <input
            value={form.service}
            onChange={set("service")}
            placeholder="e.g. Botox, weight loss, annual physical"
            className={inputCls}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-muted">
          Message
        </span>
        <textarea
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell us what you're looking for and when you're available…"
          className={inputCls}
        />
      </label>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 font-medium text-cream transition-all duration-200 hover:bg-gold active:scale-[0.98] sm:w-auto sm:px-10"
      >
        <Send size={15} />
        Send Appointment Request
      </button>
      <p className="text-xs text-muted">
        This opens your email app with the request prefilled — or skip the form and call us
        directly at{" "}
        <a href={site.phoneHref} className="font-medium text-gold">
          {site.phone}
        </a>
        .
      </p>
    </form>
  );
}
