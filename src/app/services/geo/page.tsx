import type { Metadata } from "next";
import { withShare } from "../../../lib/share";
import Link from "next/link";
import { type FaqItem } from "../ServicesFaq";
import ServiceTemplate from "../ServiceTemplate";
import tpl from "../template.module.css";
import v from "../../sections/v3/v3.module.css";
import AiPlatforms from "./AiPlatforms";

const geoCases = [
  {
    href: "/results/empire-accountants",
    client: "Empire Accountants",
    services: "Structured Data / Industry Content / Business Information Page",
    image: "/images/empire-accountants-cover.webp",
    metric: { from: 5, to: 1, prefix: "Page " },
    metricLabel: "Target rankings, up from page 5",
  },
  {
    href: "/results/jensen-cpa",
    client: "Jensen CPA",
    services: "Service Pages / Author Information / Technical SEO",
    image: "/images/jensen-cpa-cover.webp",
    metric: { to: 395, prefix: "+", suffix: "%" },
    metricLabel: "Google Search impressions",
  },
  {
    href: "/results/kinsmen-consulting",
    client: "Kinsmen Consulting",
    services: "Service Pages / Local SEO / Website Development",
    image: "/images/kinsmen-hero.webp",
    metric: { to: 500, prefix: "$", suffix: "K" },
    metricLabel: "Revenue from new jobs",
  },
];

export const metadata: Metadata = withShare({
  title: "AI Search Optimization & GEO Services | Scale SEO",
  description:
    "AI search optimization and GEO services for professional service and B2B businesses. Improve visibility across Google AI Overviews, ChatGPT and AI-powered search.",
  alternates: { canonical: "/services/geo" },
});

const included: { title: string; icon: string; body: string[] }[] = [
  {
    title: "AI Search Visibility & Competitor Research",
    icon: "search",
    body: [
      "We investigate how AI platforms respond to questions potential clients ask about your industry and services.",
      "We review which businesses appear, what sources are referenced, how competitors are described, and where your business may be overlooked or inaccurately represented.",
    ],
  },
  {
    title: "Content Strategy & Development",
    icon: "page",
    body: [
      "We develop service pages, educational resources, case studies, and original insights that answer the questions prospective clients ask when researching and comparing businesses.",
      "Our work is built on your professional knowledge, your customer experience and your industry expertise.",
    ],
  },
  {
    title: "Technical SEO & Structured Data",
    icon: "gear",
    body: [
      "We review website accessibility, crawling, indexing, internal linking, and structured data to help search engines discover and interpret important information about your business.",
      "Where improvements are required, we implement them directly on your website.",
    ],
  },
  {
    title: "Brand Authority & Business Information",
    icon: "building",
    body: [
      "We strengthen the consistency and credibility of your business information across your website, professional profiles, industry directories, and relevant third-party publications.",
      "This includes how your company, services, locations, qualifications, and key people are represented online.",
    ],
  },
  {
    title: "AI Search Monitoring",
    icon: "chart",
    body: [
      "We monitor a selection of commercially relevant questions across AI search platforms, reviewing changes in brand mentions, citations, competitor visibility, and the accuracy of generated answers.",
      "These findings help guide ongoing improvements to your search strategy.",
    ],
  },
];

const measures: [string, string][] = [
  ["AI citations and mentions", "Whether your business or website appears in relevant AI-generated answers."],
  ["AI referral traffic", "Visits arriving from identifiable AI platforms, where analytics data is available."],
  ["Organic search performance", "Search visibility, website traffic, enquiries, and conversions associated with the wider SEO strategy."],
];

const faqs: FaqItem[] = [
  {
    q: "Can GEO help my business get more leads?",
    a: [
      "It can create additional opportunities for potential customers to discover your business while researching services through AI-powered search.",
      "However, increased visibility doesn’t automatically produce enquiries. Results depend on search demand, your website, your services, and how customers choose providers.",
    ],
  },
  {
    q: "Is GEO different from SEO?",
    a: [
      "GEO builds on many of the same foundations as traditional SEO, including useful content, technical accessibility, clear website structure, and credible business information.",
      "The difference is that GEO also considers how your business appears across AI-powered search experiences.",
    ],
  },
  {
    q: "Can you guarantee my business will appear in ChatGPT?",
    a: [
      "No. AI platforms determine which information and sources they use.",
      "We focus on improving the website and business information you control rather than promising specific AI recommendations or citations.",
    ],
  },
  {
    q: "Do I need GEO if I’m already investing in SEO?",
    a: [
      "Not necessarily as a separate service.",
      "For many businesses, AI search optimization can be incorporated into an existing SEO strategy. The right approach depends on your website’s current condition, business goals, and search opportunities.",
    ],
  },
];

const geoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/services/geo#webpage",
      "url": "https://scaleseo.co/services/geo",
      "name": "AI Search Optimization & GEO Services | Scale SEO",
      "description": "AI search optimization and GEO services for Canadian businesses. Improve your website's visibility across ChatGPT, Google AI search and other platforms.",
      "isPartOf": {
        "@id": "https://scaleseo.co/#website"
      },
      "mainEntity": {
        "@id": "https://scaleseo.co/services/geo#service"
      },
      "publisher": {
        "@id": "https://scaleseo.co/#organization"
      },
      "breadcrumb": {
        "@id": "https://scaleseo.co/services/geo#breadcrumb"
      },
      "inLanguage": "en-CA"
    },
    {
      "@type": "Service",
      "@id": "https://scaleseo.co/services/geo#service",
      "name": "AI Search Optimization & GEO Services",
      "alternateName": [
        "Generative Engine Optimization",
        "GEO Services",
        "AI Search Optimization",
        "AI SEO Services"
      ],
      "serviceType": "AI Search Optimization",
      "url": "https://scaleseo.co/services/geo",
      "description": "AI search optimization and generative engine optimization services focused on improving website content, technical accessibility, business information, structured data and visibility across AI-powered search experiences.",
      "provider": {
        "@id": "https://scaleseo.co/#organization"
      },
      "mainEntityOfPage": {
        "@id": "https://scaleseo.co/services/geo#webpage"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Canada"
      },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Professional service and B2B businesses"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "AI Search Optimization Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "AI Search Visibility & Competitor Research"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Content Strategy & Development"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Technical SEO & Structured Data"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Brand Authority & Business Information"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "AI Search Monitoring"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/services/geo#breadcrumb",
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
          "name": "AI Search Optimization",
          "item": "https://scaleseo.co/services/geo"
        }
      ]
    }
  ]
};

export default function GeoServicePage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(geoJsonLd) }}
      />

      <ServiceTemplate
        crumb="GEO (AI Search)"
        title="AI Search Optimization & GEO Services"
        heroLead="Help potential customers discover your business through ChatGPT, Google AI search, and other AI-powered platforms."
        heroBleed
        heroImage={{ src: "/images/geo-ai-search-phone.webp", alt: "Hand holding a phone showing an AI assistant with ChatGPT, Gemini, Claude and Perplexity icons" }}
        statementLabel="AI search optimization"
        statement="Be the brand AI models name when your buyers ask."
        statementBody={[
          "Scale SEO provides AI search optimization and Generative Engine Optimization (GEO) for professional service and B2B businesses across Canada.",
          "We help businesses build a stronger presence in AI-powered search by improving their website content, technical foundations, and the information available about their services.",
        ]}
        explainer={{
          title: "What Is AI Search Optimization?",
          lead: "AI search optimization, also known as Generative Engine Optimization (GEO), focuses on improving how businesses are discovered, understood, and referenced in AI-generated search results.",
          body: (
            <>
              <p>Unlike traditional search, where users typically browse a list of websites, AI platforms can provide direct answers, summaries, and business recommendations.</p>
              <p>For example, a business owner might ask ChatGPT to recommend an accounting firm specializing in corporate tax or compare consulting companies that serve Canadian businesses.</p>
              <p>GEO builds on traditional <Link href="/services/seo">SEO</Link>, helping businesses adapt their online presence to how customers increasingly research and compare service providers.</p>
            </>
          ),
        }}
        included={{
          title: "What\u2019s Included in Our GEO Services?",
          lead: "We blend technical SEO, original content creation and brand research to improve the information about your business that\u2019s out there on the web.",
          items: included,
          image: { src: "/images/calgary-skyline-bw.webp", alt: "Black and white panorama of the downtown Calgary skyline" },
        }}
        feature={<AiPlatforms />}
        cases={{
          title: "AI Search Optimization in Practice",
          lead: "Begin seeing results in as soon as 30 days.",
          items: geoCases.map((c) => ({
            name: c.client,
            tag: c.services,
            stats: "to" in c.metric ? [{ from: (c.metric as { from?: number }).from ?? 0, to: (c.metric as { to: number }).to, prefix: (c.metric as { prefix?: string }).prefix, suffix: (c.metric as { suffix?: string }).suffix, label: c.metricLabel }] : [],
            body: "text" in c.metric ? `${(c.metric as { text: string }).text}: ${c.metricLabel}` : "",
            href: c.href,
            cta: `View ${c.client} Case Study`,
            img: c.image,
          })),
        }}
        fit={{
          title: "How Do You Measure AI Search Visibility?",
          label: "AI search doesn\u2019t work exactly like traditional Google rankings, so we look at several indicators.",
          body: (
            <>
              <ul className={tpl.measures}>
                {measures.map(([k, d]) => <li key={k}><strong>{k}</strong><span>{d}</span></li>)}
              </ul>
              <p>The goal isn&rsquo;t simply to increase mentions of your business. It&rsquo;s to improve relevant visibility and understand whether that visibility contributes to customer enquiries.</p>
            </>
          ),
        }}
        faqs={faqs}
        cta={{ title: "Work Directly With an SEO Specialist", lead: "If you\u2019re interested in improving how your business is discovered online, we can review your current website and recommend where AI search optimization fits into your broader strategy." }}
      />
    </main>
  );
}
