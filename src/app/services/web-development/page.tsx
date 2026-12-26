import type { Metadata } from "next";
import { withShare } from "../../../lib/share";
import Link from "next/link";
import { type FaqItem } from "../ServicesFaq";
import ServiceTemplate from "../ServiceTemplate";
import Image from "next/image";
import v from "../../sections/v3/v3.module.css";
import t from "../template.module.css";
import sc from "./showcase.module.css";
import { Btn } from "../../sections/v3/ui";

export const metadata: Metadata = withShare({
  title: { absolute: "Website Design & Development for Accounting Firms | Scale SEO" },
  description:
    "Custom website design and development for Canadian accounting firms and CPA practices. Fast, conversion-focused sites built with technical SEO from day one.",
  alternates: { canonical: "/services/web-development" },
});

const included: { title: string; body: string; icon: string }[] = [
  { title: "Website Design & User Experience", icon: "page", body: "Clean, authoritative layouts tailored for Canadian CPA practices and financial advisors—engineered to look sharp on desktop, tablet, and mobile." },
  { title: "Service Pages & Site Architecture", icon: "building", body: "Dedicated, structured pages for corporate tax, bookkeeping, assurance, and advisory services so prospective clients and Google clearly understand what you offer." },
  { title: "Technical SEO Foundations", icon: "gear", body: "Clean code, fast Core Web Vitals, search-friendly navigation, metadata, canonical tags, redirects, and custom Schema.org structured data built in before launch." },
  { title: "Flexible Content Management", icon: "pen", body: "Modern CMS architecture (including Webflow and custom builds) that lets your team or ours publish new articles, team bios, and service pages without breaking your layout." },
  { title: "Conversion-Focused Lead Capture", icon: "chart", body: "Strategic calls to action, friction-free consultation forms, and clear trust signals designed to turn website visitors into booked discovery calls." },
];

const steps: { title: string; body: string }[] = [
  { title: "Audit & Architecture", body: "We review your current website, competitor positioning, and target services to map out a clear sitemap, wireframe structure, and project scope." },
  { title: "Design & Build", body: "We design custom, authoritative layouts and build out your core practice area pages with technical SEO, mobile speed, and CRA-accurate terminology baked in." },
  { title: "QA, Tracking & Launch", body: "Before going live, we test every form, mobile breakpoint, redirect, and Google Analytics / Search Console tracking event so zero data or rankings are lost." },
  { title: "Ongoing Expansion", body: "After launch, your site can continue growing through monthly SEO, new service pages, and conversion refinements backed by real search data." },
];

const faqs: FaqItem[] = [
  { q: "Can you improve my existing website?", a: ["Yes. We regularly improve established websites through design updates, new service pages, technical SEO fixes, and structural improvements. A complete rebuild isn\u2019t always necessary."] },
  { q: "Which website platforms do you work with?", a: ["Our experience includes Webflow and other content management systems, along with custom code and technical website implementations. We recommend platforms based on each project\u2019s requirements."] },
  {
    q: "Is SEO included with a new website?",
    a: [
      "New websites include foundational SEO considerations such as site architecture, metadata, internal linking, and search accessibility.",
      "Ongoing optimization and content development are available through our [monthly SEO services](/services/seo).",
    ],
  },
  { q: "Will I own my website?", a: ["Yes. You retain ownership of your website, content, accounts, and digital assets."] },
  { q: "Do you work with accounting firms outside Calgary?", a: ["Yes. While Scale SEO is headquartered in Calgary, Alberta, we design and build websites remotely for CPA practices, tax firms, and bookkeepers across Canada—including Toronto, Vancouver, Edmonton, Ottawa, and Montreal—as well as select international partners."] },
];

// Supplied schema. The FAQPage node is built from the `faqs` array above so
// it always matches the visible FAQ (the FAQ section's own schema is off).
const PAGE = "https://scaleseo.co/services/web-development";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: "Website Design & Development for Accounting Firms | Scale SEO",
      description: "Custom website design and development for Canadian accounting firms and CPA practices. Fast, conversion-focused sites built with technical SEO from day one.",
      isPartOf: { "@id": "https://scaleseo.co/#website" },
      about: { "@id": `${PAGE}#service` },
      mainEntity: { "@id": `${PAGE}#service` },
      publisher: { "@id": "https://scaleseo.co/#organization" },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
      inLanguage: "en-CA",
    },
    {
      "@type": "Service",
      "@id": `${PAGE}#service`,
      name: "Website Design & Development for Accounting Firms",
      serviceType: "Website Design and Development",
      url: PAGE,
      description: "Custom website design, development, redesigns, and expansion for Canadian accounting firms, CPA practices, tax firms, and bookkeepers. Includes practice area and service page architecture, technical SEO foundations, structured data, flexible CMS builds (including Webflow), and conversion-focused lead capture.",
      mainEntityOfPage: { "@id": `${PAGE}#webpage` },
      provider: { "@id": "https://scaleseo.co/#organization" },
      areaServed: [
        { "@type": "City", name: "Calgary" },
        { "@type": "AdministrativeArea", name: "Alberta" },
        { "@type": "Country", name: "Canada" },
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Canadian accounting firms, CPA practices, tax specialists, and bookkeepers" },
      offers: {
        "@type": "Offer",
        url: "https://scaleseo.co/pricing",
        description: "Custom quote. Standalone website projects and major redevelopments are scoped and quoted separately based on project requirements. Routine website improvements can be included in monthly SEO management.",
        seller: { "@id": "https://scaleseo.co/#organization" },
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Accounting Website Development Services",
        itemListElement: [
          "Custom Website Design & User Experience",
          "Practice Area & Service Page Architecture",
          "Technical SEO & Core Web Vitals Foundations",
          "Flexible CMS & Ongoing Website Expansion",
          "Conversion-Focused Lead Capture",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://scaleseo.co/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://scaleseo.co/services" },
        { "@type": "ListItem", position: 3, name: "Web Development", item: PAGE },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      isPartOf: { "@id": `${PAGE}#webpage` },
      inLanguage: "en-CA",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.map((x) => x.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")).join(" ") },
      })),
    },
  ],
};


const projects: { name: string; tag: string; body: string[]; stat?: { value: string; label: string }; href: string; cta: string; img: string; alt: string; h: number }[] = [
  {
    name: "Jensen CPA \u2014 Calgary, Alberta",
    tag: "Website Redesign & SEO",
    body: [
      "We redeveloped Jensen CPA\u2019s website around its core accounting services, giving corporate tax, bookkeeping and fractional CFO services dedicated pages.",
      "Following the redevelopment and ongoing SEO campaign, organic search clicks increased from 77 to 235 across two comparable 30-day periods.",
    ],
    stat: { value: "+205%", label: "organic search clicks" },
    href: "/results/jensen-cpa",
    cta: "View Jensen CPA Case Study",
    img: "/images/website-jensen-cpa.webp",
    alt: "Jensen CPA website homepage: Chartered Professional Accountants Calgary",
    h: 914,
  },
  {
    name: "Kinsmen Consulting \u2014 Calgary, Alberta",
    tag: "Website Development & Search Strategy",
    body: ["We expanded Kinsmen\u2019s website to better represent its commercial and residential concrete services, including dedicated pages for sport courts, structural slabs and other specialized projects."],
    href: "/results/kinsmen-consulting",
    cta: "View Kinsmen Consulting Case Study",
    img: "/images/website-kinsmen-consulting.webp",
    alt: "Kinsmen Consulting website homepage: Concrete Contractor Calgary",
    h: 918,
  },
  {
    name: "Empire Accountants \u2014 Brisbane, Australia",
    tag: "Ongoing Website Development & SEO",
    body: ["We improved the firm\u2019s existing website through new accounting service pages, clearer navigation, internal linking and technical improvements."],
    href: "/results/empire-accountants",
    cta: "View Empire Accountants Case Study",
    img: "/images/website-empire-accountants.webp",
    alt: "Empire Accountants website homepage: Brisbane Accountants & Advisors for Growing Businesses",
    h: 925,
  },
];

function Intro() {
  return (
    <section className={`${v.white} ${sc.intro}`}>
      <div className={v.wrap}>
        <p className={sc.introText}>At Scale SEO, we design and build websites for professional service firms and established businesses in Calgary, throughout Canada, and around the world.</p>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section className={`${v.white} ${sc.show}`} aria-labelledby="projects-h">
      <div className={v.wrap}>
        <div className={v.head}>
          <div>
            <span className={t.secLabel}>Selected Website Projects</span>
            <h2 id="projects-h" className={v.h2}>Websites We&rsquo;ve Built &amp; Improved</h2>
          </div>
          <p className={v.p}>Explore our work across accounting, construction and professional services in Canada and Australia.</p>
        </div>
        <div className={sc.list}>
          {projects.map((p) => (
            <article key={p.href} className={sc.row}>
              <Link href={p.href} className={sc.frame} aria-label={p.cta} tabIndex={-1}>
                <span className={sc.frameBg} aria-hidden="true"><Image src={p.img} alt="" fill sizes="96px" /></span>
                <span className={sc.shot}><Image src={p.img} alt={p.alt} width={1600} height={p.h} sizes="(max-width: 900px) 80vw, 600px" /></span>
              </Link>
              <div className={sc.body}>
                <p className={sc.tag}>{p.tag}</p>
                <h3 className={sc.name}>{p.name}</h3>
                {p.body.map((b) => <p key={b} className={sc.copy}>{b}</p>)}
                {p.stat && <div className={sc.stat}><span className={sc.statNum}>{p.stat.value}</span><span className={sc.statLabel}>{p.stat.label}</span></div>}
                <Link href={p.href} className={sc.more}>{p.cta}</Link>
              </div>
            </article>
          ))}
        </div>
        <div className={sc.all}><Btn href="/results" tone="navy">Explore All Client Projects</Btn></div>
      </div>
    </section>
  );
}

export default function WebDevelopmentPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceTemplate
        crumb="Web Development"
        title="Calgary Web Design and Development"
        heroLead="We create custom websites that help you attract more customers and support your business as it grows."
        afterHero={<><Intro /><Showcase /></>}
        hideStatement
        heroImgScale={0.62}
        heroImage={{ src: "/images/web-development-tablets.webp", alt: "Two tablets showing a business website being designed and coded in a website builder" }}
        heroSecondary={{ href: "/results", label: "View Our Work" }}
        statementLabel="Website development"
        statementHeading
        statement="Built for Search & Conversion"
        statementBody={[
          "Most accounting firm websites look like dated digital brochures—slow templates, buried service pages, and generic stock photos that fail to build trust with business owners.",
          "We combine custom web development with technical SEO from day one, building sites that position your firm as the clear authority in your market and make it effortless for qualified prospects to book a consultation.",
        ]}
        statementTags={["Custom Website Design & UX", "Practice Area & Service Page Architecture", "Technical SEO & Speed Foundations", "Flexible CMS & Ongoing Expansion", "Conversion-Focused Lead Capture"]}
        panels={{
          label: "Two Ways We Work With Your Firm",
          title: "New Websites & Existing Site Expansion",
          lead: "Whether your firm is launching from scratch or upgrading an outdated site, every build is structured around clean UX, mobile speed, and long-term search growth.",
          items: [
            {
              title: "New Website Design & Development",
              strong: "Built around your practice, not a template.",
              body: <p>If you are launching a new firm or replacing a legacy site, we design and build a custom, modern website from the ground up. Every core service—from corporate tax and assurance to fractional CFO advisory—gets a dedicated, search-ready page engineered to convert.</p>,
            },
            {
              title: "Existing Website Redesign & Expansion",
              strong: "Upgrade what you already have.",
              body: <p>Not every firm needs to start over. We regularly modernize established accounting websites by overhauling page layouts, fixing technical bottlenecks, improving site speed, and building out new service or location pages to capture untapped search demand.</p>,
            },
          ],
        }}
        included={{
          title: "What\u2019s Included in Website Development?",
          lead: "Every project is individually scoped around your firm\u2019s practice areas, compliance needs, and existing tech stack.",
          items: included,
          image: { src: "/images/toronto-skyline-bw.webp", alt: "Black and white downtown Toronto skyline" },
        }}
        process={{ title: "Our Website Development Process", lead: "From planning to launch and beyond, each stage builds on the one before it.", items: steps }}
        pricing={{
          title: "Website Development Pricing",
          from: "Pricing",
          price: "Custom Quote",
          unit: "Scoped per project",
          body: [
            "Website projects are quoted individually based on design requirements, page count, functionality, and technical complexity.",
            "We provide a clear scope before development begins. Hosting, ongoing maintenance, and monthly SEO services are available separately.",
          ],
          points: ["You retain 100% ownership of your website, code, content, and accounts."],
          cta: "View Website & SEO Pricing",
        }}
        faqs={faqs}
        faqSchema={false}
        cta={{ title: "Build a Better Website", lead: "Whether you\u2019re planning a new website or looking to improve an existing one, we\u2019ll help you identify the right approach for your business. Tell us about your project, and we\u2019ll discuss the next steps." }}
      />
    </main>
  );
}
