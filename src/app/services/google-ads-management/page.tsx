import type { Metadata } from "next";
import { withShare } from "../../../lib/share";
import Link from "next/link";
import { type FaqItem } from "../ServicesFaq";
import ServiceTemplate from "../ServiceTemplate";
import v from "../../sections/v3/v3.module.css";
import gi from "./included.module.css";
import IntroStatement from "../IntroStatement";
import Image from "next/image";

export const metadata: Metadata = withShare({
  title: { absolute: "Google Ads Management Calgary | PPC Services | Scale SEO" },
  description:
    "Google Ads management in Calgary for accounting firms and professional service businesses. Generate enquiries through targeted paid search campaigns.",
  alternates: { canonical: "/services/google-ads-management" },
});

const PAGE = "https://scaleseo.co/services/google-ads-management";

const included = [
  { title: "Campaign Strategy & Setup", body: "We conduct keyword research, competitor analysis, ad copywriting, and campaign setup tailored to your services, target locations, and budget." },
  { title: "Search Term & Budget Management", body: "We review the searches that trigger your ads, remove irrelevant terms, and adjust bids and budgets based on campaign performance." },
  { title: "Landing Page Optimization", body: "We review and enhance landing pages receiving advertising traffic to ensure potential customers clearly understand your services and can easily make an enquiry." },
  { title: "Conversion Tracking & Reporting", body: "We track phone calls, form submissions, and other relevant actions. We review ad spend and discuss inquiry quality with you to guide future decisions." },
];

function Included() {
  return (
    <section className={`${v.white} ${gi.sec}`} aria-labelledby="included-h">
      <div className={v.wrap}>
        <div className={gi.top}>
          <span className={gi.label}>Our Capabilities</span>
          <p className={gi.lead}>We manage Google Search campaigns from initial research and setup to ongoing optimization and reporting.</p>
        </div>
        <div className={gi.band}>
          <Image src="/images/calgary-downtown-bow-river.webp" alt="Downtown Calgary skyline and the Bow River" fill sizes="(max-width: 1440px) 100vw, 1280px" />
        </div>
        <h2 id="included-h" className={`${v.h2} ${gi.h2}`}>What&rsquo;s Included in <span>Google Ads Management?</span></h2>
        <ul className={gi.cols}>
          {included.map((x) => (
            <li key={x.title}>
              <svg className={gi.icon} viewBox="0 0 366 366" fill="none" stroke="currentColor" aria-hidden="true">
                <circle cx="183" cy="183" r="164" strokeWidth="36" />
                <path d="M101 139 H224.5 V262" strokeWidth="38" />
              </svg>
              <h3 className={gi.title}>{x.title}</h3>
              <p className={gi.body}>{x.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const faqs: FaqItem[] = [
  {
    q: "How much does Google Ads management cost?",
    a: [
      "Our monthly management fees are quoted individually based on your campaign requirements, target markets, and advertising budget.",
      "Advertising spend is paid directly to Google and is separate from our management fees.",
      "[View Our Pricing](/pricing)",
    ],
  },
  {
    q: "How much should I spend on Google Ads?",
    a: [
      "Your budget depends on the cost to reach potential customers, demand for your services, and the value of acquiring a new client.",
      "We assess these factors before recommending a starting budget.",
    ],
  },
  {
    q: "Is Google Ads included in monthly SEO?",
    a: [
      "Google Ads is an optional service, quoted separately from our monthly SEO management.",
      "When appropriate, we manage both campaigns together to ensure your paid and organic search strategies support the same business objectives.",
    ],
  },
  { q: "How quickly can Google Ads generate inquiries?", a: ["Ads can appear shortly after campaign approval. Inquiries may follow soon after, though performance depends on your budget, competition, offer, and website."] },
  { q: "Will I own my Google Ads account?", a: ["Yes. You retain ownership of your advertising account, campaign history, and data throughout our engagement."] },
  { q: "Do you manage Google Ads outside Calgary?", a: ["Yes. We work with businesses across Canada and internationally, tailoring campaigns to their services and target audiences."] },
];

const adsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/services/google-ads-management#webpage",
      "url": "https://scaleseo.co/services/google-ads-management",
      "name": "Google Ads Management Calgary | PPC Services | Scale SEO",
      "description": "Google Ads management in Calgary for accounting firms and professional service businesses. Generate enquiries through targeted paid search campaigns.",
      "isPartOf": {
        "@id": "https://scaleseo.co/#website"
      },
      "about": {
        "@id": "https://scaleseo.co/services/google-ads-management#service"
      },
      "mainEntity": {
        "@id": "https://scaleseo.co/services/google-ads-management#service"
      },
      "publisher": {
        "@id": "https://scaleseo.co/#organization"
      },
      "breadcrumb": {
        "@id": "https://scaleseo.co/services/google-ads-management#breadcrumb"
      },
      "inLanguage": "en-CA"
    },
    {
      "@type": "Service",
      "@id": "https://scaleseo.co/services/google-ads-management#service",
      "name": "Google Ads Management in Calgary",
      "alternateName": [
        "PPC Management",
        "Google Search Ads Management",
        "Paid Search Management"
      ],
      "serviceType": "Google Ads Management",
      "url": "https://scaleseo.co/services/google-ads-management",
      "description": "Scale SEO provides Google Ads management for accounting firms, professional service providers and established businesses across Canada and Australia. Services include keyword research, Google Search campaign setup, geographic targeting, negative keyword management, budget optimization, landing page improvements, conversion tracking and performance reporting. Paid search campaigns can complement ongoing SEO services.",
      "provider": {
        "@id": "https://scaleseo.co/#organization"
      },
      "mainEntityOfPage": {
        "@id": "https://scaleseo.co/services/google-ads-management#webpage"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Calgary"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Alberta"
        },
        {
          "@type": "Country",
          "name": "Canada"
        },
        {
          "@type": "Country",
          "name": "Australia"
        }
      ],
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Accounting firms, CPA practices, professional service providers, B2B companies and established service businesses"
      },
      "offers": {
        "@type": "Offer",
        "@id": "https://scaleseo.co/services/google-ads-management#offer",
        "name": "Monthly Google Ads Management",
        "url": "https://scaleseo.co/pricing",
        "description": "Google Ads management is an optional service quoted individually according to campaign requirements, target markets and advertising budget. Management fees are separate from monthly SEO fees and advertising spend paid directly to Google.",
        "seller": {
          "@id": "https://scaleseo.co/#organization"
        },
        "itemOffered": {
          "@id": "https://scaleseo.co/services/google-ads-management#service"
        }
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/services/google-ads-management#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://scaleseo.co/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://scaleseo.co/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Google Ads Management",
          "item": "https://scaleseo.co/services/google-ads-management"
        }
      ]
    }
  ]
};


export default function GoogleAdsPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(adsJsonLd) }} />
      <ServiceTemplate
        crumb="Google Ads Management"
        title="Google Ads Management in Calgary"
        heroLead="Reach potential clients while your organic search visibility grows."
        heroImgScale={0.85}
        heroImage={{ src: "/images/google-ads-search-results.webp", alt: "Monitor showing sponsored Google Ads results for a corporate tax search" }}
        hideStatement
        afterHero={<IntroStatement>Scale SEO manages Google Ads campaigns for accounting firms, professional service providers, and established businesses across Canada and internationally.</IntroStatement>}
        includedSlot={<Included />}
        splits={[
          {
            title: "Google Ads & SEO, Working Together",
            lead: "Paid visibility today. Organic growth over time.",
            body: (
              <>
                <p>Google Ads helps businesses reach potential customers through sponsored search results, while SEO builds long-term organic visibility.</p>
                <p>We manage both channels with your wider website strategy in mind, aligning keywords, landing pages, and conversion tracking.</p>
                <p>For accounting firms, this can mean targeting searches for corporate tax, bookkeeping, and advisory services while developing organic visibility for those same services.</p>
              </>
            ),
            image: { src: "/images/jensen-cpa-cover.webp", alt: "The Jensen CPA team in Calgary" },
            cta: { href: "/services/seo", label: "Explore Monthly SEO Services" },
          },
        ]}
        pricing={{
          title: "Google Ads Management Pricing",
          from: "Pricing",
          price: "Custom Monthly Quote",
          unit: "",
          body: [
            "Our management fees are based on your campaign scope, target markets, and advertising requirements.",
            "Google Ads can be managed independently or alongside an ongoing SEO campaign.",
            "Advertising spend is paid directly to Google and is separate from our management fees. You retain ownership of your account and campaign data.",
          ],
          points: ["Campaigns focused on qualified enquiries", "Clear reporting and ongoing optimization", "Full ownership of your advertising account and data"],
          cta: "View Pricing",
        }}
        faqs={faqs}
        faqSchema={false}
        cta={{ title: "Get More From Google Ads", lead: "Whether you\u2019re starting a new campaign or looking to improve an existing one, we\u2019ll review your goals and recommend a practical approach." }}
      />
    </main>
  );
}
