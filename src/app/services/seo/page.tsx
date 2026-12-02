import type { Metadata } from "next";
import Link from "next/link";
import { type FaqItem } from "../ServicesFaq";
import Image from "next/image";
import ServiceTemplate from "../ServiceTemplate";
import tpl from "../template.module.css";
import { Btn } from "../../sections/v3/ui";
import v from "../../sections/v3/v3.module.css";

export const metadata: Metadata = {
  title: { absolute: "SEO Services Calgary | Accounting & Business SEO | Scale SEO" },
  description:
    "Calgary SEO services for accounting firms and established businesses. Technical SEO, content strategy, local SEO and ongoing optimization from Scale SEO.",
  alternates: { canonical: "/services/seo" },
};


/* === Content ============================================================ */

const included = [
  { title: "SEO Strategy & Research", icon: "search", body: "We map out the exact high-intent terms business owners use when switching accountants, structuring a corporate sale, or hiring a fractional CFO—prioritizing the services with your highest lifetime retainer value." },
  { title: "Technical SEO", icon: "gear", body: "Accounting firm websites often suffer from bloated templates, slow load speeds, and buried service pages. We clean up your site architecture, fix crawl errors, and structure your code so Google indexes your core practice areas fast." },
  { title: "On-Page SEO & Content Strategy", icon: "page", body: "We build dedicated, conversion-focused pages for corporate tax, assurance, bookkeeping, and advisory services. Every page is written with accurate Canadian accounting terminology—never generic AI filler that puts your firm’s reputation at risk." },
  { title: "Local & National SEO", icon: "pin", body: "Whether you want to dominate local search in Calgary, Toronto, or Vancouver, or attract cross-border and national corporate clients, we align your Google Business Profile and location pages with where your best clients operate." },
  { title: "Digital PR & Authority Development", icon: "megaphone", body: "Trust signals drive rankings in financial niches. We earn credible mentions and authoritative backlinks from Canadian business publications, financial directories, and industry resources—never spammy link farms." },
  { title: "AI Search Optimization", icon: "spark", body: "Business owners increasingly ask ChatGPT, Perplexity, and Google AI Overviews for accountant recommendations. We structure your entity data and authority signals so AI platforms cite your firm as a trusted choice." },
  { title: "Website Improvements & Reporting", icon: "chart", body: ["SEO often requires changes to the website itself.", "We handle ongoing page development, technical improvements, and content updates as part of your campaign.", "We also monitor rankings, search visibility, organic traffic, and enquiries where tracking is available, using that information to guide the next priorities."] },
];

const cases = [
  {
    name: "Jensen CPA — Calgary, Canada",
    body: [
      "We redeveloped Jensen CPA’s website and expanded its search presence across corporate tax, bookkeeping, and fractional CFO services.",
      "Through technical improvements, dedicated service pages, and ongoing accounting content, the firm recorded substantial growth in organic search visibility.",
    ],
    note: "Results compare the first and latest 30-day reporting periods, June–November 2026.",
    stats: [
      { from: 0, to: 395, prefix: "+", suffix: "%", label: "Google Search Impressions" },
      { from: 0, to: 205, prefix: "+", suffix: "%", label: "Organic Search Clicks" },
    ],
    href: "/results/jensen-cpa",
    cta: "View the Jensen CPA Case Study",
    img: "/images/jensen-cpa-cover.webp",
  },
  {
    name: "Empire Accountants — Brisbane, Australia",
    body: ["Technical SEO, service-page improvements, and accounting-focused content helped Empire Accountants improve its visibility for important business accounting and advisory searches."],
    stats: [{ from: 5, to: 1, prefix: "Page ", suffix: "", label: "Page-One Visibility for Priority Searches" }],
    href: "/results/empire-accountants",
    cta: "View the Empire Accountants Case Study",
    img: "/images/empire-accountants-cover.webp",
  },
];

const COMPARE: [string, string, string][] = [
  ["Client Roster", "Focused on Canadian accounting & advisory firms", "Mixed local shops, e-commerce & plumbers"],
  ["Content Standards", "Accurate CRA, tax & assurance terminology", "Generic copywriters who don’t know accounting"],
  ["Account Management", "Direct execution by founder Corbin Jensen", "Handed off to junior account managers"],
  ["Search Coverage", "Google Organic + AI Search (ChatGPT / Perplexity)", "Traditional keyword stuffing only"],
  ["Contract Terms", "Month-to-month, 100% client ownership", "6-to-12-month lock-in contracts"],
  ["Success Metric", "Qualified business consultations & signed retainers", "Vanity traffic & empty blog impressions"],
];

const process = [
  { title: "Audit & Commercial Roadmap", body: "We audit your website, technical health, local competitors, and current search footprint. From there, we prioritize the highest-margin practice areas you want to grow—whether that is corporate tax, assurance, bookkeeping, or fractional CFO work." },
  { title: "Direct Execution", body: "We rebuild service pages, write accounting-accurate content, fix technical bottlenecks, and build authoritative references. We handle the implementation directly so your partners and staff never get stuck with a homework list." },
  { title: "Biweekly Strategy & Refinement", body: "We track qualified enquiries, keyword movement, and AI search citations, reviewing progress on biweekly strategy calls. As your firm’s capacity and seasonal tax priorities shift, we adjust the campaign to match." },
];

const pricingPoints = [
  "Month-to-month agreements without long-term lock-ins",
  "Direct communication and biweekly strategy calls",
  "Strategy, implementation, and ongoing performance reporting",
  "Full ownership of your website, content, and accounts",
];

const faqs: FaqItem[] = [
  { q: "What’s included in monthly SEO management for accounting firms?", a: ["Every ongoing engagement includes SEO strategy, technical fixes, on-page optimization, accounting-accurate content development, local and national SEO, digital PR and authority building, AI search optimization, website updates, and conversion reporting.", "Instead of locking you into arbitrary deliverable quotas, we allocate hours each month to the exact work that will move your firm’s highest-margin services up the rankings."] },
  { q: "How long does SEO take to produce results for an accounting practice?", a: ["Most firms begin seeing early movement in search impressions and local rankings within 3 to 4 months, with consistent inbound business enquiries typically building between months 6 and 12.", "Exact timelines depend on your domain’s starting authority, local market competition (such as Toronto or Vancouver versus smaller cities), and the scope of technical rebuilds required."] },
  { q: "How much do your SEO services cost?", a: ["Our comprehensive monthly SEO engagements start at $4,500 CAD per month, plus applicable taxes, on a flexible month-to-month basis.", "Final scope depends on your firm’s size, target cities, and service lines. If you only need a one-time technical assessment before committing to ongoing work, we also offer standalone [SEO Audits](/services/seo-audits)."] },
  { q: "Do you implement the technical and content changes directly?", a: ["Yes. We handle technical fixes, service page builds, on-page SEO, and ongoing content updates directly on your website so your partners and administrative staff never get handed a to-do list.", "Full-scale website redesigns or custom platform migrations are scoped and quoted separately upfront."] },
  { q: "Do you work with accounting firms outside Calgary?", a: ["Yes. While Scale SEO is headquartered in Calgary, Alberta, we work remotely with CPA practices, tax firms, and bookkeepers across Canada—including Toronto, Vancouver, Edmonton, Ottawa, and Montreal—as well as select international partners."] },
  { q: "Do you guarantee specific Google rankings or backlink counts?", a: ["No—and accounting partners should be cautious of any agency that does. No agency controls Google’s algorithm or third-party editorial approvals.", "Instead, we guarantee senior-level execution, transparent biweekly reporting, and ethical authority building focused on qualified client enquiries rather than vanity metrics."] },
];

/* === Schema — WebPage + Service + BreadcrumbList graph, linked to the
   global #website and #organization nodes in layout.tsx. Includes this
   page's BreadcrumbList, so <Breadcrumbs> is rendered with schema={false}.
   The FAQPage schema comes from <ServicesFaq>. === */
const seoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/services/seo#webpage",
      "url": "https://scaleseo.co/services/seo",
      "name": "SEO Services Calgary | Accounting & Business SEO | Scale SEO",
      "description": "Calgary SEO services for accounting firms and established businesses. Technical SEO, content strategy, local SEO and ongoing optimization from Scale SEO.",
      "isPartOf": {
        "@id": "https://scaleseo.co/#website"
      },
      "about": {
        "@id": "https://scaleseo.co/services/seo#service"
      },
      "mainEntity": {
        "@id": "https://scaleseo.co/services/seo#service"
      },
      "breadcrumb": {
        "@id": "https://scaleseo.co/services/seo#breadcrumb"
      },
      "publisher": {
        "@id": "https://scaleseo.co/#organization"
      },
      "inLanguage": "en-CA"
    },
    {
      "@type": "Service",
      "@id": "https://scaleseo.co/services/seo#service",
      "name": "Search Engine Optimization Services",
      "alternateName": "SEO Services",
      "serviceType": "Search Engine Optimization",
      "url": "https://scaleseo.co/services/seo",
      "description": "Comprehensive monthly SEO management combining SEO strategy and research, technical SEO, on-page SEO, content strategy and development, local and national SEO, digital PR and authority development, AI search optimization, website improvements and reporting.",
      "offers": {
        "@type": "Offer",
        "url": "https://scaleseo.co/pricing",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "minPrice": 4500,
          "priceCurrency": "CAD",
          "unitText": "MONTH",
          "description": "Starting monthly fee, excluding applicable taxes."
        },
        "seller": { "@id": "https://scaleseo.co/#organization" }
      },
      "provider": {
        "@id": "https://scaleseo.co/#organization"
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
        }
      ],
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Professional service and B2B businesses"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "SEO Campaign Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO Strategy & Research" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Technical SEO" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "On-Page SEO & Content Strategy" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Local & National SEO" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Digital PR & Authority Development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Search Optimization" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Website Improvements & Reporting" } }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/services/seo#breadcrumb",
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
          "name": "SEO Services",
          "item": "https://scaleseo.co/services/seo"
        }
      ]
    }
  ]
};

/* === Page — shared service template ==================================== */
export default function SeoServicePage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoJsonLd) }} />
      <ServiceTemplate
        crumb="SEO"
        title="SEO Services for Accounting Firms in Canada"
        heroLead="Turn high-intent search demand into corporate tax, bookkeeping, and fractional CFO retainers—without bloated agency packages or long-term contracts."
        heroImage={{ src: "/images/gsc-performance-mockup-3d.webp", alt: "Google Search Console performance data showing clicks and impressions growth" }}
        statementLabel="Monthly SEO"
        statementHeading
        statement="Comprehensive SEO. Built Around Your Business."
        statementBody={[
          "Good SEO takes more than a strategy document. We bring together technical SEO, content, website development, and authority building to improve how your business is found online.",
          "Every engagement includes our complete SEO service, with the priorities and level of work tailored to your website, competitive market, and business goals.",
        ]}
        statementNote="One dedicated partner. No preset packages or arbitrary deliverable limits."
        statementNoteAfter
        included={{
          title: "What’s Included in Our SEO Campaigns?",
          lead: "We manage the work behind your search performance, from the initial research through to implementation and ongoing improvements.",
          items: included,
          note: "Every service is included. The amount of work in each area is determined by what your business needs.",
          image: { src: "/images/vancouver-aerial-bw.webp", alt: "Black and white aerial view of a downtown skyline" },
        }}
        cases={{
          title: "Selected Client Results",
          lead: "Our work is supported by real client campaigns, with measurable improvements across different industries and markets.",
          allLabel: "View All Client Results",
          items: cases,
          note: "Results vary depending on the client, competition, and campaign requirements.",
        }}
        afterCases={
          <section className={`${v.navy} ${v.sec}`} data-nav="dark" aria-labelledby="compare-h">
            <div className={v.wrap}>
              <h2 id="compare-h" className={`${v.h2} ${tpl.cmpTitle}`}>Scale SEO vs. a Generalist SEO Agency</h2>
              <div className={tpl.cmp} role="table" aria-label="Scale SEO compared with a generalist SEO agency">
                <div className={`${tpl.cmpRow} ${tpl.cmpHead}`} role="row">
                  <span role="columnheader">Capability</span>
                  <span role="columnheader" className={tpl.cmpUs}>Scale SEO</span>
                  <span role="columnheader">Generalist SEO Agency</span>
                </div>
                {COMPARE.map(([cap, us, them]) => (
                  <div key={cap} className={tpl.cmpRow} role="row">
                    <span role="rowheader" className={tpl.cmpCap}>{cap}</span>
                    <span role="cell" className={tpl.cmpUs}><i className={tpl.yes} aria-hidden="true" />{us}</span>
                    <span role="cell" className={tpl.cmpThem}><i className={tpl.no} aria-hidden="true" />{them}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        }
        process={{ title: "How We Work", lead: "Every campaign starts with a clear commercial roadmap. From there, we execute the technical, content, and authority work needed to bring in higher-value retainers.", items: process }}
        feature2={
          <section className={`${v.grey} ${v.sec}`}>
            <div className={`${v.wrap} ${tpl.perGrid}`}>
              <div className={tpl.perImg}>
                <Image src="/images/corbin-portrait.webp" alt="Corbin Jensen, founder of Scale SEO" width={985} height={900} sizes="(max-width: 900px) 100vw, 480px" />
              </div>
              <div>
                <h2 className={tpl.perH2}>Founder-Led Execution. Zero Agency Runaround.</h2>
                <div className={tpl.perCols}>
                  <div>
                    <p className={tpl.perLead}>When you partner with Scale SEO, you never get passed off to a junior account manager or a rotating support desk.</p>
                  </div>
                  <div>
                    <p className={v.p}>Founder <Link href="/corbin-jensen" className={v.inlineLink}>Corbin Jensen</Link> personally leads your strategy, technical fixes, content architecture, and biweekly performance reviews. We intentionally cap our active client roster so every Canadian accounting practice receives senior-level attention.</p>
                  </div>
                </div>
                <p className={tpl.perEnd}>One dedicated strategist. Clear priorities. Work that actually gets done.</p>
              </div>
            </div>
          </section>
        }
        fit={{
          title: "Is Monthly SEO Right for Your Firm?",
          label: "Our ongoing engagements are built for established Canadian accounting firms, CPA practices, and tax specialists ready to build a predictable inbound pipeline.",
          body: (
            <>
              <p>We work best with practices that:</p>
              <ul className={tpl.fitList}>
                <li>Offer high-value recurring services (such as corporate tax, bookkeeping, or advisory)</li>
                <li>Have the partner capacity to take on new commercial retainers</li>
                <li>View their website as a long-term client acquisition asset rather than an online brochure</li>
              </ul>
              <p>If you only need a one-time technical assessment before committing to a monthly retainer, we also offer standalone <Link href="/services/seo-audits">SEO Audits</Link>.</p>
            </>
          ),
        }}
        pricing={{
          title: "Monthly SEO Pricing",
          price: "$4,500 CAD",
          unit: "per month",
          body: ["One comprehensive SEO engagement, individually scoped around your website, market, and business priorities.", "Every client receives our full SEO service, with the level of work in each area determined by the agreed scope."],
          points: pricingPoints,
          note: "Plus applicable taxes. Major website rebuilds and separately approved third-party expenses are quoted independently.",
          cta: "View Our Pricing",
        }}
        faqs={faqs}
        ctaMark
        cta={{
          title: "Let’s Talk About Your Business.",
          lead: (
            <>
              <p>Tell us about your website, the services you&rsquo;re looking to grow, and where you want your business to go.</p>
              <p>We&rsquo;ll discuss your current search presence, the opportunities worth pursuing, and whether Scale SEO is the right fit.</p>
            </>
          ),
        }}
      />
    </main>
  );
}
