import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { SITE } from "@/lib/data";
import { buildJsonLd } from "@/lib/jsonld";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const description =
  "Abhishek KC is a programmer and founder of Webnetic Digital Solution in Sydney, Australia — building fast, SEO and AEO-ready WordPress and Next.js websites for ambitious brands worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Programmer & Founder of ${SITE.brand}`,
    template: `%s — ${SITE.brand}`,
  },
  description,
  keywords: [
    "Abhishek KC",
    "Webnetic Digital Solution",
    "Sydney web developer",
    "Next.js developer Sydney",
    "WordPress developer Australia",
    "SEO AEO web design",
    "freelance web developer",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.brand,
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE.url,
    siteName: SITE.brand,
    title: `${SITE.name} — Programmer & Founder of ${SITE.brand}`,
    description,
    images: [
      {
        url: "/abhishek-kc.webp",
        width: 1200,
        height: 1200,
        alt: "Abhishek KC, founder of Webnetic Digital Solution in Sydney",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.brand}`,
    description,
    images: ["/abhishek-kc.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildJsonLd();

  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable}`}>
      <body>
        {/* Structured data for SEO / AEO — Organization, Person, WebSite, WebPage, FAQPage */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
