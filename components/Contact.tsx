"use client";

import { useState } from "react";
import { Send, Clock, MapPin, Mail, CalendarDays, Loader2, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Status = "idle" | "submitting" | "success" | "error";

const budgets = [
  "Under $2k",
  "$2k – $5k",
  "$5k – $10k",
  "$10k+ / not sure yet",
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="section bg-ink text-white">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            dark
            eyebrow="Contact"
            title="Let's build something worth finding"
            summary="Tell me a little about your project and I'll reply within one to two business days with honest, clear next steps — no pressure, no jargon."
          />

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3 text-white/80">
              <MapPin size={18} className="text-brand-red-soft" />
              {SITE.location.city}, {SITE.location.region}, {SITE.location.country}
              <span className="text-white/40">· working with clients worldwide</span>
            </li>
            <li className="flex items-center gap-3 text-white/80">
              <Mail size={18} className="text-brand-blue-soft" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-white/80">
              <Clock size={18} className="text-brand-red-soft" />
              Typical reply time: 1–2 business days
            </li>
            <li className="flex items-center gap-3 text-white/80">
              <CalendarDays size={18} className="text-brand-blue-soft" />
              <a href={SITE.calendly} className="hover:text-white">
                Prefer to talk? Book a discovery call
              </a>
              <span className="text-white/40">(Calendly)</span>
            </li>
          </ul>
        </div>

        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 size={44} className="text-brand-red-soft" />
                <p className="mt-4 font-display text-xl font-bold">Message sent</p>
                <p className="mt-2 max-w-sm text-sm text-white/70">
                  Thanks for reaching out. I&apos;ll get back to you within one to
                  two business days with clear next steps.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-ghost mt-6"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" htmlFor="name">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Email" htmlFor="email">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jane@company.com"
                      className={inputCls}
                    />
                  </Field>
                </div>

                <Field label="Project budget" htmlFor="budget">
                  <select id="budget" name="budget" required className={inputCls}>
                    <option value="" disabled>
                      Select a range
                    </option>
                    {budgets.map((b) => (
                      <option key={b} value={b} className="text-ink">
                        {b}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="About your project" htmlFor="message">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="What are you building, and what does success look like?"
                    className={`${inputCls} resize-none`}
                  />
                </Field>

                {/* honeypot — bots fill this, humans don't see it */}
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {status === "error" && (
                  <p className="text-sm text-brand-red-soft" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send project details
                      <Send size={15} />
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-white/40">
                  Your details go straight to Abhishek — never shared or sold.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition focus:border-brand-blue-soft focus:ring-2 focus:ring-brand-blue/40";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/60">
        {label}
      </span>
      {children}
    </label>
  );
}
