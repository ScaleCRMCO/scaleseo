import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import v from "../sections/v3/v3.module.css";
import { Btn, Eyebrow } from "../sections/v3/ui";
import Signature from "../components/Signature";
import { Cases, type Case } from "../sections/v3/Sections";
import styles from "./page.module.css";

const LOGOS = [
  { src: "/images/client-logo-jensen-cpa.png", alt: "Jensen CPA", h: 24 },
  { src: "/images/client-logo-kinsmen-consulting.png", alt: "Kinsmen Consulting Limited", h: 28 },
  { src: "/images/client-logo-empire-accountants.png", alt: "Empire Accountants", h: 40 },
];

const CASES: Case[] = [
  {
    href: "/results/jensen-cpa",
    client: "Jensen CPA · Calgary, AB",
    services: "SEO / Website Development / Content Strategy / Google Ads",
    image: "/images/jensen-cpa-cover.webp",
    metric: { to: 395, prefix: "+", suffix: "%" },
    metricLabel: "Google Search Impressions",
    metricNote: "+205% organic clicks",
    summary: "Rebuilt the firm’s technical foundation and service architecture around corporate tax, bookkeeping, and fractional CFO terms—growing Google Search impressions by 395% and organic clicks by 205% in six months.",
  },
  {
    href: "/results/empire-accountants",
    client: "Empire Accountants · Brisbane, AU",
    services: "SEO / Technical SEO / Content Strategy",
    image: "/images/empire-accountants-cover.webp",
    metric: { from: 5, to: 1, prefix: "Page " },
    metricLabel: "Rankings (Up from Page 5)",
    summary: "Restructured core commercial accounting and tax pages to move competitive metropolitan search terms from page five to page one on Google.",
  },
];

const APART = [
  { title: "100% Accounting & Advisory Focus", body: "We already understand the difference between a Notice to Reader, a Review Engagement, and a corporate tax restructure. You never waste billable hours teaching us what your firm actually sells." },
  { title: "Founder-Led Execution", body: "You work directly with founder Corbin Jensen from day one. The person building your roadmap is the exact same specialist fixing your technical SEO, structuring your service pages, and tracking your leads." },
  { title: "Built for Google and AI Search", body: "Search is no longer just ten blue links. We structure your firm’s website and entity signals so you rank on Google and get recommended inside ChatGPT, Perplexity, and Google AI Overviews." },
  { title: "Month-to-Month Accountability", body: "We do not lock firms into 12-month contracts. You stay because your pipeline is growing, and you retain 100% ownership of your website, content, and analytics from day one." },
];

export const metadata: Metadata = {
  title: { absolute: "About Scale SEO | Accounting SEO Specialists" },
  description:
    "Learn about Scale SEO, a Calgary-based SEO consultancy specializing in accounting firms, CPA practices, and financial services across Canada and Australia.",
  alternates: { canonical: "/about" },
};

const BOOKING_URL = "https://cal.com/corbinjensen-scaleseo/30min";

const principles = [
  {
    "title": "Understand the Business First",
    "body": [
      "Before recommending anything, we want to know how your business operates, which clients you want to reach, and what success actually looks like for you."
    ]
  },
  {
    "title": "Strategy Is Only the Beginning",
    "body": [
      "A good plan means very little if nobody puts it into practice. We take responsibility for the technical improvements, content, and website changes needed to move the work forward."
    ]
  },
  {
    "title": "No Smoke and Mirrors",
    "body": [
      "You’ll know what we’re working on, why it matters, and how things are progressing. We report on meaningful performance, explain what’s working, and are upfront when something needs to change."
    ]
  },
  {
    "title": "Relationships Over Contracts",
    "body": [
      "We work on flexible month-to-month SEO agreements, without unnecessary lock-ins. Your website, content, and business data remain yours.",
      "We believe the work should be the reason you stay."
    ]
  }
];


const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://scaleseo.co/about#webpage",
      url: "https://scaleseo.co/about",
      name: "About Scale SEO",
      description:
        "Learn about Scale SEO, a Calgary-based SEO consultancy specializing in accounting firms, CPA practices, and financial services across Canada and Australia.",
      isPartOf: { "@id": "https://scaleseo.co/#website" },
      about: { "@id": "https://scaleseo.co/#organization" },
      mainEntity: { "@id": "https://scaleseo.co/#organization" },
      publisher: { "@id": "https://scaleseo.co/#organization" },
      breadcrumb: { "@id": "https://scaleseo.co/about#breadcrumb" },
      primaryImageOfPage: { "@id": "https://scaleseo.co/about#primaryimage" },
      image: [
        { "@id": "https://scaleseo.co/about#primaryimage" },
        {
          "@type": "ImageObject",
          url: "https://scaleseo.co/images/corbin-portrait.webp",
          contentUrl: "https://scaleseo.co/images/corbin-portrait.webp",
          width: 2143,
          height: 2560,
          caption: "Corbin Jensen, founder of Scale SEO",
        },
      ],
      inLanguage: "en-CA",
    },
    {
      "@type": "ImageObject",
      "@id": "https://scaleseo.co/about#primaryimage",
      url: "https://scaleseo.co/images/calgary-skyline.webp",
      contentUrl: "https://scaleseo.co/images/calgary-skyline.webp",
      width: 1200,
      height: 900,
      caption: "Calgary skyline, home of Scale SEO",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/about#breadcrumb",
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
          name: "About",
          item: "https://scaleseo.co/about",
        },
      ],
    },
  ],
};

/* === Page — Mamba hero + statement, Bilberrry founder layout ========== */

export default function AboutPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

      {/* Hero — centred title, lead, button, badges */}
      <header className={`${v.white} ${styles.hero}`}>
        <div className={v.wrap}>
          <div className={styles.crumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About" }]} schema={false} />
          </div>
          <h1 className={styles.h1}>About Scale SEO</h1>
          <p className={styles.heroLead}>We&rsquo;re a Calgary-based search consultancy helping CPA practices, tax firms, and bookkeepers attract high-value clients through technical SEO, AI search visibility, and conversion-focused web development across Canada &amp; internationally.</p>
          <div className={styles.heroCta}>
            <Btn href="/results">View Our Client Results</Btn>
          </div>
          <div className={styles.badges}>
            <a href="https://agencies.semrush.com/scale-seo/" target="_blank" rel="noopener noreferrer" aria-label="Semrush Certified Agency Partner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/semrush-agency-partner.svg" alt="Semrush Certified Agency Partner" width={60} height={60} />
            </a>
            <a href="https://clutch.co/profile/scale-seo" target="_blank" rel="noopener noreferrer" aria-label="Scale SEO reviews on Clutch" className={styles.clutch}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/clutch-reviewed.svg" alt="Reviewed on Clutch" width={150} height={29} />
            </a>
          </div>
          <div className={styles.photo}>
            <Image src="/images/calgary-skyline-bw.webp" alt="Black and white panorama of the downtown Calgary skyline above the Bow River valley, home of Scale SEO" fill sizes="(max-width: 1360px) 100vw, 1280px" priority />
          </div>
        </div>
      </header>

      {/* Statement — narrow centred column, rule, two paragraphs */}
      <section className={`${v.white} ${styles.statementSec}`}>
        <div className={`${v.wrap} ${styles.narrow}`}>
          <h2 className={styles.big}>The Story Behind Scale SEO</h2>
          <div className={styles.mambaCols}>
            <div>
              <p>Scale SEO began in 2025 with just an idea and a laptop at a café in Australia.</p>
              <p>When he was 24, Corbin Jensen wanted to start something of his own. He got interested in digital marketing and web development, and saw a chance to create a different kind of agency. He wanted it to be more personal and practical, and to really get involved with the businesses it helped.</p>
              <p>What began as a solo project soon turned into a consultancy working with businesses across Australia and Canada.</p>
              <p>As Corbin moved between the two countries, he kept building his skills in SEO, website development, and digital marketing by working with accounting firms, professional services, and trade businesses.</p>
            </div>
            <div>
              <p>Those first projects were part of the business&rsquo;s early days. Working with so many different industries made it clear that good marketing isn&rsquo;t about using the same approach for everyone. It&rsquo;s about understanding each business, what it does, and the value it offers to the people who need it.</p>
              <p>Over time, we started to focus more on accounting firms. Working with companies like Jensen CPA in Calgary and Empire Accountants in Brisbane gave us real insight into the marketing challenges that accounting and financial services firms face.</p>
              <p>Today, Scale SEO remains an independent consultancy based in Calgary, and we work with clients across Canada and internationally.</p>
              <p>We&rsquo;ve grown since those early days, but our approach hasn&rsquo;t changed much: stay involved, do good work, and build real relationships with the businesses we help.</p>
            </div>
          </div>
          <Btn href="/contact">I&rsquo;m ready to be impressed</Btn>
        </div>
      </section>

      {/* What sets us apart — Mamba about page: logo marquee, corner mark +
          large heading, then ruled label/answer rows on navy */}
      <section className={`${v.navy} ${styles.apartSec}`} data-nav="dark">
        <div className={styles.marquee} aria-label="Selected clients">
          <div className={styles.track}>
            {[0, 1, 2, 3].map((n) => LOGOS.map((l) => (
              <div key={`${n}${l.src}`} className={styles.logoCell} aria-hidden={n > 0 || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={n ? "" : l.alt} style={{ height: l.h }} />
              </div>
            )))}
          </div>
        </div>
        <div className={v.wrap}>
          <svg className={styles.apartMark} viewBox="0 0 366 366" fill="none" stroke="#0099FF" aria-hidden="true">
            <circle cx="183" cy="183" r="164" strokeWidth="44" />
            <path d="M101 139 H224.5 V262" strokeWidth="46" />
          </svg>
          <h2 className={styles.apartH2}>What Sets Our Work Apart</h2>
          <div className={styles.apartRows}>
            {APART.map((x) => (
              <div key={x.title} className={styles.apartRow}>
                <h3 className={styles.apartTitle}>{x.title}</h3>
                <p>{x.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder — Bilberrry: side label, title, two-column text, signature, profile card */}
      <section className={`${v.white} ${v.sec}`}>
        <div className={v.wrap}>
          <div className={styles.labelled}>
            <span className={styles.sideLabel}>The founder</span>
            <div>
              <h2 className={v.h2}>Meet Corbin Jensen</h2>
              <p className={styles.role}><em>Founder &amp; Principal SEO Strategist</em></p>
              <div className={styles.founderGrid}>
                <div className={styles.founderText}>
                  <p className={v.p}>Corbin Jensen founded Scale SEO in Calgary with a straightforward standard: accounting firms deserve senior-level search execution without agency runaround.</p>
                  <p className={v.p}>His background spans technical SEO, custom web development, content architecture, and paid search&mdash;working directly with accounting and advisory practices across Canada and internationally to turn underperforming websites into reliable client acquisition channels.</p>
                  <blockquote className={v.quote}>
                    <p>&ldquo;Accounting partners are analytical by nature. They do not want marketing jargon or vague promises&mdash;they want a clear plan, clean execution, and a measurable return on their investment. That is how we run every single engagement.&rdquo;</p>
                  </blockquote>
                  <div className={styles.sign}>
                    <Signature className={styles.signature} />
                    <span className={v.small}><strong>Corbin Jensen</strong><br />Founder &amp; Principal SEO Strategist</span>
                  </div>
                </div>
                <figure className={styles.card}>
                  <div className={styles.cardImg}>
                    <Image src="/images/corbin-portrait.webp" alt="Corbin Jensen, founder and principal SEO strategist at Scale SEO" fill sizes="(max-width: 900px) 90vw, 360px" />
                  </div>
                  <figcaption>
                    <span className={v.small}>Founder &amp; Principal SEO Strategist</span>
                    <strong>Corbin Jensen</strong>
                  </figcaption>
                  <div className={styles.cardBtns}>
                    <Btn href="https://www.linkedin.com/in/corbin-jensen-seo/" external tone="navy">Connect on LinkedIn</Btn>
                    <Link href="/corbin-jensen" className={styles.linkedin}>Read Full Bio</Link>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cases
        cases={CASES}
        title="Real Firms. Measurable Growth."
        lead="We measure success by qualified enquiries and signed retainers, not vanity impressions."
        button="Explore Full Case Studies"
      />

      {/* How we work — Mamba mark above heading, four cards on grey */}
      <section className={`${v.grey} ${v.sec}`}>
        <div className={v.wrap}>
          <div className={v.head}>
            <div>
              <Eyebrow>Our principles</Eyebrow>
              <h2 className={v.h2}>How We Work</h2>
            </div>
            <p className={v.p}>Good work doesn&rsquo;t need to be complicated. These are the principles behind every Scale SEO engagement.</p>
          </div>
          <ol className={`${v.cards} ${v.cols4}`}>
            {principles.map((p, i) => (
              <li key={p.title} className={v.card}>
                <span className={v.cardNum}>0{i + 1}</span>
                <h3 className={v.h3}>{p.title}</h3>
                {p.body.map((b) => <p key={b} className={v.p}>{b}</p>)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={`${v.white} ${v.ctaSec}`} style={{ paddingTop: 40 }}>
        <div className={v.wrap}>
          <div className={v.ctaBox} data-nav="dark">
            <h2 className={v.h2}>Good Work Starts With a Conversation.</h2>
            <p className={v.p}>We&rsquo;re selective about the businesses we work with because every engagement deserves proper attention.</p>
            <p className={v.p}>If you&rsquo;re an accounting firm or professional service business looking for a more involved, thoughtful approach to search, we&rsquo;d be glad to hear about your plans.</p>
            <Btn href={BOOKING_URL} external>Book a Consultation</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
