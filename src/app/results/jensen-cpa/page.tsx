import type { Metadata } from "next";
import { withShare } from "../../../lib/share";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../../components/Breadcrumbs";
import v from "../../sections/v3/v3.module.css";
import { Btn } from "../../sections/v3/ui";
import styles from "../cs.module.css";

export const metadata: Metadata = withShare({
  title: { absolute: "Jensen CPA Case Study: 395% SEO Visibility Growth | Scale SEO" },
  description:
    "See how Scale SEO rebuilt Jensen CPA's website, added approximately 25 pages, and increased Google Search impressions by 395% and organic clicks by 205%.",
  alternates: { canonical: "/results/jensen-cpa" },
}, { image: { url: "/images/share/jensen-cpa-cover.jpg", width: 1200, height: 630 } });

const CLIENT_URL = "https://www.jensencpa.ca/";

const toc = [
  ["overview", "Overview"],
  ["challenge", "The Challenge"],
  ["strategy", "The Strategy & Implementation"],
  ["results", "The Results"],
  ["ai-search-performance", "AI Search Visibility & Performance"],
  ["different", "What Made This Campaign Different?"],
  ["by", "Strategy & Implementation by Corbin Jensen"],
];

const caseStudyJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/results/jensen-cpa#webpage",
      url: "https://scaleseo.co/results/jensen-cpa",
      name: "Jensen CPA SEO Case Study | Scale SEO",
      description: "See how website redevelopment, SEO, content strategy and Google Ads helped Jensen CPA significantly increase organic search visibility in Calgary.",
      isPartOf: {
        "@id": "https://scaleseo.co/#website"
      },
      publisher: {
        "@id": "https://scaleseo.co/#organization"
      },
      mainEntity: {
        "@id": "https://scaleseo.co/results/jensen-cpa#case-study"
      },
      breadcrumb: {
        "@id": "https://scaleseo.co/results/jensen-cpa#breadcrumb"
      },
      inLanguage: "en-CA"
    },
    {
      "@type": "Article",
      "@id": "https://scaleseo.co/results/jensen-cpa#case-study",
      url: "https://scaleseo.co/results/jensen-cpa",
      headline: "Jensen CPA SEO Case Study",
      description: "How website redevelopment, approximately 25 new pages, ongoing SEO, accounting content and Google Ads helped a Calgary CPA firm increase Google Search impressions by 395% and organic clicks by 205% (first vs. latest 30-day period, June\u2013November 2026).",
      mainEntityOfPage: {
        "@id": "https://scaleseo.co/results/jensen-cpa#webpage"
      },
      author: {
        "@id": "https://scaleseo.co/corbin-jensen#person"
      },
      publisher: {
        "@id": "https://scaleseo.co/#organization"
      },
      about: {
        "@type": "Organization",
        name: "Jensen CPA",
        url: CLIENT_URL
      },
      articleSection: "SEO Case Studies",
      keywords: [
        "accounting firm SEO",
        "CPA SEO",
        "SEO for accountants",
        "Calgary accounting SEO",
        "professional services SEO",
        "SEO case study"
      ],
      inLanguage: "en-CA"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/results/jensen-cpa#breadcrumb",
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
          name: "Results",
          item: "https://scaleseo.co/results"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Jensen CPA",
          item: "https://scaleseo.co/results/jensen-cpa"
        }
      ]
    }
  ]
};

const Corner = () => (
  <svg className={styles.corner} viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1 1.5h7.5V9" /></svg>
);

export default function JensenCpaCaseStudy() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }} />

      <header className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.crumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Results", href: "/results" }, { name: "Jensen CPA" }]} schema={false} />
          </div>
          <Link href="/results" className={styles.back}>&larr; Back to Results</Link>
        </div>
        <div className={styles.heroRight}>
          <h1 className={styles.title}>Jensen CPA SEO Case Study</h1>
          <p className={styles.summary}>
            <strong>From a basic website with little search visibility to an established online presence generating more organic traffic for a Calgary accounting firm.</strong>
          </p>
          <div className={styles.tags}>
            {["Website Redevelopment", "SEO", "Content Strategy", "Technical SEO", "Google Ads"].map((x) => <span key={x}>{x}</span>)}
          </div>
          <a href={CLIENT_URL} target="_blank" rel="nofollow noopener noreferrer" className={styles.visit}>
            <Corner />
            <span>Visit Jensen CPA</span>
          </a>
        </div>
      </header>

      <div className={styles.band}>
        <Image src="/images/jensen-cpa-cover.webp" alt="The Jensen CPA team in Calgary, an accounting firm Scale SEO works with" width={2000} height={1083} priority sizes="(max-width: 1360px) 100vw, 1280px" />
      </div>

      <div className={styles.layout}>
        <aside className={styles.side}>
          <span className={styles.sideLabel}>On this page</span>
          <ol className={styles.toc}>
            {toc.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
          </ol>
          <div className={styles.sideCta}>
            <p>Want results like this for your firm?</p>
            <Btn href="https://cal.com/corbinjensen-scaleseo/30min" external>Speak to an Expert</Btn>
          </div>
        </aside>

        <article className={styles.body}>
          <section className={styles.highlights} aria-label="Results at a glance">
            <h3 className={styles.hlLabel}>Results at a Glance</h3>
            <div className={`${styles.stats} ${styles.stats2}`}>
              <div className={styles.stat}><span className={styles.statValue}>+395%</span><span className={styles.statLabel}>Google Search impressions</span></div>
              <div className={styles.stat}><span className={styles.statValue}>+205%</span><span className={styles.statLabel}>Organic search clicks</span></div>
              <div className={styles.stat}><span className={styles.statValue}>~25 pages</span><span className={styles.statLabel}>Added through website redevelopment and ongoing SEO</span></div>
              <div className={styles.stat}><span className={styles.statValue}>+4,594%</span><span className={styles.statLabel}>Google AI Search Impressions</span><span className={styles.statNote}>First vs. latest 30-day reporting periods, June&ndash;December 2026.</span></div>
            </div>
            <p className={styles.hlNote}><em>Search performance compares the first and latest 30-day periods in Google Search Console, June&ndash;November 2026.</em></p>
          </section>

          <h2 id="overview">Overview</h2>
          <p>Jensen CPA is an established Chartered Professional Accounting firm in Calgary, Alberta, offering corporate tax, bookkeeping, personal tax, and fractional CFO services.</p>
          <p>When we began working together, the firm had an experienced accounting team and an established client base, but its website was holding back its online presence.</p>
          <p>The original site was built from a basic template, with limited content, few dedicated service pages, and very little organic search traffic.</p>
          <p>Our goal was to change that.</p>
          <p>We set out to build a professional website that reflected the firm&rsquo;s expertise, made its services easier to find, and created a stronger source of enquiries through Google.</p>
          <figure className={styles.figure}>
            <Image src="/images/jensen-cpa-website.webp" alt="Jensen CPA website homepage after the redevelopment" width={2000} height={1145} sizes="(max-width: 900px) 100vw, 800px" />
            <figcaption>The redeveloped Jensen CPA website.</figcaption>
          </figure>

          <h2 id="challenge">The Challenge</h2>
          <p>Jensen CPA had the expertise to serve more business clients, but its website wasn&rsquo;t helping prospective clients discover that expertise.</p>
          <p>Several issues needed attention:</p>
          <ul>
            <li><strong>Limited website content:</strong> Important accounting services lacked detailed, dedicated pages.</li>
            <li><strong>Weak search visibility:</strong> The website had little presence for relevant accounting searches in Calgary.</li>
            <li><strong>Limited supporting resources:</strong> There were few articles answering common tax and business questions.</li>
            <li><strong>Website presentation:</strong> The existing design and structure didn&rsquo;t fully reflect the firm&rsquo;s professional services.</li>
          </ul>
          <p>The opportunity was not simply to improve an existing website.</p>
          <p>It was to build a stronger digital foundation for the business.</p>

          <h2 id="strategy">The Strategy &amp; Implementation</h2>
          <h3><span className={styles.num}>01</span>Complete Website Redevelopment</h3>
          <p>We replaced the original template website with a redesigned, expanded website built around Jensen CPA&rsquo;s services and target clients.</p>
          <p>The redevelopment included clearer navigation, improved page layouts, dedicated service pages, and a more professional presentation of the firm&rsquo;s team and expertise.</p>
          <p>Search visibility was considered throughout the build, from the website structure to the content of individual pages.</p>

          <h3><span className={styles.num}>02</span>Expanding the Website by Approximately 25 Pages</h3>
          <p>Since the start of the engagement, we&rsquo;ve added approximately 25 pages covering accounting services, business clients, and educational topics.</p>
          <p>Core service areas include:</p>
          <ul>
            <li>Corporate tax and year-end filing</li>
            <li>Monthly bookkeeping</li>
            <li>Fractional CFO and controller services</li>
            <li>Personal tax</li>
            <li>Accounting for businesses and professionals</li>
          </ul>
          <p>One important decision was giving corporate tax, bookkeeping, and fractional CFO services their own pages.</p>
          <p>These services attract different types of clients, with different questions and needs. By separating them, we could explain each service in greater detail and connect it to relevant accounting resources.</p>
          <p>This also meant the homepage no longer had to explain every part of the firm&rsquo;s work.</p>
          <p>Rather than expecting the homepage to rank for every service, we created dedicated pages that answer specific client questions and target relevant searches.</p>
          <p>This gave Jensen CPA a broader foundation for reaching prospective clients through Google.</p>
          <figure className={styles.figure}>
            <Image src="/images/jensen-cpa-bookkeeping-service-page.webp" alt="Jensen CPA monthly bookkeeping services page" width={2000} height={1250} sizes="(max-width: 900px) 100vw, 800px" />
            <figcaption>Example of a dedicated accounting service page developed for Jensen CPA.</figcaption>
          </figure>

          <h3><span className={styles.num}>03</span>Accounting Content Strategy</h3>
          <p>We developed articles around the tax and accounting questions Alberta business owners regularly search for.</p>
          <p>Topics have included corporate tax deadlines, shareholder loans, capital cost allowance, salary versus dividends, and Section 85 rollovers.</p>
          <p>Each article is designed to provide useful information while connecting readers to the firm&rsquo;s relevant accounting services.</p>
          <p>This work has helped extend Jensen CPA&rsquo;s visibility beyond searches for the firm&rsquo;s name.</p>

          <h3><span className={styles.num}>04</span>Technical SEO &amp; Website Improvements</h3>
          <p>Alongside the new content, we improved the website&rsquo;s technical foundations.</p>
          <p>Work included website architecture, internal linking, metadata, structured data, breadcrumbs, and search indexing improvements.</p>
          <p>We also strengthened the connections between service pages, articles, and professional profiles to help visitors navigate the website and understand the firm&rsquo;s expertise.</p>
          <p>Google Search Console data continues to guide content updates and ongoing optimization.</p>

          <h3><span className={styles.num}>05</span>Google Ads for Early Enquiries</h3>
          <p>Organic SEO takes time to develop, so we also managed targeted Google Ads campaigns to reach prospective clients searching for accounting services.</p>
          <p>Paid search provided an additional source of enquiries while the website&rsquo;s organic visibility grew.</p>
          <p>By managing both channels, we could align advertising with the firm&rsquo;s service pages and wider search strategy.</p>

          <h2 id="results">The Results</h2>
          <p>The website redevelopment and ongoing SEO campaign have been followed by significant growth in Jensen CPA&rsquo;s organic search visibility.</p>
          <h3>+395% Google Search Impressions</h3>
          <p>Impressions increased from 6,415 to 31,785 when comparing the first and most recent 30-day reporting periods.</p>
          <p>This represents almost five times as many appearances in Google Search results.</p>
          <h3>+205% Organic Search Clicks</h3>
          <p>Organic clicks increased from 77 to 235 over the same periods.</p>
          <p>The firm now receives more than three times as many clicks from Google Search as it did during the initial comparison period.</p>
          <table className={styles.table}>
            <thead><tr><th>Metric</th><th className={styles.num2}>First 30 Days</th><th className={styles.num2}>Latest 30 Days</th></tr></thead>
            <tbody>
              <tr><td>Search impressions</td><td className={styles.num2}>6,415</td><td className={styles.num2}>31,785</td></tr>
              <tr><td>Organic clicks</td><td className={styles.num2}>77</td><td className={styles.num2}>235</td></tr>
              <tr><td>Average daily impressions</td><td className={styles.num2}>214</td><td className={styles.num2}>1,060</td></tr>
              <tr><td>Average daily clicks</td><td className={styles.num2}>2.6</td><td className={styles.num2}>7.8</td></tr>
            </tbody>
          </table>
          <p className={styles.note}><em>Source: Google Search Console, June 23&ndash;July 22 compared with October 19&ndash;November 17, 2026. Results reflect organic Google Search performance, not paid advertising.</em></p>
          <figure className={styles.figure}>
            <Image src="/images/jensen-cpa-google-search-console-performance-2026.webp" alt="Google Search Console performance report for jensencpa.ca showing 790 clicks and 93.3K impressions over six months, with impressions rising steadily from June to November 2026" width={2000} height={938} sizes="(max-width: 900px) 100vw, 800px" />
            <figcaption>Google Search Console performance for Jensen CPA, June&ndash;November 2026.</figcaption>
          </figure>

          <h3>Visibility Beyond the Homepage</h3>
          <p>The growth has also extended to the firm&rsquo;s accounting services and educational content.</p>
          <p>Across the six-month GSC export:</p>
          <ul>
            <li><strong>Corporate Tax Services:</strong> 4,501 search impressions.</li>
            <li><strong>Fractional CFO Services:</strong> 3,250 search impressions.</li>
            <li><strong>Passive Income Trap article:</strong> 9,988 impressions.</li>
            <li><strong>Section 85 Rollover article:</strong> 4,506 impressions.</li>
          </ul>
          <p>These results show how dedicated service pages and relevant accounting content can expand a firm&rsquo;s search presence beyond its homepage.</p>
          <p>They also provide a foundation for continuing to attract prospective clients researching specific accounting needs.</p>

          <h2 id="ai-search-performance">AI Search Visibility &amp; Performance</h2>
          <p>As Jensen CPA&rsquo;s website expanded, its visibility across Google AI Overviews and AI Mode grew considerably.</p>
          <p>Our content strategy focused on the questions incorporated business owners ask about Canadian corporate tax, shareholder compensation, business structures, and tax planning.</p>
          <p>Many of these resources have since appeared in Google&rsquo;s AI-generated search experiences.</p>
          <h3>+4,594% AI Search Impressions</h3>
          <p>Impressions increased from 208 to 9,764 when comparing the first and latest 30-day reporting periods.</p>
          <h3>+1,800% AI Search Clicks</h3>
          <p>Website clicks from Google&rsquo;s AI search features increased from 4 to 76 over the same periods.</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th scope="col">Metric</th><th scope="col" className={styles.num2}>First 30 Days</th><th scope="col" className={styles.num2}>Latest 30 Days</th></tr></thead>
              <tbody>
                <tr><th scope="row">AI search impressions</th><td className={styles.num2}>208</td><td className={styles.num2}>9,764</td></tr>
                <tr><th scope="row">AI search clicks</th><td className={styles.num2}>4</td><td className={styles.num2}>76</td></tr>
              </tbody>
            </table>
          </div>
          <p className={styles.note}><em>Source: Google Search Console &mdash; Generative AI Performance, June 23&ndash;July 22 compared with November 21&ndash;December 20, 2026.</em></p>
          <figure className={styles.figure}>
            <Image src="/images/jensen-cpa-ai-search-performance.webp" alt="Google Search Console Generative AI features report for jensencpa.ca showing 202 clicks and 24.6K impressions over six months, with AI search impressions rising from June to December 2026" width={2000} height={768} sizes="(max-width: 900px) 100vw, 800px" />
            <figcaption>Google AI search performance for Jensen CPA, June&ndash;December 2026.</figcaption>
          </figure>
          <h3>Which Content Performed Best?</h3>
          <p>Across the full reporting period, Jensen CPA recorded 24,550 AI search impressions and 202 website clicks.</p>
          <p>Several specialist tax articles contributed to this visibility.</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th scope="col">Educational Resource</th><th scope="col" className={styles.num2}>AI Search Impressions</th></tr></thead>
              <tbody>
                <tr><th scope="row">The Passive Investment Income Trap</th><td className={styles.num2}>3,764</td></tr>
                <tr><th scope="row">Corporate Tax Rates in Alberta</th><td className={styles.num2}>3,723</td></tr>
                <tr><th scope="row">Section 85 Rollovers in Alberta</th><td className={styles.num2}>2,699</td></tr>
                <tr><th scope="row">Sole Proprietorship vs. Corporation</th><td className={styles.num2}>2,400</td></tr>
                <tr><th scope="row">Small Business Tax Deductions</th><td className={styles.num2}>1,923</td></tr>
              </tbody>
            </table>
          </div>
          <p>These results illustrate how developing detailed, industry-specific resources can extend a firm&rsquo;s visibility into AI-powered search.</p>
          <p><Link href="/services/geo">AI search optimization</Link> remains part of Jensen CPA&rsquo;s ongoing SEO strategy, alongside technical improvements, commercial page development, and educational content.</p>
          <p className={styles.note}><em>Full reporting period: June 23&ndash;December 20, 2026.</em></p>

          <figure className={styles.review}>
            <svg className={styles.reviewMark} viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V21C0 9.6 6.4 2.4 18 0l2 5.4C13.4 7.6 10.4 11.6 10 17h9v19H0zm28 0V21C28 9.6 34.4 2.4 46 0l2 5.4C41.4 7.6 38.4 11.6 38 17h9v19H28z" fill="currentColor" /></svg>
            <blockquote>
              <p>Corbin has done an amazing job for our business in a short period of time. His SEO skills are second to none and have resulted in our rankings climbing steadily month over month with quality leads. Would highly recommend!</p>
            </blockquote>
            <figcaption className={styles.reviewBy}>
              <span className={styles.reviewName}><strong>Kevin</strong>Jensen CPA, Calgary</span>
              <a href="https://maps.app.goo.gl/FYWSaQ3p81VFnNcc7" target="_blank" rel="noopener noreferrer" className={styles.reviewSource}>
                <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.2z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46z"/><path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.7-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2 20.4 2 24s1 7 2.5 10l7.3-5.7z"/><path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-9 12.2-9z"/></svg>
                Verified Google review
              </a>
            </figcaption>
          </figure>

          <h2 id="different">What Made This Campaign Different?</h2>
          <p>The biggest improvement wasn&rsquo;t a single keyword or technical fix.</p>
          <p>It was rebuilding the website around Jensen CPA&rsquo;s actual business.</p>
          <p>Instead of relying on a small collection of general pages, we created a more complete website that connects accounting services, professional expertise, and useful content.</p>
          <p>Google Ads supported early client acquisition while the organic campaign developed.</p>
          <p>The result is a more professional website with broader search visibility, more organic clicks, and a stronger foundation for long-term growth.</p>
        </article>
      </div>

      <section className={styles.founder} id="by">
        <h2>Strategy &amp; Implementation by Corbin Jensen</h2>
        <div className={styles.founderBody}>
          <p>This engagement is led by <Link href="/corbin-jensen">Corbin Jensen</Link>, founder of Scale SEO.</p>
          <p>The work has covered website redevelopment, SEO strategy, technical implementation, service-page expansion, content development, structured data, Google Ads, and ongoing performance analysis.</p>
          <p>Jensen CPA is an example of our approach to accounting SEO: understanding the firm&rsquo;s business first, then building a website and search strategy around the services and clients it wants to attract.</p>
          <div className={styles.founderLinks}>
            <Link href="/industries/accounting-firms" className={styles.linkGrey}><Corner /><span>Explore SEO for Accounting Firms</span></Link>
            <Link href="/services/seo" className={styles.linkBlue}><Corner /><span>Explore Monthly SEO Services</span></Link>
          </div>
        </div>
      </section>

      <section className={`${v.white} ${v.ctaSec}`}>
        <div className={v.wrap}>
          <div className={v.ctaBox} data-nav="dark">
            <h2 className={v.h2}>Ready to Grow Your Accounting Firm?</h2>
            <p className={v.p}>Let&rsquo;s discuss your firm&rsquo;s goals, current marketing, and opportunities to attract more clients through Google. Tell us about your practice and the services you want to grow. You&rsquo;ll hear back directly, usually within 24 hours.</p>
            <Btn href="https://cal.com/corbinjensen-scaleseo/30min" external>Speak to an Expert</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
