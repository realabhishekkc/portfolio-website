import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section bg-paper-alt">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="What working together feels like"
          summary="Sample testimonials shown below while real client quotes are collected — clearly marked as placeholders, written to reflect the kind of feedback the work aims for."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <figure className="card-hover flex h-full flex-col rounded-3xl border border-paper-line bg-white p-7">
                <Quote
                  size={28}
                  className={i % 2 === 0 ? "text-brand-red" : "text-brand-blue"}
                />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-paper-line pt-4">
                  <p className="font-display text-sm font-bold text-ink">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-300">{t.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
