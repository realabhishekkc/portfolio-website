import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  /** answer-first summary line shown under the title (AEO) */
  summary?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  summary,
  align = "left",
  dark = false,
}: Props) {
  return (
    <Reveal
      className={[
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "",
      ].join(" ")}
    >
      <span className="eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
        {eyebrow}
      </span>
      <h2
        className={[
          "mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-ink",
        ].join(" ")}
      >
        {title}
      </h2>
      {summary && (
        <p
          className={[
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/70" : "text-ink-500",
          ].join(" ")}
        >
          {summary}
        </p>
      )}
    </Reveal>
  );
}
