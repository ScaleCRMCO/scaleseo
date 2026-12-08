import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import HeroMark from "../sections/home/HeroMark";
import Signature from "../components/Signature";
import v from "../sections/v3/v3.module.css";
import { Btn } from "../sections/v3/ui";
import about from "../about/page.module.css";
import bio from "../corbin-jensen/bio.module.css";
import styles from "./page.module.css";

const URL = "https://scaleseo.co/hardest-working-seo-expert-calgary";
const TITLE = "Hardest Working SEO Expert in Calgary | Corbin Jensen";
const DESC = "Meet Corbin Jensen, founder of Scale SEO. Discover the hands-on approach, client projects, and experience behind his SEO work in Calgary.";
const H1 = "Hardest Working SEO Expert in Calgary";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/hardest-working-seo-expert-calgary" },
  openGraph: { title: TITLE, description: DESC, url: URL, images: ["/images/corbin-jensen-calgary-seo-specialist.webp"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESC,
      inLanguage: "en-CA",
      isPartOf: { "@id": "https://scaleseo.co/#website" },
      publisher: { "@id": "https://scaleseo.co/#organization" },
      about: { "@id": "https://scaleseo.co/corbin-jensen#person" },
      mainEntity: { "@id": "https://scaleseo.co/corbin-jensen#person" },
      author: { "@id": "https://scaleseo.co/corbin-jensen#person" },
      primaryImageOfPage: { "@type": "ImageObject", url: "https://scaleseo.co/images/corbin-jensen-calgary-seo-specialist.webp" },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@type": "Person",
      "@id": "https://scaleseo.co/corbin-jensen#person",
      name: "Corbin Jensen",
      url: "https://scaleseo.co/corbin-jensen",
      jobTitle: "Founder & SEO Specialist",
      description: "Corbin Jensen is the founder of Scale SEO, a Calgary-based SEO consultancy. He works directly with clients on technical SEO, website development, content strategy, and organic search optimization.",
      worksFor: { "@id": "https://scaleseo.co/#organization" },
      knowsAbout: ["Search Engine Optimization", "Technical SEO", "Local SEO", "Content Strategy", "Website Development", "SEO for Accounting Firms"],
      workLocation: { "@type": "Place", name: "Calgary, Alberta, Canada" },
      mainEntityOfPage: { "@id": "https://scaleseo.co/corbin-jensen#profilepage" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://scaleseo.co/" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://scaleseo.co/about" },
        { "@type": "ListItem", position: 3, name: H1, item: URL },
      ],
    },
  ],
};


export default function HardestWorkingPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero — About page founder design (navy) */}
      <header className={`${v.navy} ${v.sec} ${about.founderDark} ${bio.navyHero}`} data-nav="dark">
        <div className={v.wrap}>
          <div className={bio.heroCrumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }, { name: "Hardest Working SEO Expert" }]} schema={false} />
          </div>
          <div className={about.labelled}>
            <span className={about.sideLabel}>Corbin Jensen</span>
            <div>
              <h1 className={styles.h1}>{H1}</h1>
              <div className={about.founderGrid}>
                <div className={about.founderText}>
                  <p className={styles.lead}>I&rsquo;m Corbin Jensen, founder of Scale SEO, an independent SEO consultancy based in Calgary, Alberta.</p>
                  <p className={v.p}>I won&rsquo;t say I work harder than every other SEO specialist in Calgary. What I can do is show you the effort I put in when I&rsquo;m responsible for a website, its search visibility, and business growth.</p>
                  <p className={v.p}>To me, good SEO isn&rsquo;t just about making a plan. It&rsquo;s about spending the time needed to do the job right.</p>
                  <div className={about.sign}>
                    <Signature className={about.signature} />
                    <span className={v.small}><strong>Corbin Jensen</strong><br />Founder, Scale SEO</span>
                  </div>
                </div>
                <figure className={about.card}>
                  <div className={about.cardImg}>
                    <Image src="/images/corbin-jensen-calgary-seo-specialist.webp" alt="Corbin Jensen, founder and SEO specialist at Scale SEO" fill priority sizes="(max-width: 900px) 90vw, 360px" />
                  </div>
                  <figcaption>
                    <span className={v.small}>Founder &amp; SEO Specialist</span>
                    <strong>Corbin Jensen</strong>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={bio.sec}>
        <div className={bio.side}><span className={bio.sideLabel}>/ 01</span></div>
        <div className={bio.col}>
          <h2 className={bio.h2}>I Don&rsquo;t Just Make Recommendations. I Do the Work.</h2>
          <p className={bio.lead}>Improving a website&rsquo;s visibility on Google takes a lot of work.</p>
          <p>This includes keyword research, technical SEO, writing content, website development, internal linking, and many small details that are easy to miss.</p>
          <p>I like to do the work myself.</p>
          <p>If a service page needs to be rewritten, I&rsquo;ll take care of it. If Google isn&rsquo;t indexing an important page, I&rsquo;ll find out why. If a website needs a better structure, I&rsquo;ll help fix it.</p>
          <p>I also take time to understand each client&rsquo;s business, because it doesn&rsquo;t help to attract visitors who aren&rsquo;t interested in their services.</p>
          <p className={styles.pull}>My job doesn&rsquo;t end when I make recommendations. That&rsquo;s usually when the real work starts.</p>
        </div>
      </section>

      <section className={bio.sec}>
        <div className={bio.side}><span className={bio.sideLabel}>/ 02</span></div>
        <div className={bio.col}>
          <h2 className={bio.h2}>The Work Behind the Results</h2>
          <p className={bio.lead}>I&rsquo;ve worked with businesses across Canada and Australia, including accounting firms and local service companies.</p>
          <p>One example is <Link href="/results/jensen-cpa" className={v.inlineLink}>Jensen CPA</Link>, a Calgary accounting firm.</p>
          <p>We rebuilt parts of the website, improved its technical foundation, created dedicated accounting service pages, and published helpful content for business owners.</p>
          <div className={styles.stats}>
            <p><span>+395%</span>Google Search impressions</p>
            <p><span>+205%</span>Organic clicks</p>
          </div>
          <p>Between June and November 2026, Google Search impressions went up by 395%, and organic clicks increased by 205% when comparing the first and latest 30-day periods.</p>
          <p>I&rsquo;ve also helped <Link href="/results/empire-accountants" className={v.inlineLink}>Empire Accountants</Link> in Brisbane by improving their service pages, website structure, and search visibility for business accounting and advisory services.</p>
          <p>Every project is unique, but my approach is always the same: I learn about the business, find the main priorities, and make sure the work gets done.</p>
        </div>
      </section>

      <section className={bio.sec}>
        <div className={bio.side}><span className={bio.sideLabel}>/ 03</span></div>
        <div className={bio.col}>
          <h2 className={bio.h2}>A Smaller Client Roster. More Personal Attention.</h2>
          <p className={bio.lead}>I started Scale SEO because I wanted clients to work directly with the person who&rsquo;s responsible for their results.</p>
          <p>I keep my client list small on purpose so I can stay involved in the research, technical work, content, and ongoing decisions.</p>
          <p>There are no unnecessary handoffs between departments.</p>
          <p>If something needs fixing, I want to know and help solve it.</p>
          <p>That&rsquo;s how I believe good working relationships are built.</p>
        </div>
      </section>

      <section className={`${v.navy} ${styles.navySec}`} data-nav="dark">
        <div className={`${v.wrap} ${styles.navyGrid}`}>
          <span className={styles.navyLabel}>/ 04</span>
          <div className={styles.navyCol}>
            <h2 className={styles.navyH2}>Hard Work Should Have a Purpose</h2>
            <p className={styles.navyLead}>Just working hard doesn&rsquo;t always lead to better results.</p>
            <p>The work needs clear direction, good judgment, and an understanding of what matters most to each business.</p>
            <p>That&rsquo;s why I focus on building search visibility for the services my clients want to grow, instead of just chasing traffic.</p>
            <p>Whether I&rsquo;m working on corporate tax pages for an accounting firm or improving a local business&rsquo;s website, I want every change to have a clear purpose.</p>
            <blockquote className={styles.question}>
              <p>Would I call myself Calgary&rsquo;s hardest-working SEO expert?</p>
              <p className={styles.answer}>That&rsquo;s for my clients to decide.</p>
            </blockquote>
            <p>What I can promise is that I&rsquo;ll take the work seriously, stay involved, and give each project the attention it deserves.</p>
          </div>
        </div>
      </section>

      <section className={`${v.white} ${v.ctaSec}`} style={{ paddingTop: 96 }}>
        <div className={v.wrap}>
          <div className={v.ctaBox} data-nav="dark">
            <HeroMark className={v.ctaMark} />
            <h2 className={v.h2}>Work Directly With Me</h2>
            <div className={v.p}>
              <p>If you want someone who takes a hands-on approach to your website and search strategy, I&rsquo;d be glad to learn about your business.</p>
              <p>You can check out <Link href="/services/seo" className={styles.ctaLink}>Scale SEO&rsquo;s services</Link>, read more <Link href="/corbin-jensen" className={styles.ctaLink}>about my background</Link>, or contact me to talk about your goals.</p>
            </div>
            <Btn href="/contact">Book a Strategy Call</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
