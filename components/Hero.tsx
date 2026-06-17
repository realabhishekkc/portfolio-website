"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";

// Lazy-load the canvas: it isn't needed for first paint or for SEO.
const NeuralCanvas = dynamic(() => import("./NeuralCanvas"), { ssr: false });

const stat = [
  { value: "2018", label: "Freelancing since" },
  { value: "20+", label: "Sites shipped" },
  { value: "Sydney", label: "Based in" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      {/* Interactive node-network background */}
      <div className="pointer-events-auto absolute inset-0 -z-10">
        <NeuralCanvas />
      </div>
      {/* gradient washes to keep text readable over the canvas */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_70%_30%,rgba(29,78,216,0.18),transparent_60%),radial-gradient(50%_50%_at_20%_80%,rgba(225,29,42,0.16),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-x flex min-h-[100svh] flex-col justify-center pb-16 pt-28 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
            <MapPin size={13} className="text-brand-red-soft" />
            Sydney, New South Wales, Australia
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            I build{" "}
            <span className="text-gradient">AI-ready, high-converting</span>{" "}
            websites for ambitious brands.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            I&apos;m{" "}
            <span className="font-semibold text-white">Abhishek KC</span> —
            programmer and founder of{" "}
            <span className="font-semibold text-white">
              Webnetic Digital Solution
            </span>
            , a Sydney web studio. I pair WordPress reliability with Next.js
            engineering to ship fast, search- and answer-engine-friendly sites
            for clients across Australia and the world.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">
              Book a discovery call
              <ArrowRight size={16} />
            </a>
            <a href="#work" className="btn-ghost">
              View case studies
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
            {stat.map((s) => (
              <div key={s.label} className="border-l border-white/15 pl-4">
                <dt className="font-display text-2xl font-bold text-white">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wide text-white/50">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/40">
          <Sparkles size={12} className="text-brand-blue-soft" />
          Move your cursor
        </span>
      </div>
    </section>
  );
}
