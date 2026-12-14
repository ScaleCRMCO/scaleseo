import type { Metadata } from "next";
import { withShare } from "../../lib/share";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import v from "../sections/v3/v3.module.css";
import { Btn } from "../sections/v3/ui";

const industryCases = [
  {
    href: "/results/jensen-cpa",
    client: "Jensen CPA \u2014 Calgary, Canada",
    services: "Website Development / Technical SEO / Service Pages",
    image: "/images/jensen-cpa-cover.webp",
    metric: "+395%",
    metricLabel: "Google Search Impressions",
    summary: "Website redevelopment, technical SEO, service-page improvements, and ongoing search optimization helped Jensen CPA improve visibility for its accounting services.",
  },
  {
    href: "/results/empire-accountants",
    client: "Empire Accountants \u2014 Brisbane, Australia",
    services: "Service Pages / Technical SEO / Accounting Content",
    image: "/images/empire-accountants-cover.webp",
    metric: "Page One",
    metricLabel: "Search Visibility",
    summary: "Service-page optimization, technical improvements, and accounting-focused content helped Empire Accountants improve visibility for priority accounting and advisory searches.",
  },
];
import styles from "./hub.module.css";

export const metadata: Metadata = withShare({
  title: { absolute: "Industries We Work With | Scale SEO" },
  description:
    "Explore Scale SEO’s experience with accounting firms and professional service businesses across Canada and Australia. View our specialties and client results.",
  alternates: { canonical: "/industries" },
});

const BOOKING_URL = "https://cal.com/corbinjensen-scaleseo/30min";

/* === Content ============================================================ */

// href only where the industry page exists; the others show no link yet.
const industries: {
  num: string;
  icon: string;
  title: string;
  sub: string;
  body: string[];
  href?: string;
  cta?: string;
}[] = [
  {
    num: "01",
    icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
    title: "CPA & Accounting Firms",
    sub: "SEO for Accounting Firms",
    body: [
      "Help your accounting practice attract more relevant enquiries for corporate tax, business accounting, bookkeeping, and advisory services.",
      "With hands-on experience supporting accounting firms in Canada and Australia, Scale SEO builds search strategies around how businesses find and compare accounting professionals.",
    ],
    href: "/industries/accounting-firms",
    cta: "Explore SEO for Accounting Firms",
  },
  {
    num: "02",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    title: "Fractional CFO & Advisory Firms",
    sub: "SEO for Fractional CFO Services",
    body: [
      "Build visibility among established businesses searching for outsourced CFO services, financial planning, cash flow management, and strategic business advice.",
      "The focus is on reaching business owners and decision-makers researching long-term financial support.",
    ],
  },
  {
    num: "03",
    icon: "M6 3h12v18H6zM9 7h6M9 11h6M9 15h4",
    title: "Bookkeeping & Cloud Accounting",
    sub: "SEO for Bookkeeping Firms",
    body: [
      "Attract businesses looking for recurring bookkeeping, payroll support, financial reporting, and cloud accounting services.",
      "Strategies focus on relevant commercial searches, clear service pages, and building trust with prospective long-term clients.",
    ],
  },
  {
    num: "04",
    icon: "M9 14l6-6M9.5 8.5h.01M14.5 13.5h.01M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z",
    title: "Tax & Specialist Accounting Practices",
    sub: "SEO for Tax Accountants",
    body: [
      "Improve search visibility for specialized tax services, including corporate tax, tax planning, business structures, and other services relevant to your practice.",
      "Each strategy is built around your firm\u2019s expertise, target clients, and the services you want to grow.",
    ],
  },
];


const OTHER_INDUSTRIES: { title: string; body: string; icon: React.ReactNode; link?: { href: string; label: string } }[] = [
  {
    title: "Legal & Professional Services",
    body: "We create search strategies for law firms and specialist practices that want to boost their online presence, show their expertise, and get more enquiries for their main services.",
    icon: (
      <svg viewBox="0 0 64 64"><defs><linearGradient id="g-oi-law" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5DB8FF" /><stop offset="1" stopColor="#0077DD" /></linearGradient></defs>
        <rect x="30" y="8" width="4" height="44" rx="2" fill="#081423" />
        <rect x="10" y="14" width="44" height="4" rx="2" fill="#081423" />
        <circle cx="32" cy="10" r="4" fill="#0099FF" />
        <path d="M14 18L6 36h16z" fill="none" stroke="#081423" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M50 18l-8 18h16z" fill="none" stroke="#081423" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M5 36a9 6 0 0 0 18 0z" fill="url(#g-oi-law)" />
        <path d="M41 36a9 6 0 0 0 18 0z" fill="url(#g-oi-law)" />
        <rect x="20" y="52" width="24" height="6" rx="3" fill="url(#g-oi-law)" />
      </svg>
    ),

  },
  {
    title: "Consulting & B2B Services",
    body: "We help specialist consultants and business service providers connect with decision-makers who are looking for their expertise. We focus on how you present your services, making sure you show up in the right searches, and bringing in quality inquiries.",
    icon: (
      <svg viewBox="0 0 64 64"><defs><linearGradient id="g-oi-con" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5DB8FF" /><stop offset="1" stopColor="#0077DD" /></linearGradient></defs>
        <path d="M24 16v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" fill="none" stroke="#081423" strokeWidth="3.5" />
        <rect x="6" y="16" width="52" height="36" rx="5" fill="url(#g-oi-con)" />
        <path d="M6 30h52" stroke="#081423" strokeWidth="2.5" opacity=".35" />
        <rect x="27" y="26" width="10" height="9" rx="2" fill="#081423" />
        <path d="M14 46l8-6 6 4 10-9" fill="none" stroke="#FEFEFE" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),

  },
  {
    title: "Construction & Engineering",
    body: "We help construction businesses get noticed for their main services, highlight their finished projects, and find new opportunities that match what they do best.",
    icon: (
      <svg viewBox="0 0 64 64"><defs><linearGradient id="g-oi-eng" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5DB8FF" /><stop offset="1" stopColor="#0077DD" /></linearGradient></defs>
        <path d="M10 40a22 22 0 0 1 44 0z" fill="url(#g-oi-eng)" />
        <rect x="27" y="14" width="10" height="26" rx="3" fill="#081423" />
        <path d="M18 26v14M46 26v14" stroke="#FEFEFE" strokeWidth="2.4" opacity=".6" strokeLinecap="round" />
        <rect x="4" y="40" width="56" height="8" rx="4" fill="#081423" />
        <rect x="10" y="52" width="44" height="6" rx="3" fill="#0099FF" opacity=".45" />
      </svg>
    ),
    link: { href: "/results/kinsmen-consulting", label: "View Our Work With Kinsmen Consulting" },
  },
  {
    title: "Specialist Trades & Home Services",
    body: "We help established trade businesses show up better in local searches, make their service pages stronger, and get more inquiries from the areas they serve.",
    icon: (
      <svg viewBox="0 0 64 64"><defs><linearGradient id="g-oi-trd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5DB8FF" /><stop offset="1" stopColor="#0077DD" /></linearGradient></defs>
        <path d="M8 30L32 8l24 22" fill="none" stroke="#081423" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 28v26h36V28L32 12z" fill="url(#g-oi-trd)" />
        <path d="M40 30a7 7 0 0 0-9 9L22 48a3 3 0 0 0 4 4l9-9a7 7 0 0 0 9-9l-4 4-4-1-1-4z" fill="#081423" />
      </svg>
    ),
    link: { href: "/results/msv-plumbing-services", label: "View Our Work With MSV Plumbing" },
  },
];

/* === Schema — CollectionPage + ItemList of industries + BreadcrumbList,
   linked to the global #website and #organization nodes in layout.tsx.
   Includes this page's BreadcrumbList, so <Breadcrumbs> is rendered with
   schema={false}. === */
const industriesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://scaleseo.co/industries#webpage",
      "url": "https://scaleseo.co/industries",
      "name": "Industries We Work With | Scale SEO",
      "description": "Explore Scale SEO’s experience with accounting firms and professional service businesses across Canada and Australia. View our specialties and client results.",
      "isPartOf": {
        "@id": "https://scaleseo.co/#website"
      },
      "about": {
        "@id": "https://scaleseo.co/#organization"
      },
      "publisher": {
        "@id": "https://scaleseo.co/#organization"
      },
      "mainEntity": {
        "@id": "https://scaleseo.co/industries#industries"
      },
      "breadcrumb": {
        "@id": "https://scaleseo.co/industries#breadcrumb"
      },
      "inLanguage": "en-CA"
    },
    {
      "@type": "ItemList",
      "@id": "https://scaleseo.co/industries#industries",
      "name": "Accounting Specialties Scale SEO Works With",
      "description": "Accounting and financial service specialties served by Scale SEO.",
      "numberOfItems": 5,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "CPA & Accounting Firms", "url": "https://scaleseo.co/industries/accounting-firms" },
        { "@type": "ListItem", "position": 2, "name": "Fractional CFO & Advisory Firms" },
        { "@type": "ListItem", "position": 3, "name": "Bookkeeping & Cloud Accounting" },
        { "@type": "ListItem", "position": 4, "name": "Tax & Specialist Accounting Practices" },
        { "@type": "ListItem", "position": 5, "name": "Accounting Firms in Australia", "url": "https://scaleseo.co/industries/accounting-firms-australia" }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/industries#breadcrumb",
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
          "name": "Specialties",
          "item": "https://scaleseo.co/industries"
        }
      ]
    }
  ]
};

/* === Page — Mamba industry layout: navy split hero, labelled statement,
   icon accordion beside a sticky image, strategy rows, results, CTA ===== */
const Corner = () => (
  <svg className={v.corner} viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1 1.5h7.5V9" /></svg>
);

export default function IndustriesPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(industriesJsonLd) }} />

      {/* Hero */}
      <header className={`${v.navy} ${styles.hero}`} data-nav="dark">
        <div className={`${v.wrap} ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <div className={styles.crumbs}>
              <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Specialties" }]} schema={false} />
            </div>
            <h1 className={styles.h1}>Industries We Work With</h1>
            <p className={v.lead}>
              Specialized SEO, website development, and digital marketing for professional and service-based businesses across Canada and internationally.
            </p>
            <div className={styles.heroBtns}>
              <Btn href="#specialties">Explore Our Specialties</Btn>
            </div>
            <div className={styles.badges}>
              <a href="https://agencies.semrush.com/scale-seo/" target="_blank" rel="noopener noreferrer" aria-label="Semrush Certified Agency Partner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/semrush-agency-partner.svg" alt="Semrush Certified Agency Partner" width={56} height={56} />
              </a>
              <a href="https://clutch.co/profile/scale-seo" target="_blank" rel="noopener noreferrer" aria-label="Scale SEO reviews on Clutch">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/clutch-reviewed.svg" alt="Reviewed on Clutch" width={140} height={27} />
              </a>
            </div>
          </div>
          <div className={styles.heroImg}>
            <Image src="/images/calgary-skyline.webp" alt="Calgary skyline" fill priority sizes="(max-width: 900px) 100vw, 600px" />
          </div>
        </div>
      </header>

      {/* Focus */}
      <section className={`${v.white} ${v.sec}`}>
        <div className={`${v.wrap} ${styles.labelled}`}>
          <h2 className={v.h2}>Different Industries. Different Priorities.</h2>
          <div className={styles.copy}>
            <p className={styles.copyLead}>A strong search strategy begins by understanding the business behind the website.</p>
            <p className={v.p}>For example, an accounting firm looking for corporate tax clients will have different priorities than a construction company going after commercial projects. Clients in each industry search, compare providers, and make decisions in their own ways.</p>
            <p className={v.p}>At Scale SEO, we partner with established service businesses that value expertise, reputation, and strong client relationships.</p>
            <p className={v.p}>We create every strategy based on the services you want to grow, the clients you want to reach, and your specific market.</p>
            <p className={v.p}>Our ongoing <Link href="/services/seo" className={styles.inLink}>SEO services</Link> and <Link href="/services/web-development" className={styles.inLink}>website development</Link> work are tailored to the needs of each industry we support.</p>
          </div>
        </div>
      </section>

      {/* Two markets */}
      <section className={`${v.grey} ${v.sec}`} id="specialties">
        <div className={v.wrap}>
          <div className={v.head}>
            <div><h2 className={v.h2}>Accounting &amp; Financial Services</h2></div>
            <div className={v.headSide}>
              <p className={v.p}>Accounting is what we do best. By working with firms in Canada and Australia, we&rsquo;ve gained hands-on experience in how people look for, market, and present financial services online.</p>
              <p className={v.p}>We help firms get noticed for services like corporate tax, bookkeeping, fractional CFO, and advisory work. Our goal is to attract clients who are a good fit for your business.</p>
            </div>
          </div>
          <div className={styles.markets}>
            {[
              { label: "Canada", title: "SEO for Canadian Accounting Firms", body: "Our Canadian experience includes corporate tax, bookkeeping, fractional CFO, and business advisory services, supported by our work with Jensen CPA in Calgary.", href: "/industries/accounting-firms", cta: "Explore Accounting SEO in Canada", img: "/images/calgary-downtown-bow-river.webp", alt: "Downtown Calgary skyline and the Bow River" },
              { label: "Australia", title: "SEO for Australian Accounting Firms", body: "Our Australian experience includes business taxation, BAS, SMSF, bookkeeping, and advisory services, supported by our work with Empire Accountants in Brisbane.", href: "/industries/accounting-firms-australia", cta: "Explore Accounting SEO in Australia", img: "/images/melbourne-skyline-bw.webp", alt: "Black and white view of the downtown Melbourne skyline in Victoria, Australia" },
            ].map((m) => (
              <div key={m.label} className={styles.market}>
                <div className={styles.marketImg}><Image src={m.img} alt={m.alt} fill sizes="(max-width: 900px) 100vw, 620px" /></div>
                <div className={styles.marketText}>
                  <h3 className={styles.marketLabel}>{m.label}</h3>
                  <p className={styles.marketTitle}>{m.title}</p>
                  <p className={v.p}>{m.body}</p>
                  <Btn href={m.href} tone="navy">{m.cta}</Btn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we work best with */}
      <section className={`${v.navy} ${v.sec}`} data-nav="dark">
        <div className={`${v.wrap} ${styles.labelled}`}>
          <h2 className={v.h2}>Who We Work Best With</h2>
          <div className={styles.copy}>
            <p className={styles.fitLead}>Finding the right fit involves more than just the industry you&rsquo;re in.</p>
            <p className={v.p}>We&rsquo;re a great match for established businesses that care about their reputation, have clear growth goals, and view their website as a key way to bring in new clients.</p>
            <p className={v.p}>Our approach works especially well for businesses that:</p>
            <ul className={styles.fitList}>
              <li><span className={styles.fitTick} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>Provide specialist or high-value services.</li>
              <li><span className={styles.fitTick} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>Want to attract more of their preferred clients.</li>
              <li><span className={styles.fitTick} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>Have the capacity to take on additional work.</li>
              <li><span className={styles.fitTick} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>Value long-term growth over short-term marketing tactics.</li>
              <li><span className={styles.fitTick} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>Want an SEO partner who manages both strategy and implementation.</li>
            </ul>
            <p className={styles.fitNote}>If you want to build on your current market position or expand into new services, we shape our work around your goals.</p>
          </div>
        </div>
      </section>

      {/* Other industries */}
      <section className={`${v.white} ${v.sec}`}>
        <div className={`${v.wrap} ${styles.labelled}`}>
          <h2 className={v.h2}>Other Industries We Work With</h2>
          <div className={styles.copy}>
            <p className={styles.copyLead}>We don&rsquo;t just work with accounting firms. We also help businesses in other industries where being easy to find online can bring in valuable clients, steady income, and bigger projects.</p>
            <ul className={styles.otherList}>
              {OTHER_INDUSTRIES.map((x) => (
                <li key={x.title} className={styles.otherRow}>
                  <span className={styles.otherIco} aria-hidden="true">{x.icon}</span>
                  <div>
                    <h3 className={styles.otherTitle}>{x.title}</h3>
                    <p className={v.p}>{x.body}</p>
                    {x.link && <Link href={x.link.href} className={styles.otherLink}>{x.link.label} &rarr;</Link>}
                  </div>
                </li>
              ))}
            </ul>
            <div><Btn href="/results" tone="navy">Explore Our Client Work</Btn></div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className={`${v.grey} ${v.sec}`} id="results">
        <div className={v.wrap}>
          <div className={v.head}>
            <div>
              <h2 className={v.h2}>Selected Client Results</h2>
            </div>
            <div className={v.headSide}>
              <p className={v.p}>A look at our work with accounting firms in two different markets.</p>
            </div>
          </div>
          <div className={styles.results}>
            {industryCases.map((c) => (
              <Link key={c.href} href={c.href} className={styles.result}>
                <span className={styles.resultImg}>
                  <Image src={c.image} alt={c.client} fill sizes="(max-width: 900px) 100vw, 620px" />
                </span>
                <span className={styles.resultMeta}>
                  <span className={v.small}>{c.client}</span>
                  <span className={styles.metric}>{c.metric} <span className={v.small}>{c.metricLabel}</span></span>
                  <span className={v.p}>{c.summary}</span>
                  <span className={v.textLink}>Read the Case Study <Corner /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${v.white} ${v.ctaSec}`} style={{ paddingTop: 40 }}>
        <div className={v.wrap}>
          <div className={v.ctaBox} data-nav="dark">
            <h2 className={v.h2}>Work With Scale SEO</h2>
            <p className={v.p}>We&rsquo;re an independent Calgary SEO consultancy working with accounting firms and selected professional service businesses across Canada and Australia.</p>
            <p className={v.p}>If you&rsquo;re looking for a more considered approach to search, we&rsquo;d be glad to learn about your business.</p>
            <Btn href={BOOKING_URL} external>Book a Consultation</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
