import { EXPERIENCE } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="A decade of building and shipping"
          summary="In one line: Abhishek KC has grown from an IT support and data specialist on internationally funded projects in Nepal into a freelance web developer and, since 2024, the founder of Webnetic Digital Solution in Sydney."
        />

        <div className="relative mt-14">
          {/* vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-paper-line sm:left-1/2"
          />

          <ol className="space-y-10">
            {EXPERIENCE.map((item, i) => {
              const dot =
                item.accent === "red" ? "bg-brand-red" : "bg-brand-blue";
              const left = i % 2 === 0;
              return (
                <Reveal key={`${item.role}-${item.period}`} as="li" delay={0.04}>
                  <div
                    className={[
                      "relative pl-8 sm:w-1/2 sm:pl-0",
                      left ? "sm:pr-12" : "sm:ml-auto sm:pl-12",
                    ].join(" ")}
                  >
                    {/* dot */}
                    <span
                      className={[
                        "absolute top-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-white",
                        dot,
                        "left-0 sm:left-auto",
                        left ? "sm:-right-[7px]" : "sm:-left-[7px]",
                      ].join(" ")}
                    />
                    <div
                      className={[
                        "card-hover rounded-2xl border border-paper-line bg-white p-6",
                        left ? "sm:text-right" : "",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "inline-block rounded-full px-3 py-1 text-xs font-semibold",
                          item.accent === "red"
                            ? "bg-brand-red/10 text-brand-red"
                            : "bg-brand-blue/10 text-brand-blue",
                        ].join(" ")}
                      >
                        {item.period}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-bold text-ink">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-ink-500">
                        {item.org} · {item.location}
                      </p>
                      <ul
                        className={[
                          "mt-3 space-y-1.5 text-sm leading-relaxed text-ink-500",
                          left ? "sm:list-none" : "",
                        ].join(" ")}
                      >
                        {item.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
