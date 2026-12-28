import type { Metadata } from "next";
import { withShare } from "../lib/share";
import { Hero, Intro, Services, Cases, Founder, HandsOn, Industries, Process, Compare, Faq, Blog } from "./sections/v3/Sections";
import { faqs } from "./sections/home/FAQ";
import v3 from "./sections/v3/v3.module.css";

export const metadata: Metadata = withShare({
  title: { absolute: "SEO Agency for Professional Services in Canada | Scale SEO" },
  description:
    "Scale SEO helps accounting firms and professional service businesses across Canada attract more clients through monthly SEO, web design and Google Ads.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SEO Agency for Professional Services in Canada | Scale SEO",
    description:
      "Scale SEO helps accounting firms and professional service businesses across Canada attract more clients through monthly SEO, web design and Google Ads.",
    url: "https://scaleseo.co",
    siteName: "Scale SEO",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Agency for Professional Services in Canada | Scale SEO",
    description:
      "Scale SEO helps accounting firms and professional service businesses across Canada attract more clients through monthly SEO, web design and Google Ads.",
  },
});

// Homepage-only schema — links to the global #website and #organization
// nodes defined in layout.tsx.
const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://scaleseo.co/#webpage",
  url: "https://scaleseo.co/",
  name: "SEO Agency for Professional Services in Canada | Scale SEO",
  description:
    "Scale SEO helps accounting firms and professional service businesses across Canada attract more clients through monthly SEO, web design and Google Ads.",
  isPartOf: {
    "@id": "https://scaleseo.co/#website",
  },
  about: {
    "@id": "https://scaleseo.co/#organization",
  },
  publisher: {
    "@id": "https://scaleseo.co/#organization",
  },
  inLanguage: "en-CA",
};

const accountingCases = [
  {
    href: "/results/jensen-cpa",
    client: "Jensen CPA \u00b7 Calgary, Canada",
    services: "SEO / Website Development / Content Strategy",
    image: "/images/jensen-cpa-cover.webp",
    metric: { to: 395, prefix: "+", suffix: "%" },
    metricLabel: "Google Search impressions",
    metricNote: "+205% organic search clicks",
    summary:
      "We rebuilt Jensen CPA\u2019s website and helped more people find them online for corporate tax, bookkeeping, and fractional CFO services.",
    cta: "View Jensen CPA Case Study",
  },
  {
    href: "/results/empire-accountants",
    client: "Empire Accountants \u00b7 Brisbane, Australia",
    services: "SEO / Technical SEO / Content Strategy",
    image: "/images/empire-accountants-cover.webp",
    metric: { from: 5, to: 1, prefix: "Page " },
    metricLabel: "Google rankings, up from page 5",
    summary:
      "We used technical SEO, dedicated service pages, and industry-specific content to help Empire Accountants reach page one for important business accounting searches.",
    cta: "View Empire Accountants Case Study",
  },
];

export default function Home() {
  return (
    <main className={`home ${v3.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <Hero />
      <Intro />
      <Services />
      <Cases cases={accountingCases} />
      <Founder />
      <HandsOn />
      <Industries />
      <Process />
      <Compare />
      <Faq faqs={faqs} />
      <Blog />
    </main>
  );
}
