import type { Metadata } from "next";
import { withShare } from "../lib/share";
import GeoResults, { type GeoResult } from "./services/geo/GeoResults";
import { Hero, Intro, Services, Testimonial, Founder, HandsOn, Industries, Process, Faq, Blog } from "./sections/v3/Sections";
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

const homeCases: GeoResult[] = [
  {
    name: "Jensen CPA \u00b7 Calgary, Canada",
    body: "We rebuilt Jensen CPA\u2019s website and helped more people find them online for corporate tax, bookkeeping, and fractional CFO services.",
    stats: [
      { value: "+395%", label: "Google Search impressions", count: { to: 395, prefix: "+", suffix: "%" } },
      { value: "+205%", label: "organic search clicks", count: { to: 205, prefix: "+", suffix: "%" } },
    ],
    href: "/results/jensen-cpa",
    cta: "View Jensen CPA Case Study",
    img: "/images/jensen-cpa-cover.webp",
    alt: "The Jensen CPA team",
  },
  {
    name: "Empire Accountants \u00b7 Brisbane, Australia",
    body: "We used technical SEO, dedicated service pages, and industry-specific content to help Empire Accountants reach page one for important business accounting searches.",
    stats: [{ value: "Page 1", label: "Google rankings, up from page 5", count: { from: 5, to: 1, prefix: "Page " } }],
    href: "/results/empire-accountants",
    cta: "View Empire Accountants Case Study",
    img: "/images/empire-accountants-cover.webp",
    alt: "The Empire Accountants team",
  },
  {
    name: "Kinsmen Consulting \u00b7 Calgary, Canada",
    body: "We expanded Kinsmen\u2019s website to better represent its commercial and residential concrete services, including dedicated pages for sport courts, structural slabs and other specialized projects.",
    stats: [{ value: "$500K", label: "Revenue generated from new jobs", count: { to: 500, prefix: "$", suffix: "K" } }],
    href: "/results/kinsmen-consulting",
    cta: "View Kinsmen Consulting Case Study",
    img: "/images/kinsmen-excavator.webp",
    alt: "Kinsmen Consulting excavator moving soil on a job site",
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
      <GeoResults
        id="results"
        label="Scale SEO Client Work"
        title="Selected Client Results"
        lead="Explore our SEO and website development work with accounting firms in Canada and Australia."
        button="View All Results"
        items={homeCases}
        stacked
      />
      <Testimonial />
      <Founder />
      <HandsOn />
      <Industries />
      <Process />
      <Faq faqs={faqs} title={"Frequently Asked Questions About Scale\u00a0SEO"} />
      <Blog />
    </main>
  );
}
