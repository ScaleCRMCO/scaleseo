import type { Metadata } from "next";
import { withShare } from "../../lib/share";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import { type FaqItem } from "../services/ServicesFaq";
import v from "../sections/v3/v3.module.css";
import { Btn } from "../sections/v3/ui";
import { Faq } from "../sections/v3/Faq";
import styles from "./page.module.css";

const TITLE = "SEO & Web Design Pricing for Accounting Firms | Scale SEO";
const DESC = "Transparent monthly SEO starting at $3,000 CAD, plus custom-quoted accounting websites. Month-to-month terms, founder-led execution, and zero lock-ins.";

export const metadata: Metadata = withShare({
  title: { absolute: TITLE },
  description:
    DESC,
  alternates: { canonical: "/pricing" },
});

const BOOKING_URL = "https://cal.com/corbinjensen-scaleseo/30min";

const plans = [
  {
    id: "monthly-seo",
    name: "Monthly SEO Management",
    price: "$3,000",
    unit: "CAD / month",
    tagline: "",
    body: [
      "We partner with a select roster of Canadian accounting firms, handling everything from technical fixes and tax-accurate content to authority building and AI search visibility.",
      "Every retainer includes our complete SEO service, with monthly hours allocated to the exact pages and practice areas that drive your highest-margin retainers.",
    ],
    listLabel: "What’s included in every engagement:",
    includes: [
      "Commercial keyword research & competitor gap analysis",
      "Technical SEO audits, crawl fixes & site speed optimization",
      "Dedicated service pages for tax, assurance, bookkeeping & advisory",
      "Local & national Canadian search targeting",
      "Digital PR & authoritative financial backlink outreach",
      "AI search optimization (ChatGPT, Perplexity & Google AI Overviews)",
      "Conversion tracking, lead attribution & biweekly strategy calls",
    ],
    notes: ["Month-to-month agreements with zero long-term lock-ins. You own 100% of your website, content, and analytics from day one."],
    href: "/services/seo",
    cta: "Explore Our SEO Services",
    featured: true,
  },
  {
    id: "website",
    name: "Website Design & Development",
    price: "Custom Quote",
    unit: "",
    tagline: "Websites built to turn visitors into signed retainers.",
    body: [
      "We design and build fast, modern websites exclusively structured for accounting firms and financial advisory practices.",
      "Whether your firm needs a complete site rebuild or high-converting service page architecture, every project is custom-scoped around clean UX, mobile speed, and strict CRA/compliance accuracy.",
    ],
    listLabel: "",
    includes: [] as string[],
    notes: ["Routine page updates are included in monthly SEO retainers. Full-scale redesigns are scoped and quoted upfront."],
    href: "/services/web-development",
    cta: "Explore Website Development",
    featured: false,
  },
];

const factors = [
  { title: "Your Target Market", body: "Whether you are competing for local business clients in a single city like Calgary or scaling nationally across Toronto, Vancouver, and Montreal." },
  { title: "Your Current Website", body: "Your domain’s existing authority, technical debt, site speed, and how many core service pages need to be built from scratch." },
  { title: "Growth Pace & Scope", body: "How aggressively you want to capture market share across corporate tax, bookkeeping, or fractional CFO searches—and whether you need standalone SEO or a full website rebuild first." },
];

const faqs: FaqItem[] = [
  { q: "How much does monthly SEO cost?", a: [
    "Our comprehensive monthly SEO engagements generally start at $3,000 CAD, plus applicable taxes.",
    "Final pricing depends on your website, competition, and the work required. Smaller, focused engagements may be quoted below this amount when a full campaign isn’t necessary.",
  ] },
  { q: "What is included in a monthly SEO engagement?", a: [
    "Every campaign is individually scoped. Depending on your priorities, work may include technical SEO, content development, website improvements, local and national search, and relevant authority-building initiatives.",
    "We also provide ongoing reporting, direct communication, and biweekly strategy discussions.",
  ] },
  { q: "Are website development and Google Ads included?", a: [
    "Ongoing website improvements can form part of your SEO engagement.",
    "Complete website builds, major redevelopment projects, and Google Ads management are scoped separately where required. Advertising spend and approved external costs are not included unless expressly agreed.",
  ] },
  { q: "Do you require a long-term contract?", a: [
    "No. Our ongoing SEO engagements operate month-to-month.",
    "We establish the initial strategy and priorities together, with no requirement to commit to a lengthy fixed-term agreement.",
  ] },
  { q: "Do you work with accounting firms outside Calgary?", a: [
    "Yes. While based in Calgary, Alberta, we work remotely with CPA practices, tax firms, and bookkeepers across Canada and with select international partners.",
  ] },
];


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/pricing#webpage",
      url: "https://scaleseo.co/pricing",
      name: TITLE,
      description: DESC,
      isPartOf: { "@id": "https://scaleseo.co/#website" },
      about: { "@id": "https://scaleseo.co/#organization" },
      publisher: { "@id": "https://scaleseo.co/#organization" },
      breadcrumb: { "@id": "https://scaleseo.co/pricing#breadcrumb" },
      mainEntity: { "@id": "https://scaleseo.co/pricing#offers" },
      inLanguage: "en-CA",
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://scaleseo.co/pricing#offers",
      name: "Scale SEO Services & Starting Prices",
      description: "Founder-led SEO management and custom website development for Canadian CPA practices, tax firms, and bookkeepers.",
      itemListElement: [
      {
        "@type": "Offer",
        name: "Monthly SEO Management",
        url: "https://scaleseo.co/services/seo",
        description: "Month-to-month SEO management for Canadian accounting firms starting at $3,000 CAD per month, plus applicable taxes. Includes technical SEO, tax-accurate content, authority building, AI search optimization, and biweekly strategy calls.",
        priceSpecification: { "@type": "PriceSpecification", minPrice: 3000, priceCurrency: "CAD", description: "Starting monthly fee, excluding applicable taxes." },
        seller: { "@id": "https://scaleseo.co/#organization" },
        itemOffered: { "@type": "Service", name: "Monthly SEO Management", url: "https://scaleseo.co/services/seo", provider: { "@id": "https://scaleseo.co/#organization" } },
      },
      {
        "@type": "Offer",
        name: "Website Design & Development",
        url: "https://scaleseo.co/services/web-development",
        description: "Custom website design and development for accounting firms, quoted per project. Standalone website projects and major redevelopments are scoped separately; routine website improvements can be included in monthly SEO management.",
        seller: { "@id": "https://scaleseo.co/#organization" },
        itemOffered: { "@type": "Service", name: "Website Design & Development", url: "https://scaleseo.co/services/web-development", provider: { "@id": "https://scaleseo.co/#organization" } },
      },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/pricing#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://scaleseo.co/" },
        { "@type": "ListItem", position: 2, name: "Pricing", item: "https://scaleseo.co/pricing" },
      ],
    },
  ],
};

const Corner = () => (
  <svg className={v.corner} viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1 1.5h7.5V9" /></svg>
);

const P = ({ t }: { t: string }) => <p className={v.p}>{t}</p>;

// Mamba-style centred hero (gradient glow, badges, client logo marquee),
// then the plan rows, factors, founder statement, FAQ and CTA
export default function PricingPage() {
  const logos = [
    { src: "/images/client-logo-jensen-cpa.png", alt: "Jensen CPA", h: 24 },
    { src: "/images/client-logo-kinsmen-consulting.png", alt: "Kinsmen Consulting Limited", h: 28 },
    { src: "/images/client-logo-empire-accountants.png", alt: "Empire Accountants", h: 40 },
    { src: "/images/client-logo-msv-plumbing.png", alt: "MSV Plumbing Services", h: 28 },
  ];
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={styles.hero}>
        <div className={`${v.wrap} ${styles.heroInner}`}>
          <div className={styles.crumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing" }]} schema={false} />
          </div>
          <h1 className={styles.h1}>SEO &amp; Digital Marketing Pricing</h1>
          <p className={styles.heroLead}>Clear pricing. Flexible engagements.</p>
          <p className={styles.heroP}>Scale SEO provides search engine optimization, website development and Google Ads management for professional service firms and established businesses across Canada and internationally.</p>
          <p className={styles.heroP}>Every engagement is individually scoped with the work, fees and expectations all agreed prior to us starting.</p>
          <div className={styles.heroBtn}><Btn href={BOOKING_URL} external tone="blue">Book a Strategy Call</Btn></div>
          <div className={styles.badges}>
            <a href="https://agencies.semrush.com/scale-seo/" target="_blank" rel="noopener noreferrer" aria-label="Scale SEO — Semrush Certified Agency Partner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/semrush-agency-partner.svg" alt="Semrush Certified Agency Partner badge" width={64} height={64} />
            </a>
            <a href="https://clutch.co/profile/scale-seo" target="_blank" rel="noopener noreferrer" aria-label="Scale SEO reviews on Clutch">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/clutch-reviewed-dark.svg" alt="Reviewed on Clutch" width={168} height={32} />
            </a>
          </div>
          <p className={styles.trusted}>Trusted by local &amp; national brands</p>
        </div>
        <div className={styles.marquee} aria-label="Selected clients">
          <div className={styles.track}>
            {[0, 1, 2, 3].map((n) => logos.map((l) => (
              <div key={`${n}${l.src}`} className={styles.logoCell} aria-hidden={n > 0 || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={n ? "" : l.alt} style={{ height: l.h }} />
              </div>
            )))}
          </div>
        </div>
      </header>
      <div className={v.white}>
      <div className={styles.heroImgWrap}>
        <div className={`${v.wrap}`}>
          <div className={styles.photo}>
            <Image src="/images/calgary-skyline-bw.webp" alt="Black and white panorama of the downtown Calgary skyline above the Bow River valley, home of Scale SEO" fill sizes="(max-width: 1360px) 100vw, 1280px" />
          </div>
        </div>
      </div>
      </div>

      <section className={`${v.white} ${styles.plansSec}`} id="plans">
        <div className={v.wrap}>
          <p className={styles.plansNote}>All starting rates are listed in Canadian dollars (CAD), excluding applicable taxes. One new corporate tax or fractional CFO retainer typically covers the cost of a full campaign.</p>
          {plans.map((p, i) => (
            <article key={p.id} id={p.id} className={`${styles.row} ${i % 2 ? styles.flip : ""}`}>
              <div className={styles.text}>
                <h2 className={styles.planName}>{p.name}</h2>
                {p.tagline && <p className={styles.summary}>{p.tagline}</p>}
                <div className={styles.summaryWrap}>{p.body.map((t) => <P key={t} t={t} />)}</div>
                {p.includes.length > 0 && (
                  <div>
                    <p className={styles.listLabel}>{p.listLabel}</p>
                    <ul className={styles.tags}>{p.includes.map((x) => <li key={x}>/ {x}</li>)}</ul>
                  </div>
                )}
                <div className={styles.summaryWrap}>{p.notes.map((t) => <p key={t} className={v.small}>{t}</p>)}</div>
                <Link href={p.href} className={`${v.btn} ${v.btn_navy}`}><span>{p.cta}</span><Corner /></Link>
              </div>
              <div className={`${styles.pricePanel} ${p.featured ? styles.panelBlue : ""}`}>
                <span className={styles.from}>{p.unit ? "Starting at" : "Pricing"}</span>
                <span className={styles.price}>{p.price}</span>
                {p.unit && <span className={styles.unit}>{p.unit}</span>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${v.grey} ${v.sec}`}>
        <div className={`${v.wrap} ${styles.labelled}`}>
          <div>
            <h2 className={v.h2}>What Determines Your Investment?</h2>
            <p className={`${v.p} ${styles.asideP}`}>No two accounting practices start from the same baseline. We evaluate three factors when scoping your proposal:</p>
          </div>
          <div>
            <ol className={styles.factors}>
              {factors.map((f, i) => (
                <li key={f.title}>
                  <span className={styles.num}>/ 0{i + 1}</span>
                  <h3 className={v.h3}>{f.title}</h3>
                  <p className={v.p}>{f.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${v.white} ${v.sec}`}>
        <div className={`${v.wrap} ${styles.personalGrid}`}>
          <div className={styles.portrait}>
            <Image src="/images/corbin-portrait.webp" alt="Corbin Jensen, founder of Scale SEO" width={985} height={900} sizes="(max-width: 900px) 100vw, 480px" />
          </div>
          <div>
            <h2 className={styles.personalH2}>Founder-Led Execution. Zero Junior Handoffs.</h2>
            <div className={styles.personalCols}>
              <div className={styles.personal}>
                <p className={styles.personalLead}>When you invest with Scale SEO, you never get passed off to a junior account manager.</p>
              </div>
              <div className={styles.personal}>
                <p className={v.p}>Founder <Link href="/corbin-jensen" className={v.inlineLink}>Corbin Jensen</Link> personally leads your strategy, technical implementation, content architecture, and biweekly performance reviews. We cap our active client roster so every firm gets senior-level focus.</p>
              </div>
            </div>
            <p className={styles.personalEnd}>One dedicated strategist. Clear priorities. Measurable ROI.</p>
          </div>
        </div>
      </section>

      <Faq faqs={faqs} />

      <section className={`${v.white} ${v.ctaSec}`} style={{ paddingTop: 40 }}>
        <div className={v.wrap}>
          <div className={`${v.ctaBox} ${styles.cta}`} data-nav="dark">
            <div>
              <h2 className={v.h2}>Let&rsquo;s Talk About Your Business.</h2>
              <p className={v.p}>Tell us where your business stands today, what you&rsquo;re looking to achieve, and where you feel your website could be doing more.</p>
              <p className={v.p}>We&rsquo;ll discuss your goals, review the work involved, and recommend an engagement that fits your business.</p>
              <Btn href={BOOKING_URL} external>Book a Consultation</Btn>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
