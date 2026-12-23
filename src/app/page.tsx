import type { Metadata } from "next";
import { withShare } from "../lib/share";
import { Hero, Intro, Services, Cases, Founder, HandsOn, Industries, Process, Compare, Faq, Blog, Cta } from "./sections/v3/Sections";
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
    services: "SEO / Website Development / Content Strategy / Google Ads",
    image: "/images/jensen-cpa-cover.webp",
    metric: { to: 395, prefix: "+", suffix: "%" },
    metricLabel: "Google Search Impressions",
    metricNote: "+205% organic clicks over the same comparison",
    summary:
      "We redeveloped Jensen CPA\u2019s website, significantly enhancing their search visibility for corporate tax, bookkeeping, and fractional CFO services. This led to nearly five times more Google Search impressions and three times more organic clicks when comparing the first and latest 30-day reporting periods. These results reflect performance from June to November 2026.",
  },
  {
    href: "/results/empire-accountants",
    client: "Empire Accountants \u00b7 Brisbane, Australia",
    services: "SEO / Technical SEO / Content Strategy",
    image: "/images/empire-accountants-cover.webp",
    metric: { from: 5, to: 1, prefix: "Page " },
    metricLabel: "Rankings (Up from Page 5)",
    summary:
      "Empire Accountants wanted to bring in more commercial clients by improving their organic search results. We updated their main service pages, improved how their website links between pages, and made technical and local SEO changes. Because of this, their targeted accounting searches moved up from page 5 to page 1 on Google, which made them much more visible in a competitive city market.",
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
      <Cta />
      <Blog />
    </main>
  );
}
