"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-paper-alt">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers, up front"
          summary="Direct answers to the questions clients ask most about Webnetic Digital Solution — written so people and AI answer engines can both quote them accurately."
        />

        <div className="-mt-2">
          <dl className="divide-y divide-paper-line border-y border-paper-line">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={faq.question} delay={0.02}>
                  <div>
                    <dt>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 py-5 text-left"
                      >
                        <span className="font-display text-base font-semibold text-ink">
                          {faq.question}
                        </span>
                        <span
                          className={[
                            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors",
                            isOpen
                              ? "bg-brand-red text-white"
                              : "bg-white text-ink-500 ring-1 ring-paper-line",
                          ].join(" ")}
                        >
                          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </button>
                    </dt>
                    <dd
                      className={[
                        "grid overflow-hidden transition-all duration-300 ease-out",
                        isOpen
                          ? "grid-rows-[1fr] pb-5 opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      ].join(" ")}
                    >
                      <div className="min-h-0">
                        <p className="pr-10 text-[15px] leading-relaxed text-ink-500">
                          {faq.answer}
                        </p>
                      </div>
                    </dd>
                  </div>
                </Reveal>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
