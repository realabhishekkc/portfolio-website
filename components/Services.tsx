import { SERVICES } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="section bg-paper-alt">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title="Productized services, plain-language outcomes"
          summary="Webnetic offers four core services: conversion-focused business websites, custom Next.js applications, SEO and AEO-ready builds, and ongoing maintenance — each tied to a real problem and a tangible result."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.08}>
              <div className="card-hover group h-full rounded-3xl border border-paper-line bg-white p-7">
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm font-bold text-brand-red">
                    0{i + 1}
                  </span>
                  <span className="h-px flex-1 bg-paper-line" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  {s.title}
                </h3>

                <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-ink-300">
                      The problem
                    </dt>
                    <dd className="mt-1 text-ink-500">{s.pain}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
                      The solution
                    </dt>
                    <dd className="mt-1 text-ink-700">{s.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-brand-red">
                      The outcome
                    </dt>
                    <dd className="mt-1 text-ink-700">{s.outcome}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
