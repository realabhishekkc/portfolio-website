/**
 * Single source of truth for site content. Keeping copy here (rather than
 * inline in components) makes the narrative easy to audit and keeps the
 * JSON-LD in lib/jsonld.ts consistent with what renders on the page.
 */

export const SITE = {
  name: "Abhishek KC",
  role: "Programmer & Founder of Webnetic Digital Solution",
  brand: "Webnetic Digital Solution",
  url: "https://www.abhishekkc.com",
  location: {
    city: "Sydney",
    region: "New South Wales",
    country: "Australia",
  },
  email: "kc2abhishek@gmail.com",
  calendly: "https://calendly.com/webnetic/discovery", // placeholder — swap for real link
  socials: {
    github: "https://github.com/realabhishekkc",
    linkedin: "https://www.linkedin.com/in/abhishekkc",
    website: "https://webnetic.com.au",
  },
} as const;

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export type CaseStudy = {
  id: string;
  name: string;
  url: string;
  domain: string;
  tag: string;
  year: string;
  context: string;
  challenge: string;
  delivered: string[];
  tech: string[];
  outcome: string;
  accent: "red" | "blue";
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "onelife",
    name: "One Life Tours Zakynthos",
    url: "https://onelifetourszakynthos.com",
    domain: "onelifetourszakynthos.com",
    tag: "Travel & Tourism",
    year: "2023",
    context:
      "A boat-tour operator on the Greek island of Zakynthos selling seasonal experiences to international travellers who research and book entirely on mobile.",
    challenge:
      "The previous site loaded slowly on holiday Wi-Fi and buried tour details, so visitors bounced before reaching an enquiry. Bookings depended on being found by people searching in several languages.",
    delivered: [
      "Mobile-first redesign with fast-loading galleries and clear per-tour pricing",
      "Structured tour pages with schema so each experience can surface in search",
      "Streamlined enquiry flow that routes straight to the operator's inbox",
    ],
    tech: ["WordPress", "Custom theme", "PHP", "Schema.org", "Core Web Vitals"],
    outcome:
      "A noticeably faster, clearer site where travellers can scan tours, understand pricing, and enquire in a couple of taps — built to be discoverable across the travel-research journey.",
    accent: "blue",
  },
  {
    id: "webnetic",
    name: "Webnetic Digital Solution",
    url: "https://webnetic.com.au",
    domain: "webnetic.com.au",
    tag: "Studio / Brand",
    year: "2024",
    context:
      "The home of the studio I founded in Sydney — the place prospective clients land before they decide to start a conversation.",
    challenge:
      "It had to do two jobs at once: prove technical credibility to founders who can read code, and stay plain-spoken enough for business owners who just want results.",
    delivered: [
      "Clear service architecture mapped to real client problems, not jargon",
      "Performance-first build with strong Core Web Vitals out of the gate",
      "SEO + AEO foundation: semantic structure, metadata, and structured data",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    outcome:
      "A studio site that loads fast, reads clearly, and is engineered so search engines and answer engines can both understand exactly what Webnetic does and where it operates.",
    accent: "red",
  },
  {
    id: "sasagrup",
    name: "Sasa Grup",
    url: "https://sasagrup.com.au",
    domain: "sasagrup.com.au",
    tag: "Corporate",
    year: "2023",
    context:
      "An Australian corporate group that needed a credible, professional presence to represent multiple business lines under one brand.",
    challenge:
      "Different divisions, one identity. The site had to communicate breadth without feeling cluttered, and be easy for a non-technical team to maintain.",
    delivered: [
      "Cohesive corporate design system across services and divisions",
      "Editor-friendly WordPress build so the team can update content safely",
      "On-page SEO structure and accessible, semantic markup",
    ],
    tech: ["WordPress", "Custom blocks", "PHP", "Responsive UI", "SEO"],
    outcome:
      "A polished, maintainable corporate site that presents several business lines cleanly and gives the in-house team full control of day-to-day updates.",
    accent: "blue",
  },
  {
    id: "hashifyai",
    name: "Hashify AI",
    url: "https://hashifyai.com",
    domain: "hashifyai.com",
    tag: "AI SaaS",
    year: "2024",
    context:
      "An AI product that needed a launch-ready marketing site to explain what it does and convert early adopters and signups.",
    challenge:
      "AI products live or die on clarity. The site had to make the value obvious in seconds and feel as modern as the product itself, while staying fast.",
    delivered: [
      "Conversion-focused landing experience with a sharp value proposition",
      "Component-driven Next.js build for fast iteration on messaging",
      "AEO-friendly content so AI assistants can summarise the product accurately",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Analytics"],
    outcome:
      "A crisp, fast launch site that frames the AI product clearly for both humans and the answer engines people increasingly use to discover tools.",
    accent: "red",
  },
  {
    id: "techtrends",
    name: "Tech Trends Central",
    url: "https://techtrendscentral.com",
    domain: "techtrendscentral.com",
    tag: "Publishing / Blog",
    year: "2022",
    context:
      "A content-heavy tech publication that depends on organic search traffic to reach readers interested in technology trends.",
    challenge:
      "Content sites need speed and structure at scale — fast article loads, clean information architecture, and markup search engines trust across hundreds of pages.",
    delivered: [
      "Performance-tuned WordPress build optimised for content velocity",
      "SEO-first information architecture, internal linking, and schema",
      "Readable typography and layout that keeps readers on the page",
    ],
    tech: ["WordPress", "PHP", "SEO", "Caching", "Schema.org"],
    outcome:
      "A fast, well-structured publishing platform engineered for search visibility, where new articles are easy to publish and easy for search engines to index.",
    accent: "blue",
  },
];

export type Service = {
  title: string;
  pain: string;
  solution: string;
  outcome: string;
};

export const SERVICES: Service[] = [
  {
    title: "Conversion-focused business websites",
    pain: "Your current site looks fine but visitors leave without enquiring, and you are not sure why.",
    solution:
      "A clear, fast site built around a single goal per page — strong messaging, obvious calls to action, and a layout that guides people toward contacting you.",
    outcome:
      "More enquiries from the same traffic, on a site that loads quickly and reads clearly on every device.",
  },
  {
    title: "Custom Next.js applications",
    pain: "Off-the-shelf templates can't do what your product or business actually needs.",
    solution:
      "Hand-built Next.js and React applications with clean, typed code — bespoke interfaces, integrations, and dynamic content that fit your workflow.",
    outcome:
      "A fast, maintainable product you own outright, ready to grow without fighting a rigid template.",
  },
  {
    title: "SEO & AEO-ready builds",
    pain: "You're invisible in search, and now AI assistants are answering questions about your industry without mentioning you.",
    solution:
      "Semantic structure, clean metadata, structured data (JSON-LD), and answer-first content so both Google and AI answer engines can understand and cite you.",
    outcome:
      "A site engineered to be found and quoted — by search engines and by tools like ChatGPT, Claude, and Perplexity.",
  },
  {
    title: "Maintenance, support & care",
    pain: "Updates pile up, things break, and you don't have time to keep your site healthy.",
    solution:
      "Ongoing updates, monitoring, backups, and performance checks — plus a real person who replies when something needs attention.",
    outcome:
      "A site that stays fast, secure, and current, so you can focus on running the business instead of patching the website.",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  summary: string;
  detail: string;
};

export const PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    summary: "We start by getting clear on your goals, audience, and what success looks like.",
    detail:
      "A focused conversation about your business, the people you want to reach, and the one or two outcomes that matter most. No assumptions — just a shared, written brief.",
  },
  {
    step: "02",
    title: "Design",
    summary: "I turn the brief into a clear structure and visual direction before any heavy code is written.",
    detail:
      "Sitemap, content hierarchy, and design direction in your brand's voice. You see and sign off on the direction early, so there are no surprises later.",
  },
  {
    step: "03",
    title: "Build",
    summary: "I build the site with clean, accessible, performance-first code.",
    detail:
      "Whether it's WordPress or a custom Next.js app, the build is semantic, responsive, and SEO/AEO-ready from the first commit — not bolted on at the end.",
  },
  {
    step: "04",
    title: "Launch",
    summary: "We ship carefully, with testing, redirects, and analytics in place.",
    detail:
      "Cross-device testing, Core Web Vitals checks, structured data validation, and clean redirects so launch day is calm and nothing drops out of search.",
  },
  {
    step: "05",
    title: "Optimise",
    summary: "After launch I keep measuring and improving what's actually moving the needle.",
    detail:
      "Real data guides the next round of changes — speed, content, and conversion tweaks — so the site keeps getting better instead of going stale.",
  },
];

export type TechGroup = { group: string; items: string[] };

export const TECH_STACK: TechGroup[] = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5 / CSS3"],
  },
  {
    group: "Backend & CMS",
    items: ["WordPress", "PHP", "Node.js", "Headless CMS", "REST APIs"],
  },
  {
    group: "SEO, AEO & Analytics",
    items: ["JSON-LD / Schema.org", "Google Search Console", "GA4", "Core Web Vitals", "Answer-first content"],
  },
  {
    group: "Hosting & DevOps",
    items: ["Vercel", "Git / GitHub", "CI/CD", "CDN & caching", "Cloud hosting"],
  },
];

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  location: string;
  points: string[];
  accent: "red" | "blue";
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2024 — Present",
    role: "Founder & Lead Developer",
    org: "Webnetic Digital Solution",
    location: "Sydney, Australia",
    accent: "red",
    points: [
      "Founded a modern, AI-aware web studio building conversion-focused sites and custom Next.js apps.",
      "Lead design, development, and SEO/AEO strategy for clients across travel, AI, and corporate sectors.",
      "Set the studio's standard: fast builds, clean code, clear communication, and reliable support.",
    ],
  },
  {
    period: "2018 — Present",
    role: "Freelance Web Developer",
    org: "Independent",
    location: "Nepal → Sydney",
    accent: "blue",
    points: [
      "Building high-quality WordPress and custom Next.js websites for clients since 2018.",
      "Long-term freelancing track record across tourism, publishing, corporate, and SaaS projects.",
      "Comfortable owning the whole pipeline — design, build, SEO, performance, and ongoing care.",
    ],
  },
  {
    period: "2018 — 2022",
    role: "IT Support Officer & Data Entry Specialist",
    org: "Full Bright Consultancy Pvt. Ltd.",
    location: "Nepal",
    accent: "blue",
    points: [
      "Provided IT support and managed data on funded projects with the World Bank, Government of Nepal, and USAID.",
      "Focused on accurate data, clean reporting, and digital-transformation support for development programs.",
      "Built the discipline around accuracy, reliability, and documentation that still shapes how I work.",
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  placeholder: boolean;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Abhishek understood what we needed before we could fully explain it. The site is fast, the enquiries went up, and he actually replies when we need something.",
    name: "Sample Client",
    title: "Tourism Operator — sample testimonial placeholder",
    placeholder: true,
  },
  {
    quote:
      "Clean code, clear communication, and no drama at launch. He treats our website like it's his own business on the line.",
    name: "Sample Client",
    title: "SaaS Founder — sample testimonial placeholder",
    placeholder: true,
  },
  {
    quote:
      "We finally have a corporate site our whole team can update without breaking anything. Exactly what we asked for.",
    name: "Sample Client",
    title: "Operations Lead — sample testimonial placeholder",
    placeholder: true,
  },
];

export type Insight = {
  title: string;
  summary: string;
  category: string;
  readTime: string;
};

export const INSIGHTS: Insight[] = [
  {
    title: "AEO in 2026: how to get cited by AI answer engines",
    summary:
      "Answer Engine Optimization is the new front page. A practical look at structuring content and schema so ChatGPT, Claude, and Perplexity can quote your business accurately.",
    category: "AEO",
    readTime: "6 min read",
  },
  {
    title: "Why Core Web Vitals still decide who converts",
    summary:
      "Speed is not a vanity metric. How load time, layout stability, and interactivity quietly shape whether a visitor becomes an enquiry.",
    category: "Performance",
    readTime: "5 min read",
  },
  {
    title: "WordPress vs. Next.js: choosing the right tool",
    summary:
      "Both are excellent — for different jobs. A founder-friendly guide to picking the platform that fits your content, budget, and growth plans.",
    category: "Strategy",
    readTime: "7 min read",
  },
  {
    title: "Structured data, explained without the jargon",
    summary:
      "JSON-LD sounds intimidating. Here's what it actually does, why it helps search and AI understand your site, and where it pays off most.",
    category: "SEO",
    readTime: "4 min read",
  },
];

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "What kind of websites does Webnetic Digital Solution build?",
    answer:
      "Webnetic builds two main types of sites: conversion-focused business and corporate websites (often on WordPress for easy editing) and custom web applications built with Next.js, React, and TypeScript. Every build is performance-first and engineered for SEO and Answer Engine Optimization from the start.",
  },
  {
    question: "Does Abhishek work with clients outside Australia?",
    answer:
      "Yes. Webnetic is based in Sydney, New South Wales, Australia, and works with clients globally. Past projects span a boat-tour operator in Greece, an AI SaaS product, a tech publication, and Australian corporate clients — collaborating remotely across time zones.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A focused business website usually takes around two to four weeks from discovery to launch, depending on content readiness and scope. Custom Next.js applications take longer and are scoped individually. You get a clear timeline in writing before the build begins.",
  },
  {
    question: "How are SEO and Answer Engine Optimization (AEO) handled?",
    answer:
      "SEO and AEO are built in, not bolted on. Sites ship with semantic HTML, a logical heading hierarchy, clean metadata, Open Graph tags, and JSON-LD structured data. Key sections lead with clear, answer-first summaries so both search engines and AI answer engines can understand and cite the content accurately.",
  },
  {
    question: "What industries has Abhishek worked with?",
    answer:
      "Travel and tourism, AI and SaaS, corporate and professional services, and online publishing. Earlier roles also included IT support and data work on World Bank, Government of Nepal, and USAID-funded projects, which built a strong foundation in accuracy and reliability.",
  },
  {
    question: "WordPress or custom Next.js — which is right for me?",
    answer:
      "It depends on your goals. WordPress is ideal when your team needs to edit content frequently and the requirements are standard. Next.js is the right call for custom interfaces, product apps, or maximum performance and control. Abhishek works fluently in both and recommends the honest fit, not the bigger invoice.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer:
      "Yes. Webnetic offers ongoing maintenance covering updates, backups, monitoring, security, and performance checks — with a real person who responds when something needs attention, so your site stays fast and secure after launch.",
  },
  {
    question: "How do I start a project with Webnetic?",
    answer:
      "Book a discovery call or send a short project description through the contact form on this page. You'll get a reply within one to two business days with clear next steps, an honest assessment of fit, and a proposed timeline.",
  },
];
