"use client";

import { useState, FormEvent } from "react";
import { site } from "@/lib/config";

const projectTypes = [
  "Custom Home",
  "Remodel / Renovation",
  "Addition",
  "Commercial / Build-out",
  "Not sure yet",
];

const budgetRanges = [
  "Under $50k",
  "$50k – $150k",
  "$150k – $500k",
  "$500k – $1M",
  "$1M+",
  "Still determining",
];

const timelines = [
  "ASAP",
  "Within 3 months",
  "3–6 months",
  "6–12 months",
  "Just exploring",
];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = (data.get("name") as string) || "";
    const email = (data.get("email") as string) || "";
    const phone = (data.get("phone") as string) || "";
    const projectType = (data.get("projectType") as string) || "";
    const location = (data.get("location") as string) || "";
    const budget = (data.get("budget") as string) || "";
    const timeline = (data.get("timeline") as string) || "";
    const message = (data.get("message") as string) || "";

    const subject = `New project inquiry — ${name}`;
    const body = `Name: ${name}
Email: ${email}
Phone: ${phone}

Project Type: ${projectType}
Location: ${location}
Budget: ${budget}
Timeline: ${timeline}

Details:
${message}
`;

    const emailAddress = site.email;
    const mailto = `mailto:${emailAddress}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-stone-50 border border-stone-200 p-10 md:p-14 text-center">
        <div className="inline-flex w-14 h-14 rounded-full bg-ink text-white items-center justify-center mb-6">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-display text-3xl text-ink mb-3">
          Your email client should be open.
        </h3>
        <p className="text-stone-600 max-w-md mx-auto leading-relaxed">
          Just hit send and we'll be in touch within one business day. If
          nothing opened, email us directly at{" "}
          <a
            href={site.emailHref}
            className="text-ink underline underline-offset-2"
          >
            {site.email}
          </a>
          .
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 text-sm uppercase tracking-wider text-stone-500 hover:text-ink transition-colors"
        >
          ← Back to form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Name + Email */}
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>

      {/* Phone + Location */}
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Phone" name="phone" type="tel" />
        <Field label="Project location" name="location" placeholder="City, State" />
      </div>

      {/* Project type */}
      <SelectField label="Project type" name="projectType" options={projectTypes} required />

      {/* Budget + Timeline */}
      <div className="grid md:grid-cols-2 gap-6">
        <SelectField label="Budget range" name="budget" options={budgetRanges} />
        <SelectField label="Timeline" name="timeline" options={timelines} />
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm uppercase tracking-wider text-stone-500 mb-3">
          Tell us about your project
        </label>
        <textarea
          name="message"
          rows={6}
          required
          className="w-full border border-stone-300 bg-white px-4 py-3 text-ink focus:border-ink focus:outline-none transition-colors resize-none"
          placeholder="Scope, goals, anything you'd like us to know…"
        />
      </div>

      <button
        type="submit"
        className="w-full md:w-auto bg-ink text-white px-10 py-4 text-sm uppercase tracking-wider hover:bg-stone-700 transition-colors"
      >
        Send Inquiry
      </button>
      <p className="text-xs text-stone-500">
        This opens your email client with the message pre-filled. We typically
        reply within one business day.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm uppercase tracking-wider text-stone-500 mb-3">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full border border-stone-300 bg-white px-4 py-3 text-ink focus:border-ink focus:outline-none transition-colors"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm uppercase tracking-wider text-stone-500 mb-3">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full border border-stone-300 bg-white px-4 py-3 text-ink focus:border-ink focus:outline-none transition-colors"
      >
        <option value="" disabled>
          Select one…
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
