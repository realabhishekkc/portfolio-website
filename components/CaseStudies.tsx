"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { CASE_STUDIES } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function CaseStudies() {
  return (
    <section id="work" className="section bg-paper-alt">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected Work"
          title="Case studies, not a logo wall"
          summary="Five real projects across travel, AI, corporate, and publishing — each one a study in clarity, speed, and search visibility."
        />

        <div className="mt-14 flex flex-col gap-8">
          {CASE_STUDIES.map((cs, i) => {
            const accentText =
              cs.accent === "red" ? "text-brand-red" : "text-brand-blue";
            const accentBg =
              cs.accent === "red" ? "bg-brand-red" : "bg-brand-blue";
            const reversed = i % 2 === 1;

            return (
              <Reveal key={cs.id} as="article" delay={0.05}>
                <div className="card-hover overflow-hidden rounded-3xl border border-paper-line bg-white">
                  <div
                    className={[
                      "grid gap-0 lg:grid-cols-2",
                      reversed ? "lg:[&>*:first-child]:order-2" : "",
                    ].join(" ")}
                  >
                    {/* Visual panel */}
                    <div className="relative min-h-[240px] overflow-hidden bg-ink lg:min-h-full">
                      <div className="absolute inset-0 grid-bg opacity-30" />
                      <div
                        className={[
                          "absolute inset-0 opacity-90",
                          cs.accent === "red"
                            ? "bg-[radial-gradient(70%_70%_at_30%_30%,rgba(225,29,42,0.55),transparent_60%)]"
                            : "bg-[radial-gradient(70%_70%_at_30%_30%,rgba(29,78,216,0.55),transparent_60%)]",
                        ].join(" ")}
                      />
                      <div className="relative flex h-full flex-col justify-between p-7">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                            {cs.tag}
                          </span>
                          <span className="text-xs font-medium text-white/60">
                            {cs.year}
                          </span>
                        </div>
                        <div>
                          <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                            {cs.name}
                          </p>
                          <a
                            href={cs.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-white/75 transition-colors hover:text-white"
                          >
                            {cs.domain}
                            <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Content panel */}
                    <div className="p-7 sm:p-9">
                      <h3 className="sr-only">{cs.name} case study</h3>
                      <p className="text-[15px] leading-relaxed text-ink-700">
                        {cs.context}
                      </p>

                      <div className="mt-6">
                        <p
                          className={[
                            "text-xs font-semibold uppercase tracking-wide",
                            accentText,
                          ].join(" ")}
                        >
                          The challenge
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">
                          {cs.challenge}
                        </p>
                      </div>

                      <div className="mt-6">
                        <p
                          className={[
                            "text-xs font-semibold uppercase tracking-wide",
                            accentText,
                          ].join(" ")}
                        >
                          What I delivered
                        </p>
                        <ul className="mt-2 space-y-2">
                          {cs.delivered.map((d) => (
                            <li
                              key={d}
                              className="flex gap-2 text-[15px] leading-relaxed text-ink-700"
                            >
                              <Check
                                size={17}
                                className={["mt-0.5 shrink-0", accentText].join(" ")}
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 rounded-2xl bg-paper-alt p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                          Outcome
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">
                          {cs.outcome}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {cs.tech.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 rounded-full border border-paper-line bg-white px-2.5 py-1 text-xs font-medium text-ink-500"
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${accentBg}`} />
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
