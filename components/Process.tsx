import { PROCESS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Process"
          title="How a project actually runs"
          summary="Every project moves through five clear stages — discovery, design, build, launch, and optimisation — so you always know what's happening and what comes next."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} as="li" delay={i * 0.06}>
              <div className="card-hover h-full rounded-2xl border border-paper-line bg-white p-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-3xl font-bold text-paper-line">
                    {p.step}
                  </span>
                  <span
                    className={[
                      "h-2 w-2 rounded-full",
                      i % 2 === 0 ? "bg-brand-red" : "bg-brand-blue",
                    ].join(" ")}
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink-700">
                  {p.summary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {p.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
