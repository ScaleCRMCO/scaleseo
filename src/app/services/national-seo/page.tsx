import type { Metadata } from "next";
import { withShare } from "../../../lib/share";
import Link from "next/link";
import { type FaqItem } from "../ServicesFaq";
import ServiceTemplate, { ICONS } from "../ServiceTemplate";
import CapsSection from "../CapsSection";
import ns from "./national.module.css";
import { Btn } from "../../sections/v3/ui";
import v from "../../sections/v3/v3.module.css";

const TITLE = "National SEO Services Canada | Scale SEO";
const DESCRIPTION =
  "National SEO services for Canadian businesses. Improve search visibility across Canada with founder-led SEO, technical improvements and content strategy.";
const URL = "https://scaleseo.co/services/national-seo";

export const metadata: Metadata = withShare({
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/services/national-seo" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: "/images/share/toronto-cn-tower.jpg", width: 1200, height: 630 }] },
});

/* === Content ============================================================ */

const audiences = [
  {
    title: "Accounting & Financial Services",
    icon: "building",
    body: [
      "Accounting firms offering specialized services, such as corporate tax, business advisory, and fractional CFO support, may work with clients across multiple provinces.",
      "A national SEO strategy can help these firms reach businesses searching for their expertise rather than focusing exclusively on local accounting searches.",
    ],
  },
  {
    title: "Professional Services & Consulting",
    icon: "briefcase",
    body: [
      "Consultancies, advisory firms, and other professional service businesses often work with clients remotely.",
      "Their SEO strategy should reflect the industries, business problems, and specialized services they support, not necessarily the city where their office is located.",
    ],
  },
  {
    title: "B2B & Specialized Service Providers",
    icon: "chart",
    body: [
      "B2B companies may serve a smaller group of potential customers spread across a much larger geographic market.",
      "National SEO helps these businesses develop visibility for relevant industry searches, specialized solutions, and the questions prospective customers ask before choosing a provider.",
    ],
  },
];

const searchExamples: { q: string; o: string; c: "local" | "provincial" | "national" | "potential" }[] = [
  { q: "Accountant near me", o: "Local", c: "local" },
  { q: "Bookkeeping services Calgary", o: "Local", c: "local" },
  { q: "Corporate tax accountant Alberta", o: "Provincial", c: "provincial" },
  { q: "Fractional CFO services Canada", o: "National", c: "national" },
  { q: "Accounting for construction companies", o: "Potentially national", c: "potential" },
  { q: "Virtual bookkeeping for law firms", o: "Potentially national", c: "potential" },
];

function CompeteNationally() {
  return (
    <section className={`${v.grey} ${ns.sec}`} aria-labelledby="compete-h">
      <div className={`${v.wrap} ${ns.grid}`}>
        <div>
          <span className={ns.label}>Our Approach</span>
          <h2 id="compete-h" className={`${v.h2} ${ns.h2}`}>Which Services Can You Compete for Nationally?</h2>
          <div className={ns.intro}>
            <p className={v.p}>One of the first things we do is decide which services are worth promoting across Canada.</p>
            <p className={v.p}>Some searches are clearly biased towards businesses that are close to the customer. Others are driven by industry knowledge, specialist expertise or the ability to solve a particular problem.</p>
            <p className={v.p}>Think of an accounting firm providing a range of different services.</p>
          </div>
        </div>
        <div>
          <div className={ns.tableWrap}>
            <table className={ns.table}>
              <thead>
                <tr><th scope="col">Search example</th><th scope="col">Likely opportunity</th></tr>
              </thead>
              <tbody>
                {searchExamples.map((x) => (
                  <tr key={x.q}>
                    <td>{x.q}</td>
                    <td><span className={`${ns.pill} ${ns[x.c]}`}>{x.o}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={ns.after}>
            <p className={v.p}>Understanding the differences enables us to work out which pages we should be developing, where we should be spending our budget and which of the competitors we should be looking at.</p>
            <p className={v.p}>For a lot of businesses the best strategy is to have an established local presence alongside the ability to reach out to customers nationally.</p>
            <Btn href="/industries/accounting-firms" tone="navy">Explore Our Work With Accounting Firms</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

const capabilities = [
  { title: "National Keyword & Competitor Research", body: "We investigate how potential customers search for your services across Canada, which businesses appear in those results and where your website has opportunities to compete." },
  { title: "Website Structure & Service Pages", body: "We develop dedicated pages around your services, industries and areas of expertise. Each page is planned around a distinct customer need and supported by relevant internal links." },
  { title: "Technical SEO", body: "We address crawling, indexing, website performance, structured data and technical issues that could limit the visibility of important pages." },
  { title: "Content Strategy & Development", body: "We develop industry resources, service content, case studies and educational articles that draw on your business\u2019s experience and answer questions prospective customers ask." },
  { title: "Digital PR & Authority Building", body: "We identify opportunities for your business to earn relevant industry mentions, editorial coverage and links from publications connected to your market." },
  {
    title: "AI Search Optimization",
    body: <>We incorporate <Link href="/services/geo">AI search optimization</Link> into your wider strategy, improving the information available about your business, services and expertise across AI-powered search experiences.</>,
  },
  { title: "Performance Monitoring & Reporting", body: "We monitor search visibility, organic traffic and enquiries, paying particular attention to the services and geographic markets you\u2019re looking to grow." },
];

const cases = [
  {
    name: "Jensen CPA",
    body: [
      "Scale SEO worked with Jensen CPA, a Calgary accounting firm, to improve service-page targeting, website structure, and content around corporate tax and other business accounting services.",
      "Comparing the first and latest 30-day periods (June\u2013November 2026), Google Search impressions increased by 395% and organic clicks increased by 205%.",
    ],
    stats: [
      { from: 0, to: 395, prefix: "+", suffix: "%", label: "Increase in Google Search impressions" },
      { from: 0, to: 205, prefix: "+", suffix: "%", label: "Increase in organic clicks" },
    ],
    href: "/results/jensen-cpa",
    cta: "View Jensen CPA Case Study",
    img: "/images/jensen-cpa-cover.webp",
  },
  {
    name: "Empire Accountants",
    body: [
      "Ongoing SEO for a Brisbane accounting and advisory firm, including service-page improvements, technical optimization, structured data, and educational content.",
      "The project demonstrates Scale SEO’s experience supporting specialized professional service businesses in different markets.",
    ],
    stats: [
      { from: 5, to: 1, prefix: "Page ", suffix: "", label: "Target keyword rankings, up from page 5" },
      { from: 0, to: 100, prefix: "+", suffix: "%+", label: "Organic search visibility" },
    ],
    href: "/results/empire-accountants",
    cta: "View Empire Accountants Case Study",
    img: "/images/empire-accountants-cover.webp",
  },
];

const steps = [
  { title: "Website & Market Review", body: "Assess your current website, search visibility, target services, and national competitors." },
  { title: "Strategy & Priorities", body: "Develop a plan based on relevant search opportunities, technical requirements, and business objectives." },
  { title: "Implementation", body: "Improve existing pages, resolve technical issues, develop content, and strengthen your website’s structure." },
  { title: "Ongoing Optimization", body: "Monitor performance, review results, and adjust the strategy as new opportunities and challenges emerge." },
];

const reasons = [
  { title: "Direct Access to Your SEO Specialist", body: "Every campaign is managed by Corbin Jensen. You work directly with the person responsible for your strategy and website improvements." },
  { title: "Experience With Specialized Businesses", body: "Scale SEO has particular experience with accounting firms, advisory businesses, and other professional service providers where expertise and trust play an important role in attracting customers." },
  { title: "SEO & Website Development Together", body: "Technical recommendations, content improvements, and website changes can be managed together, helping turn strategy into practical improvements." },
  { title: "Flexible Monthly Engagements", body: "Ongoing SEO services are provided month-to-month, without long-term lock-in contracts." },
];

const faqs: FaqItem[] = [
  {
    q: "How much do national SEO services cost in Canada?",
    a: [
      "Our ongoing SEO services are $3k CAD/month plus applicable taxes.",
      "National campaigns are individually scoped based on your website, the services you\u2019re targeting, your competition and the amount of work involved in getting into new markets.",
      "[View Our SEO Pricing](/pricing)",
    ],
  },
  {
    q: "How long does national SEO take?",
    a: [
      "Competing for the established national searches can take many months or indeed longer.",
      "Your website as it currently stands, your industry standing, your competition and the quality of your existing content all have a bearing on how quickly you can make progress.",
      "[Read Our Guide to SEO Timelines](/blog/how-long-does-seo-take)",
    ],
  },
  {
    q: "Do we need an office in every province to be able to rank nationally?",
    a: [
      "No. A business can appear in organic search results across Canada from a single office.",
      "Google Maps and local business listings work in a different way. You can\u2019t just get a business listed on Google Maps because you\u2019re near it. There are rules about eligibility based on proximity and location.",
    ],
  },
  {
    q: "Do I need separate website pages for every Canadian city?",
    a: [
      "Usually, no.",
      "Location pages can be useful when your offering (your services, your local experience, your customer requirements) is different in different markets.",
      "When the same service is delivered remotely across Canada, a comprehensive national service page may be the better starting point.",
    ],
  },
  {
    q: "Can I continue targeting local customers while expanding nationally?",
    a: [
      "Yes. We can maintain and develop your existing local search presence while targeting broader opportunities for selected services.",
      "For instance a consultancy may be attracting local clients in Calgary all the time, while at the same time promoting its specialist advisory services across Canada.",
    ],
  },
  {
    q: "Can a smaller business compete against national companies?",
    a: [
      "Yes, smaller businesses can quite often spot opportunities via specialist services, specialist knowledge of the industry and an intimate knowledge of customer needs that the larger players will be covering in a more general way.",
      "We look at the competition first before we recommend which searches are worth doing.",
    ],
  },
  {
    q: "Do you provide national SEO outside Canada?",
    a: [
      "Yes. Scale SEO are based in Calgary, Alberta and work with businesses across Canada and internationally (including in Australia).",
      "Campaigns are built around the search behaviour, the competition and the customer requirements of each market.",
    ],
  },
];


/* === Schema — WebPage + Service (areaServed Canada) + BreadcrumbList.
   FAQPage comes from <ServicesFaq>. === */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/services/national-seo#webpage",
      "url": "https://scaleseo.co/services/national-seo",
      "name": "National SEO Services Canada | Scale SEO",
      "description": "National SEO services for Canadian businesses. Improve search visibility across Canada with founder-led SEO, technical improvements and content strategy.",
      "isPartOf": {
        "@id": "https://scaleseo.co/#website"
      },
      "about": {
        "@id": "https://scaleseo.co/services/national-seo#service"
      },
      "mainEntity": {
        "@id": "https://scaleseo.co/services/national-seo#service"
      },
      "publisher": {
        "@id": "https://scaleseo.co/#organization"
      },
      "breadcrumb": {
        "@id": "https://scaleseo.co/services/national-seo#breadcrumb"
      },
      "inLanguage": "en-CA"
    },
    {
      "@type": "Service",
      "@id": "https://scaleseo.co/services/national-seo#service",
      "name": "National SEO Services",
      "serviceType": "National Search Engine Optimization",
      "description": "Founder-led national SEO services helping Canadian businesses improve organic search visibility across the country through technical SEO, keyword research, service page optimization, content strategy, and ongoing search optimization.",
      "url": "https://scaleseo.co/services/national-seo",
      "provider": {
        "@id": "https://scaleseo.co/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Canada"
      },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Accounting firms, professional service businesses, consulting firms, and B2B companies"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "National SEO Services",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "National Keyword and Competitor Research"
          },
          {
            "@type": "OfferCatalog",
            "name": "Technical SEO"
          },
          {
            "@type": "OfferCatalog",
            "name": "Service Page Optimization"
          },
          {
            "@type": "OfferCatalog",
            "name": "SEO Content Strategy"
          },
          {
            "@type": "OfferCatalog",
            "name": "Website Structure and Internal Linking"
          },
          {
            "@type": "OfferCatalog",
            "name": "SEO Performance Monitoring"
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/services/national-seo#breadcrumb",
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
          "name": "National SEO Services",
          "item": "https://scaleseo.co/services/national-seo"
        }
      ]
    }
  ]
};

const CTA_LEAD = "Whether you\u2019re an accounting firm serving clients across Canada, a B2B company reaching customers nationwide, or a professional service business expanding beyond its local market, Scale SEO can help develop a search strategy around your goals.";

const Icon = ({ d }: { d: string }) => (
  <span className={v.icon} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  </span>
);

/* === Page — shared service template ==================================== */
export default function NationalSeoPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceTemplate
        crumb="National SEO Services"
        title="National SEO Services in Canada"
        heroLead="Reach customers beyond your local market."
        heroBody="At Scale SEO, we help professional service firms, B2B companies, and established businesses find and win customers across Canada with national search engine optimization."
        heroImage={{ src: "/images/gsc-performance-mockup-3d.webp", alt: "Google Search Console performance data showing clicks and impressions growth" }}
        heroSecondary={{ href: "/contact", label: "Discuss Your SEO Project" }}
        statementLabel="National SEO"
        statementHeading
        statement={"Your Customers Don\u2019t Always Need to Be Local."}
        statementBody={[
          "An accounting firm in Calgary can offer fractional CFO services to a business in Toronto. A consultancy in Vancouver can provide advice to clients across Canada.",
          "Yet a lot of businesses have websites which are purely local in nature and only attract customers from the city in which they\u2019re based.",
          "National SEO will help you get more visibility for searches relating to your services, your expertise and your industry across a broader geographical market.",
          "We identify where that opportunity lies and then build your site around the customers you want to reach.",
          "[Learn How Businesses Rank Across Canada](/blog/how-accounting-firms-rank-on-google-in-canada)",
        ]}
        statementTags={[]}
        top={<CompeteNationally />}
        includedSlot={
          <CapsSection
            id="caps-h"
            eyebrow="Our Capabilities"
            title={"What\u2019s Included in Our National SEO Services?"}
            lead={["We manage the research, implementation and ongoing development of your national SEO campaign."]}
            items={capabilities}
          />
        }
        markets={{
          title: "Who Benefits From National SEO?",
          outro: "National SEO is particularly relevant for businesses that aren\u2019t limited by their physical location.",
          items: audiences.map((a) => ({ title: a.title, icon: a.icon, body: a.body.join(" ") })),
        }}
        cases={{
          title: "Experience With Professional Service SEO",
          lead: "Scale SEO has worked with professional service and B2B businesses in Canada and Australia, providing technical SEO, website development, content strategy, and ongoing search optimization.",
          items: cases.map((c) => ({ name: c.name, body: c.body.join(" "), stats: c.stats, href: c.href, cta: c.cta, img: c.img })),
          note: "These projects demonstrate relevant SEO experience, although their results should not be interpreted as evidence of nationwide rankings.",
        }}
        process={{
          title: "How National SEO Engagements Work",
          lead: "Scale SEO takes a hands-on approach, with each engagement managed directly by founder Corbin Jensen.",
          items: steps,
          note: "The focus is on practical implementation, clear communication, and steady improvements rather than unnecessary deliverables.",
        }}
        feature2={
          <section className={`${v.grey} ${v.sec}`}>
            <div className={v.wrap}>
              <div className={v.head}><div><h2 className={v.h2}>Why Work With Scale SEO?</h2></div></div>
              <div className={`${v.points} ${v.cols4}`}>
                {reasons.map((r, i) => (
                  <div key={r.title} className={v.point}>
                    <Icon d={[ICONS.briefcase, ICONS.building, ICONS.gear, ICONS.chart][i]} />
                    <h3 className={v.h3}>{r.title}</h3>
                    <p className={v.p}>{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        }
        faqs={faqs}
        cta={{ title: "National SEO Built Around Your Business", lead: CTA_LEAD }}
      />
    </main>
  );
}
