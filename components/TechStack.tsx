import { TECH_STACK } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function TechStack() {
  return (
    <section id="stack" className="section bg-ink text-white">
      <div className="container-x">
        <SectionHeading
          dark
          eyebrow="Tech Stack"
          title="The tools behind the work"
          summary="A focused, modern toolset chosen for speed and maintainability — from front-end frameworks to the SEO, analytics, and hosting that keep sites fast and findable."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25">
                <p className="font-display text-sm font-bold uppercase tracking-wide text-brand-red-soft">
                  {group.group}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-white/75"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-soft" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
