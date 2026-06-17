import Image from "next/image";
import { Globe2, Code2, ShieldCheck, Languages } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Reliable since 2018",
    text: "A long freelancing track record — clients come back because the work ships and the communication is clear.",
  },
  {
    icon: Code2,
    title: "Design and code",
    text: "Comfortable across the whole build: visual design, front-end engineering, performance, and SEO/AEO.",
  },
  {
    icon: Globe2,
    title: "Government-grade rigour",
    text: "Years on World Bank, Government of Nepal, and USAID-funded data projects built real discipline around accuracy.",
  },
  {
    icon: Languages,
    title: "Multicultural lens",
    text: "Roots in Nepal, based in Sydney — building for both local Australian and global audiences.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="About Abhishek"
            title="From freelancer to founder of a digital studio"
            summary="Abhishek KC is a Sydney-based programmer and the founder of Webnetic Digital Solution. He has built WordPress and Next.js websites since 2018, and now leads a studio focused on fast, conversion-driven, AI-ready web work."
          />

          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-ink-700">
            <p>
              The story starts in Nepal in 2018. While working as an IT Support
              Officer and data entry specialist at{" "}
              <strong className="font-semibold text-ink">
                Full Bright Consultancy Pvt. Ltd.
              </strong>
              , Abhishek supported funded projects in collaboration with the
              World Bank, the Government of Nepal, and USAID — work where accurate
              data, clean reporting, and dependable systems weren&apos;t optional.
              That same year he began freelancing, building websites in the
              evenings and on weekends.
            </p>
            <p>
              Over the following years freelancing grew from a side pursuit into a
              craft. He shipped WordPress sites for businesses and publishers, then
              moved deeper into custom development with Next.js, React, and
              TypeScript — learning to balance the editor-friendliness clients love
              with the performance and control that modern web apps demand.
            </p>
            <p>
              In 2024, now based in{" "}
              <strong className="font-semibold text-ink">Sydney, Australia</strong>
              , he founded{" "}
              <strong className="font-semibold text-ink">
                Webnetic Digital Solution
              </strong>{" "}
              — a modern, AI-aware web studio. The mission is simple: build
              websites that are fast, genuinely useful, and discoverable by both
              search engines and the AI answer engines people increasingly rely
              on. Same reliability he started with, now with a studio behind it.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-paper-line bg-ink">
              <div className="relative aspect-[4/3] w-full">
                <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_20%,rgba(29,78,216,0.35),transparent_60%),radial-gradient(50%_60%_at_20%_90%,rgba(225,29,42,0.3),transparent_60%)]" />
                <Image
                  src="/abhishek-kc.webp"
                  alt="Abhishek KC, programmer and founder of Webnetic Digital Solution, based in Sydney"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain object-bottom mix-blend-luminosity opacity-95"
                  priority={false}
                />
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.05}>
                <div className="card-hover h-full rounded-2xl border border-paper-line bg-white p-5">
                  <h.icon size={20} className="text-brand-red" />
                  <p className="mt-3 font-display text-sm font-bold text-ink">
                    {h.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                    {h.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
