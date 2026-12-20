import type { Metadata } from "next";
import { withShare } from "../../../lib/share";
import Link from "next/link";
import { type FaqItem } from "../ServicesFaq";
import Image from "next/image";
import ServiceTemplate from "../ServiceTemplate";
import tpl from "../template.module.css";
import { Btn } from "../../sections/v3/ui";
import v from "../../sections/v3/v3.module.css";

export const metadata: Metadata = withShare({
  title: { absolute: "SEO Services & Monthly SEO Management | Scale SEO" },
  description:
    "Founder-led SEO services from Calgary, Canada. Technical SEO, content, local SEO and ongoing website improvements for established businesses and professional firms.",
  alternates: { canonical: "/services/seo" },
});


/* === Content ============================================================ */

const included = [
  { title: "SEO Strategy & Research", icon: "search", body: "We analyze how prospective clients search for your services, evaluate competitors, and prioritize opportunities based on search intent, commercial value, and current visibility." },
  { title: "Technical SEO", icon: "gear", body: "We identify and resolve issues with crawling, indexing, site architecture, page performance, and structured data. Where possible, we implement technical improvements directly." },
  { title: "On-Page SEO & Content Development", icon: "page", body: "We create and enhance service pages, industry resources, case studies, and educational articles to showcase your expertise and support informed client decisions." },
  { title: "Local & National SEO", icon: "pin", body: "We increase your visibility in target markets through Google Business Profile optimization, local search analysis, geographic content, and [national SEO strategies](/services/national-seo)." },
  { title: "Digital PR & Authority Building", icon: "megaphone", body: "We secure opportunities for editorial coverage, industry mentions, directory listings, and backlinks to strengthen your online reputation." },
  { title: "AI Search Optimization", icon: "spark", body: "We integrate [AI search optimization](/services/geo) into your campaign using original content, accurate business information, structured data, and enhanced website accessibility." },
  { title: "Website Improvements & Reporting", icon: "chart", body: "We continuously improve your website and monitor search visibility, organic traffic, rankings, and inquiries. Performance data guides our next steps." },
];

const cases = [
  {
    name: "Jensen CPA — Calgary, Canada",
    body: ["We redeveloped Jensen CPA's website and built a search strategy around corporate tax, bookkeeping, and fractional CFO services. Organic clicks increased from 77 to 235 across the two 30-day reporting periods."],
    note: "Source: Google Search Console, June 23–July 22 compared with October 19–November 17, 2026.",
    stats: [
      { from: 0, to: 395, value: "+395%", label: "Google Search impressions" },
      { from: 0, to: 205, value: "+205%", label: "organic search clicks" },
    ],
    href: "/results/jensen-cpa",
    cta: "View Case Study",
    img: "/images/jensen-cpa-cover.webp",
  },
  {
    name: "Kinsmen Consulting — Calgary, Canada",
    body: ["We expanded the company's website around higher-value concrete services, including sport courts and commercial construction. Kinsmen secured approximately $500,000 in new projects during the campaign period."],
    stats: [{ from: 0, to: 500000, value: "$500,000", label: "in new project revenue" }],
    href: "/results/kinsmen-consulting",
    cta: "View Case Study",
    img: "/images/kinsmen-hero.webp",
  },
  {
    name: "Empire Accountants — Brisbane, Australia",
    body: ["Technical improvements, dedicated service pages, and accounting-focused content helped improve the firm's visibility for priority business accounting and advisory searches."],
    stats: [{ from: 5, to: 1, value: "Page 5 to Page 1", label: "on Google" }],
    href: "/results/empire-accountants",
    cta: "View Case Study",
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
  { q: "How long does SEO take to work?", a: ["SEO results build over time. Technical updates may yield early improvements, but achieving results for competitive commercial searches often takes several months of consistent effort.", "Timelines vary based on your website’s current state, competition, and target market.", "[Read our guide to SEO timelines](/blog/how-long-does-seo-take)"] },
  { q: "Do I need a new website to start SEO?", a: ["We often improve existing websites. We assess technical condition, structure, and capabilities before recommending major development.", "Where a rebuild makes commercial sense, we also provide [website design and development](/services/web-development)."] },
  { q: "What makes your SEO services different?", a: ["Our founder oversees both strategy and implementation, enabling integrated technical, editorial, and development decisions that adapt as your campaign evolves.", "Clients work directly with the person responsible for their search performance."] },
  { q: "Which industries do you specialize in?", a: ["We primarily specialize in [SEO for accounting firms](/industries/accounting-firms) and professional service businesses.", "We also serve selected B2B companies, consultancies, specialist contractors, and established businesses in Canada and internationally."] },
  { q: "How do you measure SEO success?", a: ["We track organic search visibility, rankings, clicks, and conversions where possible.", "We also review the quality of your enquiries to ensure our work helps you attract your desired clients and projects."] },
  { q: "Can I start with an SEO audit?", a: ["Yes. Our [standalone SEO audits](/services/seo-audits) provide an independent assessment of your website, competitive position, and search opportunities without requiring an ongoing agreement."] },
  { q: "Do you guarantee first-page rankings?", a: ["No. Search rankings depend on factors beyond any SEO provider’s control.", "We commit to direct implementation, transparent reporting, and an ongoing strategy informed by your website's performance."] },
];

/* === Schema — WebPage + Service + BreadcrumbList graph, linked to the
   global #website and #organization nodes in layout.tsx. Includes this
   page's BreadcrumbList, so <Breadcrumbs> is rendered with schema={false}.
   The FAQPage schema comes from <ServicesFaq>. === */
// Supplied schema. The FAQPage node is built from the `faqs` array above so
// it always matches the visible FAQ (the FAQ section's own schema is off).
const seoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/services/seo#webpage",
      url: "https://scaleseo.co/services/seo",
      name: "SEO Services & Monthly SEO Management | Scale SEO",
      description: "Founder-led SEO services from Calgary, Canada. Technical SEO, content, local SEO and ongoing website improvements for established businesses and professional firms.",
      isPartOf: { "@id": "https://scaleseo.co/#website" },
      about: { "@id": "https://scaleseo.co/services/seo#service" },
      mainEntity: { "@id": "https://scaleseo.co/services/seo#service" },
      breadcrumb: { "@id": "https://scaleseo.co/services/seo#breadcrumb" },
      publisher: { "@id": "https://scaleseo.co/#organization" },
      inLanguage: "en-CA",
    },
    {
      "@type": "Service",
      "@id": "https://scaleseo.co/services/seo#service",
      name: "SEO Services for Accounting Firms",
      alternateName: "Accounting Firm SEO Management",
      serviceType: "Search Engine Optimization",
      url: "https://scaleseo.co/services/seo",
      description: "Comprehensive monthly SEO management for Canadian accounting firms combining SEO strategy and research, technical SEO, on-page SEO, accounting-accurate content strategy, local and national SEO, digital PR, AI search optimization, and conversion reporting.",
      offers: {
        "@type": "Offer",
        url: "https://scaleseo.co/pricing",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: 3000,
          priceCurrency: "CAD",
          unitText: "MONTH",
          description: "Starting monthly fee, excluding applicable taxes.",
        },
        seller: { "@id": "https://scaleseo.co/#organization" },
      },
      provider: { "@id": "https://scaleseo.co/#organization" },
      areaServed: [
        { "@type": "City", name: "Calgary" },
        { "@type": "AdministrativeArea", name: "Alberta" },
        { "@type": "Country", name: "Canada" },
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Canadian accounting firms, CPA practices, tax specialists, and bookkeepers" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Accounting SEO Campaign Services",
        itemListElement: included.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title } })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/services/seo#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://scaleseo.co/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://scaleseo.co/services" },
        { "@type": "ListItem", position: 3, name: "SEO Services", item: "https://scaleseo.co/services/seo" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://scaleseo.co/services/seo#faq",
      isPartOf: { "@id": "https://scaleseo.co/services/seo#webpage" },
      inLanguage: "en-CA",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.map((x) => x.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")).join(" ") },
      })),
    },
  ],
};


/* === Page — shared service template ==================================== */
export default function SeoServicePage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(seoJsonLd) }} />
      <ServiceTemplate
        crumb="SEO"
        title="SEO Services for Established Businesses"
        heroLead="Increase your visibility on Google and attract your ideal clients."
        heroBody="Scale SEO provides ongoing search engine optimization for accounting firms, professional service providers, and established businesses across Canada and internationally."
        heroImage={{ src: "/images/gsc-performance-mockup-3d.webp", alt: "Google Search Console performance data showing clicks and impressions growth" }}
        statementLabel="Our Approach"
        statementHeading
        statement="Good SEO Starts With Understanding Your Business."
        statementBody={[
          "Before researching keywords, we want to understand which parts of your business you want to grow.",
          "For an accounting firm, that might mean attracting more incorporated businesses. For a contractor, it could mean securing larger commercial projects.",
          "These decisions influence which searches we target, which pages we develop, and where we invest your SEO budget.",
          "We then examine how people search for those services, what competing businesses are doing well, and where your website has room to improve.",
          "The result is an SEO strategy built around the commercial opportunities most relevant to your business.",
          "[Learn how we approach SEO for professional services](/blog/seo-for-professional-services)",
        ]}
        statementTags={[]}
        included={{
          label: "Our Capabilities",
          title: "What's Included in Our SEO Services?",
          lead: "We manage your SEO from the research and strategy stage through to implementation, measurement and ongoing development.",
          items: included,
          note: "Every service is included. The amount of work in each area is determined by what your business needs.",
          image: { src: "/images/vancouver-aerial-bw.webp", alt: "Black and white aerial view of a downtown skyline" },
        }}
        casesFirst
        cases={{
          variant: "cards",
          label: "Selected Client Results",
          title: "SEO Results From Real Businesses",
          lead: "From accounting firms to commercial contractors, our work is measured against the opportunities we help businesses create through search.",
          allLabel: "Explore All Client Results",
          items: cases,
          note: "Individual results vary according to competition, market conditions, and the scope of each engagement.",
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
          price: "$3,000 CAD",
          unit: "per month",
          body: ["One comprehensive SEO engagement, individually scoped around your website, market, and business priorities.", "Every client receives our full SEO service, with the level of work in each area determined by the agreed scope."],
          points: pricingPoints,
          note: "Plus applicable taxes. Major website rebuilds and separately approved third-party expenses are quoted independently.",
          cta: "View Our Pricing",
        }}
        faqs={faqs}
        faqSchema={false}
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
