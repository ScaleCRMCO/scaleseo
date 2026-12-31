import type { Metadata } from "next";
import { withShare } from "../../../lib/share";
import Link from "next/link";
import { type FaqItem } from "../ServicesFaq";
import ServiceTemplate from "../ServiceTemplate";
import tpl from "../template.module.css";
import v from "../../sections/v3/v3.module.css";
import AiPlatforms from "./AiPlatforms";
import GeoResults, { type GeoResult } from "./GeoResults";

const geoCases: GeoResult[] = [
  {
    name: "Jensen CPA — Calgary, Canada",
    body: "We developed a library of original Canadian tax resources alongside dedicated corporate accounting service pages. Monthly AI search impressions grew from 208 to 9,764, while clicks increased from 4 to 76.",
    note: "Source: Google Search Console",
    stats: [
      { value: "+4,594%", label: "AI search impressions", count: { to: 4594, prefix: "+", suffix: "%" } },
      { value: "+1,800%", label: "AI search clicks", count: { to: 1800, prefix: "+", suffix: "%" } },
    ],
    href: "/results/jensen-cpa",
    img: "/images/jensen-cpa-cover.webp",
    alt: "The Jensen CPA team",
  },
  {
    name: "Empire Accountants — Brisbane, Australia",
    body: "Our ongoing work includes improving the firm's existing accounting resources, website structure, and technical SEO. Educational articles covering director loans, GST, and Australian tax matters have become valuable sources of AI search traffic.",
    note: "Source: Google Search Console",
    stats: [
      { value: "73,041", label: "AI search impressions", count: { to: 73041 } },
      { value: "930", label: "AI search clicks", count: { to: 930 } },
    ],
    href: "/results/empire-accountants",
    img: "/images/empire-accountants-cover.webp",
    alt: "The Empire Accountants team",
  },
  {
    name: "Kinsmen Consulting — Calgary, Canada",
    body: "We developed dedicated content around high-value concrete construction services. The company's sport court page and supporting permit guide accounted for more than half of its AI search clicks.",
    note: "Source: Google Search Console",
    stats: [
      { value: "+206%", label: "AI search impressions", count: { to: 206, prefix: "+", suffix: "%" } },
      { value: "55%", label: "of AI search clicks to sport court content", count: { to: 55, suffix: "%" } },
    ],
    href: "/results/kinsmen-consulting",
    img: "/images/kinsmen-excavator.webp",
    alt: "Kinsmen Consulting excavator moving soil on a job site",
  },
];

export const metadata: Metadata = withShare({
  title: "AI SEO & GEO Services Calgary | Scale SEO",
  description:
    "Calgary-based AI search optimization services for professional service firms and established businesses. Improve visibility across ChatGPT, Google AI Overviews and more.",
  alternates: { canonical: "/services/geo" },
});

const included: { title: string; icon: string; body: string[] }[] = [
  {
    title: "AI Search Visibility & Competitor Research",
    icon: "search",
    body: [
      "We look at how the AI platforms respond to the sorts of questions that a potential client might ask about your industry and your services.",
      "We look at which businesses are mentioned, what sources are cited, how the competition are described and where your business may be missing entirely or being misrepresented.",
    ],
  },
  {
    title: "Content Strategy & Development",
    icon: "page",
    body: [
      "We produce service pages, educational content, case studies and original insights that answer the very questions that a prospective client will be asking as they’re researching and comparing businesses.",
      "Our work is built on your professional knowledge, your customer experience and your industry expertise.",
    ],
  },
  {
    title: "Technical SEO & Structured Data",
    icon: "gear",
    body: [
      "We look at website accessibility, crawling, indexing, internal linking and structured data to help search engines find and understand the key information about your business.",
      "Where improvements are required, we implement them directly on your website.",
    ],
  },
  {
    title: "Brand Authority & Business Information",
    icon: "building",
    body: [
      "We enhance the consistency and credibility of your business information across your website, your professional profiles, your industry directories and all the relevant third party publications.",
      "This includes how your company, services, locations, qualifications, and key people are represented online.",
    ],
  },
  {
    title: "AI Search Monitoring",
    icon: "chart",
    body: [
      "We monitor a selection of commercially relevant questions across AI search platforms, reviewing changes in brand mentions, citations, competitor visibility, and the accuracy of generated answers.",
      "These findings will help to inform the ongoing improvements to your search strategy.",
    ],
  },
];

const measures: [string, string][] = [
  ["Brand Mentions", "We track how often your business shows up in the AI-generated answers we monitor and compare this with your competitors."],
  ["Website Citations", "We look at which pages and external sources AI platforms reference when answering questions related to your services."],
  ["AI Referral Traffic", "We measure website visits and inquiries that come from AI platforms, when analytics and conversion tracking make this possible."],
  ["Accuracy & Representation", "Whether AI platforms accurately describe your business, services, expertise, and geographic markets."],
];

const faqs: FaqItem[] = [
  { q: "What’s the difference between SEO and GEO?", a: ["Search engine optimization (SEO) is all about improving your visibility in search engines. Generative engine optimization (GEO) takes that a step further in terms of how your business appears in the AI-generated answers and recommendations.", "Both rely on accessible websites, useful content, and credible information."] },
  { q: "Can you get my business recommended by ChatGPT?", a: ["We can improve the information about your business and deal with any issues that may be impacting its discoverability.", "However no provider can guarantee that ChatGPT or any other AI platform will in fact recommend a particular business. The answer generated will be dependent upon the question, the sources available and the system."] },
  { q: "Do I need GEO if I’m already investing in SEO?", a: ["You may already have many of the foundations in place.", "An AI search visibility review can help identify opportunities that traditional keyword and ranking reports may overlook, including inaccurate business information, missing citations, and gaps in your coverage of customer questions."] },
  { q: "How long does AI search optimization take?", a: ["Some of the improvements (e.g. fixing outmoded or inaccurate website info) can be done quite quickly. Original content creation, building up your reputation and earning the relevant third party references generally takes a lot of ongoing work.", "The time it takes for these changes to appear in AI-generated answers varies across platforms."] },
  { q: "Which AI platforms do you work with?", a: ["We assess relevant search experiences across ChatGPT, Google AI Overviews, Google AI Mode, Gemini, Perplexity, and Claude, depending on your industry and target audience."] },
  { q: "How much do GEO services cost?", a: ["AI search optimization is included within our ongoing SEO engagements where relevant. The scope depends on your website, existing visibility, competition, and business objectives.", "[View our pricing and engagement details](/pricing)"] },
  { q: "Which businesses can benefit from GEO?", a: ["Businesses where the customer does their own research prior to making a purchase are the ones that are ideally placed to benefit from AI search optimization.", "This includes [accounting firms](/industries/accounting-firms), financial advisors, consultancies, professional service providers, and B2B companies."] },
  { q: "Does Scale SEO provide AI SEO services in Calgary?", a: ["Yes. Scale SEO is an independent SEO consultancy based in Calgary, Alberta. We provide AI search optimization for accounting firms, professional service providers and established businesses across Canada and internationally."] },
  { q: "How do you track whether AI platforms recommend my business?", a: ["We monitor relevant customer questions across AI search platforms, reviewing brand mentions, website citations and competitor visibility. We also use Google Search Console to measure performance across Google\u2019s AI search features and website analytics to identify referral traffic from AI platforms where available."] },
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
        title="AI SEO & Generative Engine Optimization Services"
        heroLead="Help potential clients discover your business through ChatGPT, Google AI Overviews, Gemini and Perplexity."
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
          label: "Our Capabilities",
          title: "What\u2019s Included in Our GEO Services?",
          lead: "We blend technical SEO, original content creation and brand research to improve the information that\u2019s out there about your business.",
          items: included,
          image: { src: "/images/calgary-skyline-bw.webp", alt: "Black and white panorama of the downtown Calgary skyline" },
        }}
        feature={<AiPlatforms />}
        afterHero={
          <GeoResults
            label="Selected Client Results"
            title="Measurable Results Across AI Search"
            lead="See how our work in technical SEO, website development, and original content has supported client visibility across Google AI Overviews and AI Mode."
            items={geoCases}
            stacked
          />
        }
        fit={{
          eyebrow: "Performance & Reporting",
          title: "How We Measure AI Search Visibility",
          label: "AI-generated answers vary based on the question, platform, location, and context. To measure performance, we track several indicators over time.",
          body: (
            <>
              <ul className={tpl.measures}>
                {measures.map(([k, d]) => <li key={k}><strong>{k}</strong><span>{d}</span></li>)}
              </ul>
              <p>We review these findings alongside your wider organic search performance to identify opportunities and inform future work.</p>
            </>
          ),
        }}
        faqs={faqs}
        cta={{
          title: "What Does AI Say About Your Business?",
          lead: (
            <>
              <p>See how your business shows up online, which competitors are getting noticed, and where you can boost your visibility.</p>
              <p>Talk one-on-one with <Link href="/corbin-jensen" className={v.inlineLink} style={{ color: "#FEFEFE" }}>Corbin Jensen</Link>, founder of Scale SEO, about your search presence and what you can do next.</p>
            </>
          ),
        }}
      />
    </main>
  );
}
