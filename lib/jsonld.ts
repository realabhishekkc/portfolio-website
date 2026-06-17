import { SITE, FAQS, CASE_STUDIES } from "./data";

/**
 * JSON-LD graph kept in sync with on-page content. A single @graph keeps the
 * entities (Organization, Person, WebSite, WebPage, FAQPage) cross-referenced
 * by @id so search and answer engines can resolve relationships cleanly.
 */
export function buildJsonLd() {
  const orgId = `${SITE.url}/#organization`;
  const personId = `${SITE.url}/#abhishek-kc`;
  const websiteId = `${SITE.url}/#website`;
  const webpageId = `${SITE.url}/#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE.brand,
        legalName: "Webnetic Digital Solution",
        url: SITE.url,
        logo: `${SITE.url}/abhishek-kc.webp`,
        image: `${SITE.url}/abhishek-kc.webp`,
        email: SITE.email,
        founder: { "@id": personId },
        foundingDate: "2024",
        description:
          "Sydney-based web studio building conversion-focused, SEO and AEO-ready websites and custom Next.js applications for ambitious brands worldwide.",
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.location.city,
          addressRegion: SITE.location.region,
          addressCountry: "AU",
        },
        areaServed: ["Australia", "Worldwide"],
        sameAs: [
          SITE.socials.github,
          SITE.socials.linkedin,
          SITE.socials.website,
          ...CASE_STUDIES.map((c) => c.url),
        ],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE.name,
        jobTitle: "Programmer & Founder",
        email: SITE.email,
        url: SITE.url,
        image: `${SITE.url}/abhishek-kc.webp`,
        worksFor: { "@id": orgId },
        founderOf: { "@id": orgId },
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.location.city,
          addressRegion: SITE.location.region,
          addressCountry: "AU",
        },
        nationality: { "@type": "Country", name: "Nepal" },
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "WordPress",
          "Web Performance",
          "Search Engine Optimization",
          "Answer Engine Optimization",
        ],
        sameAs: [SITE.socials.github, SITE.socials.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE.url,
        name: `${SITE.name} — ${SITE.brand}`,
        publisher: { "@id": orgId },
        inLanguage: "en-AU",
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: SITE.url,
        name: `${SITE.name} — Programmer & Founder of ${SITE.brand}`,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        inLanguage: "en-AU",
        description:
          "Portfolio of Abhishek KC — programmer and founder of Webnetic Digital Solution in Sydney. WordPress and Next.js builds engineered for performance, SEO, and AEO.",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };
}
