import type { Metadata } from "next";
import { withShare } from "../../lib/share";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import HeroMark from "../sections/home/HeroMark";
import { type FaqItem } from "./ServicesFaq";
import v from "../sections/v3/v3.module.css";
import { Btn } from "../sections/v3/ui";
import styles from "./hub.module.css";

export const metadata: Metadata = withShare({
  title: { absolute: "SEO & Digital Marketing Services in Canada | Scale SEO" },
  description:
    "Calgary-based digital marketing agency offering SEO, website development, Google Ads and AI search optimization for accounting and professional firms.",
  alternates: { canonical: "/services" },
});

const BOOKING_URL = "https://cal.com/corbinjensen-scaleseo/30min";

/* === Content ============================================================ */

const services = [
  { num: "01", title: "Search Engine Optimization (SEO)", lead: "Build lasting search visibility for the services you want to grow.", body: ["We handle SEO by improving your website, building out your service pages, creating helpful content, and boosting your reputation online. We focus on the searches that matter most to your business, so more people can find your services and see what you do best."], tags: ["Technical & On-Page SEO", "Local & National SEO", "Content & Service Page Development", "Authority Building & Reporting"], href: "/services/seo", cta: "Explore SEO Services" },
  { num: "02", title: "AI Search Optimization", lead: "Get recommended inside ChatGPT, Perplexity, and Google AI Overviews.", body: ["Business owners increasingly ask AI platforms for accountant recommendations. We structure your website’s entity data, schema, and authority signals so AI search tools cite your firm as a trusted choice."], tags: ["Entity & Schema Markup", "AI Citation Strategy", "Authority Signals"], href: "/services/geo", cta: "Explore AI Search Optimization" },
  { num: "03", title: "Website Design & Development", lead: "Fast, authoritative websites built to convert.", body: ["We design and build custom websites tailored for Canadian accounting firms. Whether you need a complete site rebuild or new practice-area pages, every build pairs clean UX with technical SEO from day one."], tags: ["Custom UX & Design", "Practice Area Architecture", "Core Web Vitals", "Webflow & Custom Builds"], href: "/services/web-development", cta: "Explore Website Development" },
  { num: "04", title: "Google Ads Management", lead: "Capture immediate search demand while organic rankings build.", body: ["We manage tightly targeted Google Search campaigns focused on commercial accounting, corporate tax, and advisory queries—tracked directly to qualified consultations rather than wasted clicks."], tags: ["Commercial Search Campaigns", "High-Intent Keywords", "Lead Attribution", "Ongoing Optimization"], href: "/services/google-ads-management", cta: "Explore Google Ads Management" },
  { num: "05", title: "SEO Audits & Consulting", lead: "A clear technical and commercial roadmap before you commit.", body: ["Our standalone audits uncover crawl bottlenecks, buried service pages, and competitor keyword gaps. You receive a prioritized action plan with zero obligation to sign onto a monthly retainer."], tags: ["Crawling & Indexing", "Site Architecture", "Content & Competitor Gaps", "Technical Roadmap"], href: "/services/seo-audits", cta: "Explore SEO Audits" },
  { num: "06", title: "National SEO", lead: "Win commercial retainers across major Canadian markets.", body: ["For firms serving remote or multi-city clients across Toronto, Vancouver, Calgary, and beyond, we build scalable location and specialty architectures designed to compete nationally."], tags: ["Multi-City Architecture", "National Commercial Terms", "Scalable Content Hubs"], href: "/services/national-seo", cta: "Explore National SEO Services" },
];

const results = [
  {
    client: "Jensen CPA — Calgary, Canada",
    metric: "+395% Google Search Impressions",
    body: "Website redevelopment, technical SEO, and ongoing content strategy helped Jensen CPA strengthen its visibility for corporate tax, bookkeeping, and advisory services.",
    note: "Comparison of the first and latest 30-day reporting periods, June–November 2026.",
    href: "/results/jensen-cpa",
    cta: "View Jensen CPA Case Study",
  },
  {
    client: "Empire Accountants — Brisbane, Australia",
    metric: "Page 5 → Page 1",
    body: "Service-page improvements, technical SEO, and accounting-focused content supported stronger visibility for priority accounting and advisory searches.",
    href: "/results/empire-accountants",
    cta: "View Empire Accountants Case Study",
  },
  {
    client: "Kinsmen Consulting — Calgary, Canada",
    metric: "Approximately $500K in New Projects",
    body: "Website development and ongoing SEO supported new project enquiries for a Calgary concrete contractor.",
    href: "/results/kinsmen-consulting",
    cta: "View Kinsmen Consulting Case Study",
  },
];

const faqs: FaqItem[] = [
  {
    q: "Which digital marketing service is right for my business?",
    a: [
      "It all depends on what your current website is, what your business objectives are and how your prospective clients are going to find you.",
      "For businesses looking to build long-term organic visibility, ongoing SEO is generally a good starting point. If your website needs significant improvements, we may recommend website development alongside SEO.",
      "A standalone SEO audit can also help identify where your marketing investment would be most useful.",
    ],
  },
  {
    q: "Can I purchase services individually?",
    a: [
      "Yes. We offer standalone SEO audits, website development projects, ongoing SEO management, and Google Ads management.",
      "Services can also be bundled into a wider search marketing strategy depending on your needs.",
    ],
  },
  {
    q: "What is the difference between SEO and digital marketing?",
    a: [
      "SEO focuses on improving a website's visibility in organic search results.",
      "Digital marketing is a broader discipline that includes SEO, paid advertising, content marketing, website development, and other activities that help businesses attract and convert customers online.",
      "At Scale SEO, our digital marketing services are primarily focused on search and website performance.",
    ],
  },
  {
    q: "Do you work exclusively with accounting firms?",
    a: [
      "No. Accounting and financial services are our primary specialization, but we also work with consulting firms, specialist contractors, B2B companies, and other professional service businesses.",
      "We assess each engagement based on the business's objectives and whether our expertise is a good fit.",
    ],
  },
  {
    q: "Do you work with businesses outside Calgary?",
    a: [
      "Yes. Scale SEO was founded in Calgary, Alberta, and works with businesses across Canada and internationally.",
      "Our services are delivered remotely, allowing us to work directly with clients regardless of their location.",
    ],
  },
  {
    q: "Who will manage my digital marketing campaign?",
    a: [
      "Every engagement is managed directly by Corbin Jensen, the founder and Principal SEO Strategist of Scale SEO.",
      "Clients communicate directly with the person responsible for their search strategy, website improvements, and ongoing campaign management.",
    ],
  },
  {
    q: "Do you require long-term contracts?",
    a: [
      "Our ongoing SEO engagements operate month-to-month without long-term contractual lock-ins.",
      "Website development, SEO audits, and other standalone projects are scoped separately based on the work involved.",
    ],
  },
  {
    q: "How much do your digital marketing services cost?",
    a: [
      "Pricing depends on the service, project scope, existing website, and competitive requirements of your target market.",
      "Visit our [pricing page](/pricing) for current starting rates and engagement details.",
    ],
  },
];

// Paragraph text with [label](/path) links rendered as <Link>s
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
function rich(t: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of t.matchAll(LINK)) {
    if (m.index! > last) out.push(t.slice(last, m.index));
    out.push(
      <Link key={m.index} href={m[2]} className={styles.inlineLink}>
        {m[1]}
      </Link>
    );
    last = m.index! + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
}

const Corner = () => (
  <svg className={v.corner} viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1 1.5h7.5V9" /></svg>
);
const strip = (t: string) => t.replace(LINK, "$1");

/* === Schema — /services only. Links to the global #website and
   #organization nodes in layout.tsx; includes this page's BreadcrumbList
   (so <Breadcrumbs> is rendered with schema={false}). === */
const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://scaleseo.co/services#webpage",
      url: "https://scaleseo.co/services",
      name: "SEO & Digital Marketing Services in Canada | Scale SEO",
      description:
        "Calgary-based digital marketing agency offering SEO, website development, Google Ads and AI search optimization for accounting and professional firms.",
      isPartOf: { "@id": "https://scaleseo.co/#website" },
      about: { "@id": "https://scaleseo.co/#organization" },
      publisher: { "@id": "https://scaleseo.co/#organization" },
      mainEntity: { "@id": "https://scaleseo.co/services#services" },
      breadcrumb: { "@id": "https://scaleseo.co/services#breadcrumb" },
      inLanguage: "en-CA",
    },
    {
      "@type": "ItemList",
      "@id": "https://scaleseo.co/services#services",
      name: "Scale SEO Services",
      description: "SEO and digital marketing services offered by Scale SEO.",
      numberOfItems: 6,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Search Engine Optimization (SEO)",
          url: "https://scaleseo.co/services/seo",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Search Optimization",
          url: "https://scaleseo.co/services/geo",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Website Design & Development",
          url: "https://scaleseo.co/services/web-development",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Google Ads Management",
          url: "https://scaleseo.co/services/google-ads-management",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "SEO Audits & Consulting",
          url: "https://scaleseo.co/services/seo-audits",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "National SEO",
          url: "https://scaleseo.co/services/national-seo",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/services#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://scaleseo.co/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://scaleseo.co/services",
        },
      ],
    },
  ],
};

/* === Page — Bilberrry hub: side-label hero with quick links, numbered
   service list, statement split, results, FAQ, CTA ===================== */
export default function ServicesPage() {
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.map(strip).join(" ") } })) };
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className={`${v.navy} ${styles.hero}`} data-nav="dark">
        <HeroMark className={styles.heroMark} />
        <div className={`${v.wrap} ${styles.heroWrap}`}>
          <div className={styles.crumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services" }]} schema={false} />
          </div>
          <div className={styles.heroGrid}>
            <div className={styles.heroMain}>
              <h1 className={styles.h1}>SEO &amp; Digital Marketing Services</h1>
              <div className={styles.badges}>
                <a href="https://agencies.semrush.com/scale-seo/" target="_blank" rel="noopener noreferrer" aria-label="Semrush Certified Agency Partner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/semrush-agency-partner.svg" alt="Semrush Certified Agency Partner" width={52} height={52} />
                </a>
                <a href="https://clutch.co/profile/scale-seo" target="_blank" rel="noopener noreferrer" aria-label="Scale SEO reviews on Clutch">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/clutch-reviewed.svg" alt="Reviewed on Clutch" width={134} height={26} />
                </a>
              </div>
            </div>
            <div className={styles.heroSide}>
              <p className={styles.lead}>We help established businesses get noticed, reach the right clients, and grow using search.</p>
              <p className={styles.heroBody}>Scale SEO is an independent digital marketing agency and SEO consultancy in Calgary, Alberta. We offer SEO, website design and development, Google Ads management, and AI search optimization for accounting firms, professional service providers, and established businesses in Canada and around the world.</p>
              <div className={styles.heroBtn}><Btn href={BOOKING_URL} external>Book a Strategy Call</Btn></div>
            </div>
          </div>
        </div>
      </header>

      <section className={`${v.white} ${styles.listSec}`} id="services">
        <div className={v.wrap}>
          <div className={styles.listHead}>
            <h2 className={v.h2}>Our Services</h2>
          </div>
          <ol className={styles.list}>
            {services.map((x) => (
              <li key={x.href} className={styles.row}>
                <span className={styles.num}>/ {x.num}</span>
                <div>
                  <Link href={x.href} className={styles.name}>{x.title} <Corner /></Link>
                  <p className={styles.rowLead}>{x.lead}</p>
                </div>
                <div className={styles.rowBody}>
                  {x.body.map((p) => <p key={p} className={v.p}>{rich(p)}</p>)}
                  <ul className={styles.tags}>{x.tags.map((t) => <li key={t}>/ {t}</li>)}</ul>
                  <Link href={x.href} className={v.textLink}>{x.cta} <Corner /></Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${v.navy} ${v.sec}`} data-nav="dark">
        <div className={`${v.wrap} ${styles.labelled}`}>
          <span className={styles.sideLabel}>Who we work with</span>
          <div>
            <h2 className={styles.statement}>Specialized in Accounting. Built for Growth.</h2>
            <p className={`${v.lead} ${styles.navyLead}`}>Accounting and financial advisory practices are at the centre of our work.</p>
            <div className={styles.cols2Dark}>
              <p className={v.p}>We partner primarily with Canadian CPA firms, tax specialists, bookkeepers, and fractional CFOs&mdash;understanding how business owners search for, compare, and select financial partners.</p>
              <p className={v.p}>While accounting is our core specialty, we also take on select engagements with established B2B professional service firms where our search experience fits.</p>
            </div>
            <Btn href="/industries" tone="light">Explore Our Industries</Btn>
          </div>
        </div>
      </section>

      <section className={`${v.white} ${v.sec}`}>
        <div className={v.wrap}>
          <div className={v.head}>
            <div><h2 className={v.h2}>Selected Client Work</h2><p className={v.p}>A look at how our services have been applied across different businesses and markets.</p></div>
            <div className={v.headSide}><Btn href="/results" tone="navy">View All Client Results</Btn></div>
          </div>
          <div className={styles.results}>
            {results.map((r) => (
              <Link key={r.href} href={r.href} className={styles.result}>
                <span className={v.small}>{r.client}</span>
                <span className={styles.metric}>{r.metric}</span>
                <span className={v.p}>{r.body}</span>
                {r.note && <span className={v.small}><em>{r.note}</em></span>}
                <span className={v.textLink}>{r.cta} <Corner /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${v.grey} ${v.sec}`} id="faq">
        <div className={`${v.wrap} ${v.faq}`}>
          <div>
            <h2 className={v.h2}>Frequently Asked Questions</h2>
            <Btn href={BOOKING_URL} external tone="navy">Book a Consultation</Btn>
          </div>
          <div className={v.acc}>
            {faqs.map((f, i) => (
              <details key={f.q} className={v.accItem} name="services-faq" open={i === 0}>
                <summary className={v.accSum}>
                  <h3 className={v.accQ}>{f.q}</h3>
                  <span className={v.plus} aria-hidden="true" />
                </summary>
                <div className={v.stack}>{f.a.map((p) => <p key={p} className={v.p}>{rich(p)}</p>)}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${v.white} ${v.ctaSec}`} style={{ paddingTop: 40 }}>
        <div className={v.wrap}>
          <div className={`${v.ctaBox} ${styles.cta} ${styles.ctaSolo}`} data-nav="dark">
            <div>
              <h2 className={v.h2}>Let&rsquo;s Talk About Your Business.</h2>
              <p className={v.p}>Whether you&rsquo;re looking to improve an existing website, strengthen your organic visibility, or explore a more complete search strategy, we&rsquo;d be glad to hear what you&rsquo;re working toward.</p>
              <p className={v.p}>We&rsquo;ll discuss your goals, review where things stand, and recommend an approach that makes sense for your business.</p>
              <Btn href={BOOKING_URL} external>Book a Consultation</Btn>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
