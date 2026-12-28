import type { Metadata } from "next";
import { withShare } from "../../lib/share";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import Signature from "../components/Signature";
import { Cases, type Case } from "../sections/v3/Cases";
import v from "../sections/v3/v3.module.css";
import { Btn, Corner as VCorner } from "../sections/v3/ui";
import styles from "./bio.module.css";
import about from "../about/page.module.css";

export const metadata: Metadata = withShare({
  title: "Corbin Jensen | Founder & Lead Specialist, Scale SEO",
  description:
    "Corbin Jensen is an independent organic search specialist and founder of Scale SEO, based in Calgary, Alberta — engineering technical search architectures for accounting practices, B2B companies, and professional services across Canada.",
  alternates: { canonical: "/corbin-jensen" },
});

const BOOKING_URL = "https://cal.com/corbinjensen-scaleseo/30min";
const LINKEDIN_URL = "https://www.linkedin.com/in/corbin-jensen-seo/";

const expertise: [string, string][] = [
  ["Technical SEO", "Website crawling and indexing, site architecture, internal linking, structured data, redirects, canonicalization, and technical performance analysis."],
  ["SEO & Content Strategy", "Commercial keyword research, competitor analysis, search intent, service-page development, and the creation of educational resources informed by industry expertise."],
  ["Local & National SEO", "Google Business Profile optimization, geographic ranking analysis, local search strategies, and organic search development for businesses operating across multiple markets."],
  ["Website Design & Development", "Website planning, custom development, content management, and search-friendly website architecture, including experience with Webflow, WordPress, and custom-coded Next.js websites."],
  ["AI Search Optimization", "Research into how businesses appear across AI-powered search experiences, including AI visibility analysis, business information consistency, content development, and measurement through Google Search Console."],
  ["Google Ads Management", "Paid search campaign development, commercial keyword targeting, conversion tracking, advertising budget management, and ongoing campaign optimization."],
];

const work: Case[] = [
  {
    href: "/results/jensen-cpa",
    client: "Jensen CPA \u00b7 Calgary, Canada",
    services: "SEO / Website Development / Content Strategy",
    image: "/images/jensen-cpa-cover.webp",
    metric: { to: 395, prefix: "+", suffix: "%" },
    metricLabel: "Google Search Impressions",
    metricNote: "+205% organic clicks over the same comparison",
    summary: "Website redevelopment and SEO for a Calgary accounting firm, including technical improvements, service-page optimization, and content strategy. Comparing the first and latest 30-day periods (June\u2013November 2026), Google Search impressions increased by 395% and organic clicks increased by 205%.",
  },
  {
    href: "/results/empire-accountants",
    client: "Empire Accountants \u00b7 Brisbane, Australia",
    services: "SEO / Technical SEO / Structured Data",
    image: "/images/empire-accountants-cover.webp",
    metric: { from: 5, to: 1, prefix: "Page " },
    metricLabel: "Rankings (Up from Page 5)",
    summary: "Ongoing SEO and website improvements for an accounting and advisory firm, including service-page development, industry content, structured data, and technical optimization.",
  },
  {
    href: "/results/msv-plumbing-services",
    client: "MSV Plumbing Services \u00b7 Brisbane, Australia",
    services: "Website Development / Local SEO",
    image: "/images/msv-plumbing-cover.webp",
    metric: { from: 0, to: 100, prefix: "~" },
    metricLabel: "Pages Built",
    summary: "Website development and local SEO for a plumbing business, including a website of approximately 100 pages covering plumbing services and locations across Brisbane.",
  },
];

const articles = [
  {
    title: "How Much Does SEO Cost in Canada? 2026 Pricing Guide",
    body: "A practical guide to SEO pricing, monthly services, standalone audits, and the factors that affect costs.",
    href: "/blog/seo-cost-canada",
  },
  {
    title: "How Long Does SEO Take? A Realistic Timeline for Canadian Businesses",
    body: "An overview of realistic SEO timelines and the factors that influence organic search growth.",
    href: "/blog/how-long-does-seo-take",
  },
  {
    title: "How Accounting Firms Can Rank on Google in Canada",
    body: "A guide to service-page SEO, local search, website content, and technical improvements for Canadian accounting firms.",
    href: "/blog/how-accounting-firms-rank-on-google-in-canada",
  },
];


const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://scaleseo.co/corbin-jensen#profilepage",
      url: "https://scaleseo.co/corbin-jensen",
      name: "Corbin Jensen | Founder & SEO Specialist at Scale SEO",
      description: "Corbin Jensen is the founder and SEO specialist behind Scale SEO, working with professional service and B2B businesses across technical SEO, content strategy, local SEO and website optimization.",
      isPartOf: {
        "@id": "https://scaleseo.co/#website"
      },
      mainEntity: {
        "@id": "https://scaleseo.co/corbin-jensen#person"
      },
      breadcrumb: {
        "@id": "https://scaleseo.co/corbin-jensen#breadcrumb"
      },
      inLanguage: "en-CA"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/corbin-jensen#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://scaleseo.co/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://scaleseo.co/about"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Corbin Jensen",
          item: "https://scaleseo.co/corbin-jensen"
        }
      ]
    }
  ]
};

export default function CorbinJensenPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />

      {/* Hero — Bilberrry: side label, name, two-column intro, signature */}
      {/* Hero — same design as the About page founder section (navy) */}
      <header className={`${v.navy} ${v.sec} ${about.founderDark} ${styles.navyHero}`} data-nav="dark">
        <div className={v.wrap}>
          <div className={styles.heroCrumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Corbin Jensen" }]} schema={false} />
          </div>
          <div className={about.labelled}>
            <span className={about.sideLabel}>Founder Biography</span>
            <div>
              <h1 className={v.h2}>Corbin Jensen</h1>
              <p className={about.role}><em>Founder &amp; Principal SEO Strategist at Scale SEO</em></p>
              <div className={about.founderGrid}>
                <div className={about.founderText}>
                  <p className={v.p}>Corbin Jensen is a Canadian SEO strategist and founder of <Link href="/" className={v.inlineLink} style={{ color: "#FEFEFE" }}>Scale SEO</Link>, an independent digital marketing consultancy based in Calgary, Alberta.</p>
                  <p className={v.p}>He specializes in SEO, website development, and digital marketing for accounting firms, professional service providers, and established businesses.</p>
                  <p className={v.p}>He works across Canadian and Australian markets, combining technical SEO, commercial search strategy, and website development.</p>
                  <blockquote className={v.quote}>
                    <p>&ldquo;I believe good SEO starts with understanding the business, not simply creating a list of keywords.&rdquo;</p>
                  </blockquote>
                  <div className={about.sign}>
                    <Signature className={about.signature} />
                  </div>
                </div>
                <figure className={about.card}>
                  <div className={about.cardImg}>
                    <Image src="/images/corbin-portrait.webp" alt="Corbin Jensen, founder and Principal SEO Strategist at Scale SEO" fill priority sizes="(max-width: 900px) 90vw, 360px" />
                  </div>
                  <figcaption>
                    <span className={v.small}>Founder &amp; Principal SEO Strategist</span>
                    <strong>Corbin Jensen</strong>
                  </figcaption>
                  <div className={about.cardBtns}>
                    <Btn href="/contact" tone="light">Contact Corbin</Btn>
                    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={about.linkedinIcon} aria-label="Corbin Jensen on LinkedIn">
                      <svg viewBox="119 33 603 603" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M 632.4375 546.792969 L 543.25 546.792969 L 543.25 407.074219 C 543.25 373.769531 542.652344 330.867188 496.867188 330.867188 C 451.082031 330.867188 443.304688 367.183594 443.304688 404.660156 L 443.304688 546.792969 L 354.117188 546.792969 L 354.117188 259.460938 L 439.753906 259.460938 L 439.753906 298.726562 L 440.949219 298.726562 C 458.40625 268.859375 490.878906 251.027344 525.421875 252.308594 C 615.832031 252.308594 632.492188 311.789062 632.492188 389.15625 L 632.492188 546.792969 Z M 253.433594 220.195312 C 224.847656 220.195312 201.65625 197.027344 201.65625 168.4375 C 201.65625 139.84375 224.820312 116.648438 253.402344 116.648438 C 281.988281 116.648438 305.179688 139.816406 305.179688 168.40625 C 305.179688 197 282.015625 220.195312 253.433594 220.195312 M 298.054688 546.792969 L 208.753906 546.792969 L 208.753906 259.460938 L 298.054688 259.460938 Z M 676.917969 33.773438 L 163.933594 33.773438 C 139.691406 33.515625 119.792969 52.9375 119.507812 77.183594 L 119.507812 592.417969 C 119.792969 616.695312 139.664062 636.113281 163.933594 635.859375 L 676.917969 635.859375 C 701.214844 636.171875 721.171875 616.722656 721.511719 592.417969 L 721.511719 77.15625 C 721.171875 52.851562 701.214844 33.429688 676.917969 33.742188" /></svg>
                    </a>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Background */}
      <section className={styles.sec}>
        <div className={styles.side}><span className={styles.sideLabel}>Background</span></div>
        <div className={styles.col}>
          <h2 className={styles.h2}>Professional Background &amp; Experience</h2>
          <p>Originally from Calgary, Alberta, Corbin began his career in search marketing while living in Australia.</p>
          <p>His initial clients were Australian businesses seeking greater visibility on Google and more website enquiries. Collaborating directly with business owners provided hands-on experience in website development, local search optimization, content strategy, and the commercial aspects of online business growth.</p>
          <p>In 2025, Corbin founded Scale SEO in Calgary and continued serving clients in Australia.</p>
          <p>As his client base grew in both countries, Corbin developed a strong interest in how accounting firms and professional service businesses attract new clients.</p>
          <p>Collaborating with Canadian CPA practices and Australian accounting firms exposed him to diverse markets, industry terminology, and client acquisition challenges. This experience informed his approach to creating tailored search strategies for each firm&rsquo;s unique services and client relationships.</p>
          <p>Today, Corbin manages SEO campaigns for businesses across Canada and Australia, with a primary focus on accounting, financial advisory, and professional services.</p>
          <Link href="/about" className={v.textLink}>Learn More About Scale SEO <VCorner /></Link>
        </div>
      </section>

      {/* Expertise — ruled numbered rows */}
      <section className={styles.sec}>
        <div className={styles.side}><span className={styles.sideLabel}>Professional Expertise</span></div>
        <div>
          <h2 className={styles.h2}>Areas of Expertise</h2>
          <p className={styles.lead}>Corbin&rsquo;s experience covers the technical and commercial disciplines involved in building and growing business websites.</p>
          <ol className={styles.rows}>
            {expertise.map(([title, body], i) => (
              <li key={title}>
                <span className={styles.num}>/ 0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach — navy, in Corbin's words, signed */}
      <section className={`${v.navy} ${styles.navy}`} data-nav="dark">
        <div className={styles.inner}>
          <div className={styles.side}><span className={styles.sideLabel}>In Corbin&rsquo;s words</span></div>
          <div>
            <h2 className={styles.h2}>My Approach to SEO</h2>
            <div className={styles.cols}>
              <div className={styles.col}>
                <p className={styles.lead}>I believe good SEO starts with understanding the business, not simply creating a list of keywords.</p>
                <p>Before making changes, I look at which services matter most, how potential customers search for them, and where the website has opportunities to improve.</p>
              </div>
              <div className={styles.col}>
                <p>Sometimes that means developing new service pages or content. Other times, it means improving existing pages, fixing technical problems, or making the website easier to navigate.</p>
                <p>I prefer working directly on client websites rather than producing recommendations that never get implemented.</p>
                <p>The goal is to improve visibility for searches that are relevant to the business and create more opportunities for qualified enquiries.</p>
                <div className={styles.sign}>
                  <span className={styles.signName}>Corbin Jensen</span>
                  <span className={styles.signRole}>Founder, Scale SEO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client work */}
      <Cases
        cases={work}
        eyebrow="Selected client work"
        title="Selected Client Work"
        lead="Corbin has worked on SEO and website development projects for businesses across Canada and Australia."
        button="View All Client Projects"
      />

      {/* Articles — Bilberrry related list */}
      <section className={styles.sec}>
        <div className={styles.side}><span className={styles.sideLabel}>Articles</span></div>
        <div>
          <h2 className={styles.h2}>Articles by Corbin Jensen</h2>
          <p className={styles.lead}>Corbin writes about SEO strategy, technical SEO, search visibility, and the practical application of organic search for Canadian businesses.</p>
          <p className={styles.muted}>His articles draw on industry research, Google documentation, search performance data, and firsthand experience working on client websites.</p>
          <ul className={styles.articles}>
            {articles.map((a) => (
              <li key={a.href}>
                <Link href={a.href}>
                  <strong>{a.title} <VCorner /></strong>
                  <span>{a.body}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.btns}><Btn href="/blog" tone="navy">View All SEO Articles</Btn></div>
        </div>
      </section>

      <section className={`${v.white} ${v.ctaSec}`}>
        <div className={v.wrap}>
          <div className={v.ctaBox} data-nav="dark">
            <h2 className={v.h2}>Work Directly With Corbin</h2>
            <p className={v.p}>As the founder of Scale SEO, Corbin works directly with clients on SEO strategy, technical improvements, website development, and ongoing search performance. If you&rsquo;re considering SEO for your business, you can discuss your website, goals, and opportunities directly with him.</p>
            <Btn href={BOOKING_URL} external>Book an SEO Consultation</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
