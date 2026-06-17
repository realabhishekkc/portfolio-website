import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Insights() {
  return (
    <section id="insights" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Insights"
          title="Notes on performance, SEO & AI"
          summary="Short, practical writing on what actually moves the needle for modern websites — from Core Web Vitals to getting cited by AI answer engines."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSIGHTS.map((post, i) => (
            <Reveal key={post.title} delay={(i % 4) * 0.05}>
              <article className="card-hover group flex h-full flex-col rounded-2xl border border-paper-line bg-white p-6">
                <div className="flex items-center justify-between">
                  <span
                    className={[
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
                      i % 2 === 0
                        ? "bg-brand-red/10 text-brand-red"
                        : "bg-brand-blue/10 text-brand-blue",
                    ].join(" ")}
                  >
                    {post.category}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-ink-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </div>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-ink">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                  {post.summary}
                </p>
                <p className="mt-4 text-xs font-medium text-ink-300">
                  {post.readTime}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="text-sm text-ink-300">
            Sample article concepts — the writing reflects the topics Webnetic
            works in day to day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
