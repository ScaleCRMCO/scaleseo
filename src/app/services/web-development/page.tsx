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
  title: { absolute: "Calgary Web Design & Development | Scale SEO" },
  description:
    "We offer custom website design and development in Calgary. Our team helps professional service firms and established businesses across Canada build and improve their websites.",
  alternates: { canonical: "/services/web-development" },
});

const steps: { title: string; body: string }[] = [
  { title: "Research & Planning", body: "We\u2019ll go through your business, your existing website, your competitors and your target customers. On that basis we\u2019ll put together the site structure, the functionality and the project scope." },
  { title: "Design & Development", body: "We design and develop your website, build out the individual pages and integrate in all the features that your business requires. You\u2019ll have the opportunity to review the work as we go." },
  { title: "Testing & Launch", body: "We test your website on different devices, check forms and tracking, set up any needed redirects, and review technical SEO before launch." },
  { title: "Ongoing Support", body: "Following launch we can of course carry on with the maintenance of your site, adding new features, developing content and continuing with our [ongoing SEO services](/services/seo)." },
];

const faqs: FaqItem[] = [
  {
    q: "How much does website design cost in Calgary?",
    a: [
      "Our website projects are quoted on a project by project basis according to the number of pages, the design requirements and the amount of custom functionality and development required.",
      "We provide a clear scope and a clear project cost prior to development getting underway.",
      "[View our pricing](/pricing)",
    ],
  },
  { q: "How long does it take to build a website?", a: ["Timelines are going to be dictated by the size of the site, the amount of content, the level of functionality and the review process. We\u2019ll establish an expected delivery schedule prior to the project commencing."] },
  {
    q: "Which website platforms do you work with?",
    a: [
      "We build websites using Webflow and bespoke frameworks such as Next.js. We also work with websites that are already built on platforms such as WordPress.",
      "Our recommendation will be down to your requirements, your budget and how you intend to manage the site.",
    ],
  },
  {
    q: "Is SEO included with a new website?",
    a: [
      "Yes. Technical SEO is built into the website development process (technical SEO, search research, page structure, metadata, internal linking etc).",
      "Ongoing SEO, content publishing and authority building are all available as standalone campaigns.",
    ],
  },
  {
    q: "Will redesigning my website affect my Google rankings?",
    a: [
      "Website redesigns can have an impact on organic search performance, especially when you\u2019re changing URLs, content or navigation.",
      "We look at the current search performance, identify the good pages and put in place the appropriate redirects to minimize the risk of us losing any visibility.",
    ],
  },
  {
    q: "Do you specialize in website design for accounting firms?",
    a: [
      "Yes, we have quite a bit of experience building websites for accounting firms and financial services providers in Canada and Australia.",
      "This is about structuring the site around individual accounting services, client industries and advisory expertise.",
      "[Explore our work with accounting firms](/industries/accounting-firms)",
    ],
  },
  { q: "Will I own my website?", a: ["Yes. You keep ownership of your website, your original content, your custom code and your business accounts (subject to applicable third party platform and software licences)."] },
  { q: "Do you work with businesses outside Calgary?", a: ["Yes. Scale SEO is based in Calgary, Alberta, and works remotely with businesses throughout Canada and internationally, including Australia."] },
];

// Supplied schema.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://scaleseo.co/services/web-development#webpage",
      "url": "https://scaleseo.co/services/web-development",
      "name": "Calgary Web Design & Development | Scale SEO",
      "description": "Custom website design and development in Calgary. Scale SEO builds and improves websites for professional service firms and established businesses across Canada.",
      "isPartOf": {
        "@id": "https://scaleseo.co/#website"
      },
      "about": {
        "@id": "https://scaleseo.co/services/web-development#service"
      },
      "mainEntity": {
        "@id": "https://scaleseo.co/services/web-development#service"
      },
      "publisher": {
        "@id": "https://scaleseo.co/#organization"
      },
      "primaryImageOfPage": {
        "@id": "https://scaleseo.co/services/web-development#primaryimage"
      },
      "breadcrumb": {
        "@id": "https://scaleseo.co/services/web-development#breadcrumb"
      },
      "inLanguage": "en-CA"
    },
    {
      "@type": "ImageObject",
      "@id": "https://scaleseo.co/services/web-development#primaryimage",
      "url": "https://scaleseo.co/images/web-development-tablets.webp",
      "contentUrl": "https://scaleseo.co/images/web-development-tablets.webp",
      "caption": "Website design and development for business websites"
    },
    {
      "@type": "Service",
      "@id": "https://scaleseo.co/services/web-development#service",
      "name": "Calgary Web Design and Development",
      "serviceType": [
        "Website Design",
        "Website Development",
        "Website Redesign"
      ],
      "url": "https://scaleseo.co/services/web-development",
      "description": "Scale SEO provides custom website design, development and website redesign services in Calgary, Alberta. Projects include website architecture, responsive design, technical SEO, content development, custom functionality, integrations and conversion tracking. Scale SEO works with professional service firms and established businesses across Canada and internationally, with particular experience in accounting, financial services and construction.",
      "provider": {
        "@id": "https://scaleseo.co/#organization"
      },
      "mainEntityOfPage": {
        "@id": "https://scaleseo.co/services/web-development#webpage"
      },
      "image": {
        "@id": "https://scaleseo.co/services/web-development#primaryimage"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Calgary",
          "containedInPlace": {
            "@type": "AdministrativeArea",
            "name": "Alberta",
            "containedInPlace": {
              "@type": "Country",
              "name": "Canada"
            }
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Alberta"
        },
        {
          "@type": "Country",
          "name": "Canada"
        },
        {
          "@type": "Country",
          "name": "Australia"
        }
      ],
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Professional service firms, accounting firms, financial service providers, construction companies and established businesses"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://scaleseo.co/pricing",
        "description": "Website design and development projects are quoted individually based on website size, design requirements, custom functionality and technical complexity.",
        "seller": {
          "@id": "https://scaleseo.co/#organization"
        }
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Website Design and Development Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Website Design",
              "description": "Responsive website design tailored to each business, its brand and its customers across desktop, tablet and mobile devices."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Website Development",
              "description": "Custom website development using Webflow, Next.js and other suitable technologies, including improvements to existing websites."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Website Structure & Content",
              "description": "Website architecture, navigation planning, service page development and supporting content informed by customer search behaviour."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Technical SEO",
              "description": "Technical search engine optimization covering website performance, indexing, metadata, structured data, internal linking and redirects."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Functionality & Integrations",
              "description": "Custom website functionality including interactive calculators, quotation forms, booking systems and third-party software integrations."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Analytics & Conversion Tracking",
              "description": "Google Analytics and Google Search Console configuration, including tracking for enquiries, form submissions, phone calls and bookings."
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/services/web-development#breadcrumb",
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
          "name": "Services",
          "item": "https://scaleseo.co/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Web Development",
          "item": "https://scaleseo.co/services/web-development"
        }
      ]
    }
  ]
};


const projects: { name: string; tag: string; body: string[]; stat?: { value: string; label: string }; href: string; cta: string; img: string; alt: string; h: number }[] = [
  {
    name: "Jensen CPA \u2014 Calgary, Alberta",
    tag: "Website Redesign & SEO",
    body: [
      "We redeveloped Jensen CPA\u2019s website around its core accounting services, giving corporate tax, bookkeeping and fractional CFO services dedicated pages.",
      "Following the redevelopment and ongoing SEO campaign, organic search clicks increased from 77 to 235 across two comparable 30-day periods.",
    ],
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

const capabilities: { title: string; body: string }[] = [
  { title: "Custom Website Design", body: "We build responsive websites that reflect your brand, communicate your expertise and make it easy for people to browse your services on any device." },
  { title: "Website Development", body: "We build websites using Webflow, Next.js and the like. Performance, reliability and the ability to scale in the future are all key considerations." },
  { title: "Website Structure & Content", body: "We\u2019re building out your navigation, your service pages and all the supporting content around how your customers will be searching for information and assessing your business." },
  { title: "Technical SEO", body: "We look at page speed, indexing, metadata, structured data, internal linking and all the other technical stuff that underpins organic search visibility." },
  { title: "Custom Functionality & Integrations", body: "Depending on your requirements we can develop interactive calculators, quote forms, booking systems and integrations with your existing business software." },
  { title: "Analytics & Conversion Tracking", body: "We set up GA and GSC and have tracking in place for the key actions we\u2019re interested in (form submissions, calls, consultation bookings etc)." },
];

const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 366 366" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="183" cy="183" r="164" strokeWidth="36" />
    <path d="M101 139 H224.5 V262" strokeWidth="38" />
  </svg>
);

function Capabilities() {
  return (
    <section className={`${v.navy} ${sc.caps}`} data-nav="dark" aria-labelledby="caps-h">
      <div className={sc.capsMark} aria-hidden="true"><Mark /></div>
      <div className={`${v.wrap} ${sc.capsInner}`}>
        <span className={sc.capsEyebrow}>Our Capabilities</span>
        <h2 id="caps-h" className={`${v.h2} ${sc.capsH2}`}>What&rsquo;s Included in Our Website Development Services?</h2>
        <div className={sc.capsGrid}>
          <p className={sc.capsLead}>Every website is individually scoped around your business, customers and technical requirements.</p>
          <ul className={sc.capsList}>
            {capabilities.map((c) => (
              <li key={c.title}>
                <Mark className={sc.capIcon} />
                <h3 className={sc.capTitle}>{c.title}</h3>
                <p className={sc.capBody}>{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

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
        top={<Capabilities />}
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
        process={{ label: "Our Process", title: "From Planning to Launch", items: steps }}
        faqs={faqs}
        faqSchema={false}
        cta={{ title: "Build a Better Website", lead: "Whether you\u2019re planning a new website or looking to improve an existing one, we\u2019ll help you identify the right approach for your business. Tell us about your project, and we\u2019ll discuss the next steps." }}
      />
    </main>
  );
}
