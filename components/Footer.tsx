import { Github, Linkedin, Globe, ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-paper-line bg-white">
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white">
                <span className="font-display text-sm font-bold">W</span>
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-brand-red ring-2 ring-white" />
              </span>
              <span className="font-display text-base font-bold text-ink">
                Webnetic Digital Solution
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-500">
              A Sydney-based web studio founded by Abhishek KC, building fast,
              conversion-focused, SEO and AEO-ready websites for clients in
              Australia and around the world.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <SocialLink href={SITE.socials.github} label="GitHub">
                <Github size={18} />
              </SocialLink>
              <SocialLink href={SITE.socials.linkedin} label="LinkedIn">
                <Linkedin size={18} />
              </SocialLink>
              <SocialLink href={SITE.socials.website} label="Webnetic website">
                <Globe size={18} />
              </SocialLink>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ink-500 transition-colors hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">
              Studio
            </p>
            <address className="mt-4 space-y-1.5 text-sm not-italic text-ink-500">
              <p>{SITE.location.city}</p>
              <p>
                {SITE.location.region}, {SITE.location.country}
              </p>
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-ink"
                >
                  {SITE.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-paper-line pt-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-sm text-ink-500">
              © {year} Webnetic Digital Solution · Abhishek KC. All rights
              reserved.
            </p>
            <p className="text-xs text-ink-300">
              Built with Next.js &amp; TypeScript — engineered for modern SEO and
              AI answer engines.
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-paper-line px-4 py-2 text-sm font-medium text-ink-500 transition-colors hover:border-ink hover:text-ink"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-paper-line text-ink-500 transition-all hover:-translate-y-0.5 hover:border-ink hover:text-ink"
    >
      {children}
    </a>
  );
}
