# Abhishek KC — Portfolio (Webnetic Digital Solution)

A production-ready portfolio for **Abhishek KC**, programmer and founder of
**Webnetic Digital Solution** in Sydney, Australia. Built as a modern,
performance-first Next.js 14 application and engineered for SEO, AEO (Answer
Engine Optimization), and local/global (GEO) discoverability.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (custom red / blue / white / black brand palette)
- **Framer Motion** for scroll reveals and micro-interactions
- **HTML Canvas** for the interactive, cursor-reactive hero node network
- `next/font` for self-hosted **Space Grotesk** (display) + **Inter** (body)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
app/
  layout.tsx        # metadata, fonts, JSON-LD injection
  page.tsx          # composes all sections
  globals.css       # Tailwind layers + brand utilities
  api/contact/      # contact form endpoint (validation + honeypot)
  sitemap.ts        # generated sitemap
  robots.ts         # generated robots.txt
components/         # Hero, NeuralCanvas, CaseStudies, About, Services,
                    # Process, TechStack, ExperienceTimeline, Testimonials,
                    # Insights, FAQ, Contact, Footer, Navbar, Reveal, …
lib/
  data.ts           # single source of truth for all copy/content
  jsonld.ts         # structured-data graph (kept in sync with data.ts)
public/             # image assets
legacy/             # the previous static HTML site, archived
```

## SEO / AEO / GEO

- **SEO:** semantic HTML, a single H1 with logical H2/H3 hierarchy, full
  metadata (title, description, canonical, Open Graph, Twitter), descriptive
  alt text, and performance-first rendering for healthy Core Web Vitals.
- **AEO:** every key section opens with an answer-first summary, plus a
  dedicated FAQ with eight specific Q&As. A valid JSON-LD `@graph`
  (Organization, Person, WebSite, WebPage, FAQPage) lets answer engines parse
  and cite the content.
- **GEO:** Sydney / New South Wales / Australia appear naturally in content
  and in structured-data address fields, alongside clear "works worldwide"
  signals.

## Configuration

Update `lib/data.ts` for content, `SITE` for URLs/socials, and wire your email
provider in `app/api/contact/route.ts` (a `// hand off to your provider` marker
shows where). The Calendly link in `SITE.calendly` is a placeholder.
