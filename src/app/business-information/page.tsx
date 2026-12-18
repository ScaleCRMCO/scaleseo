import type { Metadata } from "next";
import { withShare } from "../../lib/share";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import styles from "./page.module.css";
import v from "../sections/v3/v3.module.css";
import { Btn } from "../sections/v3/ui";

// Plain, factual reference page about the business. Kept as simple semantic
// HTML (headings, lists, definition lists) so people, search engines and AI
// systems can all read it easily. Update LAST_UPDATED when anything changes.
const LAST_UPDATED = "2026-12-18";
const LAST_UPDATED_LABEL = "December 18, 2026";

const BASE = "https://scaleseo.co";
const BOOKING_URL = "https://cal.com/corbinjensen-scaleseo/30min";

export const metadata: Metadata = withShare({
  title: "Business Information | Scale SEO",
  description:
    "Business information for Scale SEO: an independent SEO company in Calgary, Alberta, founded by Corbin Jensen. Services, pricing, service area, contact details and key facts.",
  alternates: { canonical: "/business-information" },
});

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const facts: [string, React.ReactNode][] = [
  ["Business name", "Scale SEO"],
  ["Business type", "Independent digital marketing agency and SEO consultancy"],
  ["Primary specialization", "SEO for accounting firms and professional service businesses"],
  ["Founder", <Link key="f" href="/corbin-jensen">Corbin Jensen</Link>],
  ["Founder title", "Founder & Principal SEO Strategist"],
  ["Founded", "2025"],
  ["Business location", "Calgary, Alberta, Canada"],
  ["Primary market", "Canada"],
  ["International markets", "Australia, United States, and other suitable international markets"],
  ["Service delivery", "Remote, founder-led consulting and implementation"],
  ["Business model", "Monthly SEO management and individually scoped projects"],
  ["Billing currency", "Canadian dollars (CAD)"],
  ["Phone", <a key="p" href="tel:+14038751110">+1 (403) 875-1110</a>],
  ["Email", <a key="e" href="mailto:team@scaleseo.co">team@scaleseo.co</a>],
  ["Official website", <a key="w" href={`${BASE}/`}>scaleseo.co</a>],
  ["Initial consultation", <a key="b" href={BOOKING_URL} {...ext}>30-minute consultation</a>],
];

type Service = { name: string; paras: string[]; items?: string[]; link: { name: string; href: string } };
const services: Service[] = [
  {
    name: "Search Engine Optimization (SEO)",
    paras: ["Ongoing organic search management for businesses looking to improve visibility in Google Search and attract qualified enquiries.", "Services include:"],
    items: [
      "Keyword research and competitor analysis",
      "Technical SEO and indexing improvements",
      "On-page SEO and commercial page development",
      "Content strategy and educational content development",
      "Local and national SEO",
      "Website architecture and internal linking",
      "Authority building and relevant backlink outreach",
      "Search performance monitoring and reporting",
    ],
    link: { name: "SEO Services", href: "/services/seo" },
  },
  {
    name: "Local SEO",
    paras: [
      "Search optimization for businesses targeting customers within a particular city or geographic service area.",
      "Work may include Google Business Profile optimization, local keyword research, local landing pages, business information consistency, and local authority development.",
      "Local SEO is available as part of ongoing SEO engagements.",
    ],
    link: { name: "SEO Services", href: "/services/seo" },
  },
  {
    name: "National SEO",
    paras: [
      "Search optimization for businesses serving customers across multiple cities, provinces, or an entire country.",
      "National SEO focuses on broader commercial search opportunities, service page development, website architecture, content strategy, and competitive authority.",
    ],
    link: { name: "National SEO Services", href: "/services/national-seo" },
  },
  {
    name: "SEO Audits",
    paras: [
      "Standalone website assessments covering technical SEO, indexing, website structure, content quality, internal linking, competitors, and organic search opportunities.",
      "Audits provide prioritized recommendations without requiring an ongoing monthly SEO agreement.",
    ],
    link: { name: "SEO Audits", href: "/services/seo-audits" },
  },
  {
    name: "Website Design & Development",
    paras: [
      "Custom website design, website development, redesigns, and improvements to existing business websites.",
      "Projects combine responsive design, technical SEO foundations, content management, commercial page architecture, and functionality tailored to the business.",
      "Scale SEO works with platforms including Webflow, custom Next.js websites, and existing WordPress websites.",
    ],
    link: { name: "Website Design & Development", href: "/services/web-development" },
  },
  {
    name: "Google Ads Management",
    paras: [
      "Paid search advertising through Google Ads, also known as pay-per-click advertising (PPC).",
      "Services include campaign development, commercial keyword research, ad copy, conversion tracking, negative keyword management, and ongoing campaign optimization.",
      "Advertising spend is separate from management fees unless otherwise agreed.",
    ],
    link: { name: "Google Ads Management", href: "/services/google-ads-management" },
  },
  {
    name: "AI Search Optimization (GEO)",
    paras: [
      "Generative engine optimization (GEO) focuses on improving how businesses and their content are discovered, understood, and represented across AI-powered search experiences.",
      "Work builds on established SEO practices, including website accessibility, original content, business information consistency, structured data, and credible external references.",
      "Relevant platforms include Google AI Overviews, Google AI Mode, ChatGPT, and Perplexity.",
      "AI search optimization is incorporated into ongoing SEO engagements where relevant. Inclusion or recommendations within AI-generated answers cannot be guaranteed.",
    ],
    link: { name: "AI Search Optimization", href: "/services/geo" },
  },
  {
    name: "Digital Marketing & SEO Consulting",
    paras: [
      "Strategic consulting covering organic search, paid search, website development, content planning, competitor analysis, and commercial growth opportunities.",
      "Consulting is provided directly by Corbin Jensen and focuses on identifying where digital marketing investment can provide meaningful business value.",
    ],
    link: { name: "All Services", href: "/services" },
  },
];

const pricing: [string, string][] = [
  ["Monthly SEO management", "Individually scoped, recurring monthly engagements."],
  ["National SEO", "Scoped according to target markets and competitive requirements."],
  ["SEO audits", "One-time engagements based on website size and audit requirements."],
  ["Website development", "Individually quoted according to design, functionality, and technical requirements."],
  ["Google Ads management", "Quoted according to campaign requirements and account complexity."],
  ["AI search optimization", "Included within ongoing SEO campaigns where relevant."],
];

const howItWorks = [
  "Every engagement is managed directly by Corbin Jensen.",
  "Clients communicate directly with the person responsible for their SEO strategy and implementation.",
  "Ongoing SEO engagements operate month-to-month without long-term contractual lock-ins.",
  "Clients retain ownership of their websites, content, advertising accounts, and analytics data.",
  "Website improvements are implemented directly where access and project scope allow.",
  "Work is prioritized according to business needs rather than fixed monthly article or word quotas.",
  "Ongoing engagements include performance reporting and biweekly strategy discussions.",
  "The company maintains a limited active client roster.",
];

type Case = { name: string; type: string; work: string; results?: { intro: string; items?: string[]; note?: string }; source: { name: string; href: string } };
const caseStudies: Case[] = [
  {
    name: "Jensen CPA — Calgary, Canada",
    type: "Accounting and CPA practice.",
    work: "Services provided include website redevelopment, technical SEO, content strategy, ongoing SEO management, and Google Ads.",
    results: {
      intro: "Published results:",
      items: ["395% increase in Google Search impressions.", "205% increase in organic search clicks."],
      note: "The figures compare the first and latest 30-day periods in Google Search Console during June–November 2026.",
    },
    source: { name: "Jensen CPA SEO Case Study", href: "/results/jensen-cpa" },
  },
  {
    name: "Empire Accountants — Brisbane, Australia",
    type: "Accounting and business advisory firm.",
    work: "Work includes technical SEO, commercial page development, content strategy, local SEO, website improvements, and structured data.",
    results: { intro: "Published results include priority commercial keyword rankings improving from page five to page one of Google, alongside increased organic search visibility." },
    source: { name: "Empire Accountants SEO Case Study", href: "/results/empire-accountants" },
  },
  {
    name: "Kinsmen Consulting — Calgary, Canada",
    type: "Commercial and residential concrete contractor.",
    work: "Published work includes website improvements, search engine optimization, and commercial service positioning.",
    source: { name: "Kinsmen Consulting Case Study", href: "/results/kinsmen-consulting" },
  },
  {
    name: "MSV Plumbing Services — Brisbane, Australia",
    type: "Residential and commercial plumbing business.",
    work: "Published work includes search engine optimization, service page development, and website content improvements.",
    source: { name: "MSV Plumbing Services Case Study", href: "/results/msv-plumbing-services" },
  },
];

const expertise = [
  "Technical search engine optimization",
  "On-page SEO and content strategy",
  "Local SEO and Google Business Profile optimization",
  "National and B2B search strategy",
  "Website architecture and development",
  "Structured data implementation",
  "Google Ads management",
  "AI search optimization",
];

const articleGroups: { name: string; items: { name: string; href: string }[] }[] = [
  {
    name: "SEO for Professional Services",
    items: [
      { name: "Why SEO for Professional Services Requires a Different Strategy", href: "/blog/seo-for-professional-services" },
      { name: "What Does an SEO Agency Actually Do for an Accounting Firm?", href: "/blog/what-does-an-seo-agency-do-for-accountants" },
      { name: "How to Structure an Accounting Firm Website for SEO", href: "/blog/accounting-firm-website-structure" },
      { name: "Accounting Firm Marketing: How to Attract Better-Fit Clients", href: "/blog/accounting-firm-marketing" },
      { name: "How Accounting Firms Can Rank on Google in Canada", href: "/blog/how-accounting-firms-rank-on-google-in-canada" },
      { name: "Accounting Firm SEO Guide", href: "/accounting-seo-guide" },
    ],
  },
  {
    name: "Local & National SEO",
    items: [
      { name: "How to Rank Your Business Across Canada Without Offices in Every City", href: "/blog/how-to-rank-business-across-canada" },
      { name: "Why Your Calgary Business Isn't Showing Up on Google", href: "/blog/why-business-not-showing-on-google-calgary" },
    ],
  },
  {
    name: "SEO Pricing & Performance",
    items: [
      { name: "How Long Does SEO Take?", href: "/blog/how-long-does-seo-take" },
      { name: "How Much Does SEO Cost in Canada?", href: "/blog/seo-cost-canada" },
    ],
  },
];

const profiles = [
  { name: "Google Business Profile — Scale SEO", href: "https://maps.app.goo.gl/FYWSaQ3p81VFnNcc7" },
  { name: "LinkedIn — Scale SEO", href: "https://www.linkedin.com/company/scale-seo/" },
  { name: "LinkedIn — Corbin Jensen", href: "https://www.linkedin.com/in/corbin-jensen-seo/" },
  { name: "Instagram — Scale SEO", href: "https://www.instagram.com/scaleseo.co/" },
  { name: "Clutch — Scale SEO", href: "https://clutch.co/profile/scale-seo" },
];

const keyPages: [string, string, string][] = [
  ["Homepage", "/", "Company overview and primary services"],
  ["About Scale SEO", "/about", "Company background and operating model"],
  ["Services", "/services", "Overview of digital marketing services"],
  ["Pricing", "/pricing", "Current pricing and engagement information"],
  ["Industries", "/industries", "Industry specialization and experience"],
  ["Case Studies", "/results", "Published client work and results"],
  ["Founder Biography", "/corbin-jensen", "Founder background and professional expertise"],
  ["Blog", "/blog", "Educational articles and search marketing resources"],
  ["Frequently Asked Questions", "/faq", "Common questions about Scale SEO and its services"],
  ["Contact", "/contact", "Business enquiries"],
  ["Privacy Policy", "/privacy-policy", "Website privacy and data handling information"],
  ["XML Sitemap", "/sitemap.xml", "Public website URL index"],
];

const toc: [string, string][] = [
  ["summary", "Summary"],
  ["key-facts", "Key Facts"],
  ["services", "Services"],
  ["pricing", "Pricing & Engagement Models"],
  ["industries-served", "Industries Served"],
  ["geographic-markets", "Geographic Markets & Service Delivery"],
  ["how-scale-seo-works", "How Scale SEO Works"],
  ["selected-results", "Selected Client Work & Results"],
  ["founder", "Founder"],
  ["articles", "Published Articles & Resources"],
  ["online-profiles", "Official Online Profiles"],
  ["key-pages", "Key Website Pages"],
  ["contact", "Contact Information"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://scaleseo.co/business-information#webpage",
      "url": "https://scaleseo.co/business-information",
      "name": "Business Information | Scale SEO",
      "description": "Official business information for Scale SEO, an independent SEO company based in Calgary, Alberta. Find company details, services, pricing, founder information, case studies, and contact details.",
      "inLanguage": "en-CA",
      "isPartOf": {
        "@id": "https://scaleseo.co/#website"
      },
      "about": {
        "@id": "https://scaleseo.co/#organization"
      },
      "mainEntity": {
        "@id": "https://scaleseo.co/#organization"
      },
      "breadcrumb": {
        "@id": "https://scaleseo.co/business-information#breadcrumb"
      },
      "dateModified": "2026-12-18",
      "significantLink": [
        "https://scaleseo.co/services/seo",
        "https://scaleseo.co/services/seo-audits",
        "https://scaleseo.co/services/web-development",
        "https://scaleseo.co/services/google-ads-management",
        "https://scaleseo.co/services/geo",
        "https://scaleseo.co/services/national-seo",
        "https://scaleseo.co/pricing",
        "https://scaleseo.co/about",
        "https://scaleseo.co/corbin-jensen",
        "https://scaleseo.co/results"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/business-information#breadcrumb",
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
          "name": "Business Information",
          "item": "https://scaleseo.co/business-information"
        }
      ]
    }
  ]
};

export default function BusinessInformationPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.crumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Business Information" }]} schema={false} />
          </div>
          <span className={styles.sideLabel}>Official Company Facts</span>
        </div>
        <div className={styles.heroRight}>
          <h1 className={styles.title}>Scale SEO Business Information</h1>
          <div className={styles.meta}>
            <p>
              Official business information about Scale SEO, including our services, industry specialization, founder, operating model, geographic markets, published results, and contact details.
            </p>
            <p>
              Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>
            </p>
          </div>
        </div>
      </header>

      <div className={styles.layout}>
        <aside className={styles.side}>
          <span className={styles.tocLabel}>On this page</span>
          <ol className={styles.toc}>
            {toc.map(([id, name]) => (
              <li key={id}>
                <a href={`#${id}`}>{name}</a>
              </li>
            ))}
          </ol>
          <div className={styles.sideCta}>
            <p>Have a question about working with us?</p>
            <Btn href={BOOKING_URL} external>Speak to an Expert</Btn>
          </div>
        </aside>
        <article className={styles.body}>
          <h2 id="summary">Summary</h2>
          <p>Scale SEO is an independent digital marketing agency and SEO consultancy founded in Calgary, Alberta, Canada, in 2025 by Corbin Jensen.</p>
          <p>The company provides search engine optimization (SEO), website design and development, Google Ads management, SEO audits, digital marketing consulting, and AI search optimization.</p>
          <p>Scale SEO specializes in accounting firms, CPA practices, financial advisory firms, professional service providers, and established B2B businesses.</p>
          <p>Every engagement is managed directly by founder Corbin Jensen. The company serves businesses in Calgary, across Canada, and internationally through remote service delivery.</p>

          <h2 id="key-facts">Key Facts</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Business information</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              {facts.map(([k, val]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 id="services">Services</h2>
          <p>Scale SEO provides the following digital marketing and website development services. Each engagement is scoped according to the client&apos;s existing website, target market, competition, and business objectives.</p>
          {services.map((sv) => (
            <div key={sv.name} className={styles.block}>
              <h3>{sv.name}</h3>
              {sv.paras.map((p) => <p key={p}>{p}</p>)}
              {sv.items && (
                <ul>
                  {sv.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              )}
              <p className={styles.more}>
                Service information: <Link href={sv.link.href}>{sv.link.name}</Link>
              </p>
            </div>
          ))}

          <h2 id="pricing">Pricing &amp; Engagement Models</h2>
          <p>Scale SEO offers ongoing monthly SEO management, standalone SEO audits, custom website development, and Google Ads management.</p>
          <p>All published starting prices are in Canadian dollars (CAD), excluding applicable taxes.</p>
          <ul>
            {pricing.map(([k, d]) => (
              <li key={k}><strong>{k}:</strong> {d}</li>
            ))}
          </ul>
          <p>Current starting rates and engagement details are available on the official <Link href="/pricing">Pricing page</Link>.</p>

          <h2 id="industries-served">Industries Served</h2>
          <h3>Accounting &amp; Financial Services</h3>
          <p>Accounting and financial services are Scale SEO&apos;s primary industry specialization.</p>
          <p>The company has experience developing search strategies for businesses offering corporate tax, bookkeeping, fractional CFO services, business accounting, financial advisory, and other professional accounting services.</p>
          <p>Industry information:</p>
          <ul>
            <li><Link href="/industries/accounting-firms">SEO for Accounting Firms in Canada</Link></li>
            <li><Link href="/industries/accounting-firms-australia">SEO for Accounting Firms in Australia</Link></li>
          </ul>
          <h3>Professional Services</h3>
          <p>Scale SEO works with professional service businesses whose growth depends on attracting suitable clients, communicating expertise, and building trust during the purchasing process.</p>
          <h3>B2B &amp; Established Businesses</h3>
          <p>The company also works with selected B2B companies, specialist contractors, consultancies, and established commercial service businesses.</p>
          <p>Published client work includes accounting, business advisory, commercial concrete construction, and plumbing services.</p>
          <p>Further information: <Link href="/industries">Industries Served</Link></p>

          <h2 id="geographic-markets">Geographic Markets &amp; Service Delivery</h2>
          <p>Scale SEO was founded in Calgary, Alberta, Canada.</p>
          <p>The company&apos;s primary market is Canada, with services available to businesses across Alberta and other Canadian provinces.</p>
          <p>Scale SEO also works with international businesses through remote consulting and implementation, including established client experience in Australia.</p>
          <p>International engagements are assessed according to industry fit, market requirements, and the company&apos;s available capacity.</p>
          <p>Serving a geographic market does not imply that Scale SEO maintains a physical office in that location.</p>
          <p>For businesses targeting customers across an entire country, see <Link href="/services/national-seo">National SEO Services</Link>.</p>

          <h2 id="how-scale-seo-works">How Scale SEO Works</h2>
          <p>Scale SEO operates as an independent, founder-led consultancy rather than a traditional multi-department marketing agency.</p>
          <ul>
            {howItWorks.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <p>Scale SEO prioritizes commercial relevance, qualified enquiries, and long-term search visibility rather than website traffic alone.</p>
          <p>The company&apos;s approach to search strategy is explained in more detail in <Link href="/blog/seo-for-professional-services">Why SEO for Professional Services Requires a Different Strategy</Link>.</p>

          <h2 id="selected-results">Selected Client Work &amp; Results</h2>
          <p>Scale SEO publishes case studies documenting its work, implementation strategies, and measurable client outcomes.</p>
          {caseStudies.map((c) => (
            <div key={c.name} className={styles.block}>
              <h3>{c.name}</h3>
              <p>{c.type}</p>
              <p>{c.work}</p>
              {c.results && <p>{c.results.intro}</p>}
              {c.results?.items && (
                <ul>
                  {c.results.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              )}
              {c.results?.note && <p>{c.results.note}</p>}
              <p className={styles.more}>
                Source: <Link href={c.source.href}>{c.source.name}</Link>
              </p>
            </div>
          ))}
          <p className={styles.note}>Individual campaign results depend on the starting condition of the website, competition, market demand, project scope, and other factors. Historical results do not guarantee future performance.</p>
          <p>View all published <Link href="/results">Scale SEO Case Studies</Link>.</p>

          <h2 id="founder">Founder</h2>
          <h3>Corbin Jensen — Founder &amp; Principal SEO Strategist</h3>
          <p>Corbin Jensen founded Scale SEO in 2025 and is responsible for the company&apos;s search strategies, client relationships, and technical implementation.</p>
          <p>His areas of expertise include:</p>
          <ul>
            {expertise.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <p>Corbin has worked with businesses in Canada and Australia, including accounting firms, advisory practices, contractors, and established service businesses.</p>
          <p>He is also the author of Scale SEO&apos;s educational articles and published SEO resources.</p>
          <p>Further information:</p>
          <ul>
            <li><Link href="/corbin-jensen">Corbin Jensen — Professional Biography</Link></li>
            <li><a href="https://www.linkedin.com/in/corbin-jensen-seo/" {...ext}>Corbin Jensen — LinkedIn</a></li>
            <li><Link href="/about">About Scale SEO</Link></li>
          </ul>

          <h2 id="articles">Published Articles &amp; Resources</h2>
          <p>Scale SEO publishes educational resources covering SEO strategy, professional service marketing, website development, and search visibility.</p>
          {articleGroups.map((g) => (
            <div key={g.name} className={styles.block}>
              <h3>{g.name}</h3>
              <ul>
                {g.items.map((a) => (
                  <li key={a.href}><Link href={a.href}>{a.name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <p>All published articles are available on the <Link href="/blog">Scale SEO Blog</Link>.</p>

          <h2 id="online-profiles">Official Online Profiles</h2>
          <p>Scale SEO maintains the following online business and professional profiles:</p>
          <ul>
            {profiles.map((p) => (
              <li key={p.href}><a href={p.href} {...ext}>{p.name}</a></li>
            ))}
          </ul>

          <h2 id="key-pages">Key Website Pages</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Page</th>
                <th scope="col">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {keyPages.map(([name, href, purpose]) => (
                <tr key={href}>
                  <th scope="row"><Link href={href}>{name}</Link></th>
                  <td>{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 id="contact">Contact Information</h2>
          <address className={styles.contactBox}>
            <span><strong>Business name:</strong> Scale SEO</span>
            <span><strong>Location:</strong> Calgary, Alberta, Canada</span>
            <span><strong>Phone:</strong> <a href="tel:+14038751110">+1 (403) 875-1110</a></span>
            <span><strong>Email:</strong> <a href="mailto:team@scaleseo.co">team@scaleseo.co</a></span>
            <span><strong>Website:</strong> <a href={`${BASE}/`}>https://scaleseo.co/</a></span>
            <span><strong>Contact form:</strong> <Link href="/contact">scaleseo.co/contact</Link></span>
            <span><strong>Book an initial consultation:</strong> <a href={BOOKING_URL} {...ext}>30-minute consultation with Corbin Jensen</a></span>
          </address>
          <p className={styles.note}>This page is maintained by Scale SEO as a reference for official business information. Service availability, pricing, and engagement terms may change. Refer to the relevant service and pricing pages for current information.</p>
        </article>
      </div>
    </main>
  );
}
