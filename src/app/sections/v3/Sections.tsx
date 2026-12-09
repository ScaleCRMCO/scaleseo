import Link from "next/link";
import Image from "next/image";
import s from "./v3.module.css";
import { Btn, Corner, Eyebrow, Mark } from "./ui";
import ClientLogos from "../../components/ClientLogos";
import CountUp from "../../components/CountUp";
import Signature from "../../components/Signature";
import HeroMark from "../home/HeroMark";
import { whyPoints, type DiffPoint } from "../home/Differently";
import { testimonials } from "../../components/testimonials";
import { posts } from "../../blog/posts";
import PostCard from "../../blog/PostCard";

const CAL = "https://cal.com/corbinjensen-scaleseo/30min";

const Icon = ({ d }: { d: string }) => (
  <span className={s.icon} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
  </span>
);

/* 1. Hero — navy, contained, Bilberrry-style statement with the large mark */
export function Hero() {
  return (
    <header className={`${s.navy} ${s.hero}`} data-nav="dark">
      <div className={`${s.wrap} ${s.heroInner}`}>
        <HeroMark className={s.heroMark} />
        <div className={s.heroText}>
          <Eyebrow>Based in Calgary · Serving Accounting Firms Across Canada</Eyebrow>
          <h1 className={s.h1}>SEO for Accounting Firms &amp; Professional Services</h1>
          <p className={s.lead}>Good SEO should pay for itself. That&rsquo;s what we work toward.</p>
          <div className={s.heroActions}>
            <Btn href={CAL} external>Book A Strategy Call</Btn>
            <Btn href="/results" tone="line">See Our Results</Btn>
          </div>
        </div>
        <div className={s.heroProof}>
          <div className={s.heroMetric}>
            <span className={s.statValue}>$1M+</span>
            <span className={s.small}>in Client Revenue Generated</span>
          </div>
          <a href="https://agencies.semrush.com/scale-seo/" target="_blank" rel="noopener noreferrer" aria-label="Scale SEO — Semrush Certified Agency Partner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/semrush-agency-partner.svg" alt="Semrush Certified Agency Partner badge" width={56} height={56} />
          </a>
          <a href="https://clutch.co/profile/scale-seo" target="_blank" rel="noopener noreferrer" aria-label="Scale SEO reviews on Clutch">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/clutch-reviewed.svg" alt="Reviewed on Clutch" width={140} height={27} />
          </a>
        </div>
      </div>
      <div className={s.logoStrip}>
        <ClientLogos dark />
      </div>
    </header>
  );
}

/* 2. Intro + differentiators — Mamba: eyebrow left, statement right, 3 ruled points */
export function Intro() {
  return (
    <section className={`${s.white} ${s.sec}`} aria-labelledby="intro-h">
      <div className={s.wrap}>
        <div className={s.split}>
          <h2 id="intro-h" className={s.eyebrow}><Mark /><span>About Scale SEO</span></h2>
          <div>
            <p className={s.statement}>
              Scale SEO is an independent SEO and digital marketing consultancy in Calgary, Alberta. We work with established businesses across Canada and around the world.
            </p>
            <div className={s.twoCol}>
              <p className={s.p}>
                We help <Link href="/industries/accounting-firms" className={s.inlineLink}>accounting firms</Link>, professional service providers, and specialist businesses attract more of the clients they want.
              </p>
              <p className={s.p}>
                Our approach brings together <Link href="/services/seo" className={s.inlineLink}>technical SEO</Link>, content strategy, website development, and authority building. Our founder manages every campaign directly, and we tailor our work to your business, market, and long-term goals.
              </p>
            </div>
          </div>
        </div>
        <div className={s.diffImg}>
          <Image src="/images/calgary-downtown-bow-river.webp" alt="Downtown Calgary skyline and the Bow River at sunset, home of Scale SEO" fill sizes="(max-width: 1360px) 100vw, 1280px" />
        </div>
        <div className={s.diffRow}>
          <h2 className={s.diffLabel}>Not to Mention Our Credentials &amp; Track Record.</h2>
          <div className={s.diffPoint}>
            <a href="https://agencies.semrush.com/scale-seo/" target="_blank" rel="noopener noreferrer" className={s.trustMedia} aria-label="Scale SEO on Semrush Agency Partners">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/semrush-agency-partner.svg" alt="Semrush Certified Agency Partner badge" width={68} height={68} />
            </a>
            <h3 className={s.trustTitle}>Semrush Certified Agency Partner</h3>
            <p className={s.p}>Certified through Semrush&rsquo;s agency partner program.</p>
          </div>
          <div className={s.diffPoint}>
            <span className={`${s.trustMedia} ${s.trustStat}`}>$1M+</span>
            <h3 className={s.trustTitle}>Client Revenue Generated</h3>
            <p className={s.p}>Revenue attributed to our client marketing campaigns.</p>
          </div>
          <div className={s.diffPoint}>
            <span className={`${s.trustMedia} ${s.trustIcon}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18M7 15l4-4 3 3 6-7M15 7h5v5" /></svg>
            </span>
            <h3 className={s.trustTitle}>205% Increase in Organic Clicks</h3>
            <p className={s.p}>Jensen CPA, first vs. latest 30-day period (June&ndash;November 2026).</p>
          </div>
        </div>
        <div className={s.endRow}>
          <Btn href="/about" tone="navy">More About Scale SEO</Btn>
        </div>
      </div>
    </section>
  );
}

function Points({ points, cols }: { points: DiffPoint[]; cols: 3 | 4 }) {
  return (
    <div className={`${s.points} ${cols === 4 ? s.cols4 : s.cols3}`}>
      {points.map((p) => (
        <div key={p.title} className={s.point}>
          <Icon d={p.icon} />
          <h3 className={s.h3}>{p.title}</h3>
          <p className={s.p}>{p.body}</p>
        </div>
      ))}
    </div>
  );
}

/* 3. Services — Bilberrry numbered list on navy */
/* Illustrated service icons (Rankings.io-style): light-blue gradients, no tile */
const G = ({ id }: { id: string }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#DFF1FF" />
      <stop offset="1" stopColor="#5DB8FF" />
    </linearGradient>
  </defs>
);
const LB = "#0099FF";
const SVC_GLYPHS: Record<string, React.ReactNode> = {
  "/services/seo": (
    <svg viewBox="0 0 64 64"><G id="g-seo" />
      <rect x="6" y="36" width="8" height="16" rx="2" fill={LB} opacity=".55" />
      <rect x="18" y="28" width="8" height="24" rx="2" fill={LB} opacity=".75" />
      <path d="M8 30l12-10 8 6 14-14" fill="none" stroke="#DFF1FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 10h8v8" fill="none" stroke="#DFF1FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="42" cy="38" r="13" fill="url(#g-seo)" />
      <circle cx="42" cy="38" r="7.5" fill="#0B1E33" />
      <circle cx="39.5" cy="35.5" r="2.4" fill="#FEFEFE" opacity=".85" />
      <rect x="50" y="47" width="6" height="15" rx="3" transform="rotate(-45 53 54.5)" fill={LB} />
    </svg>
  ),
  "/services/geo": (
    <svg viewBox="0 0 64 64"><G id="g-geo" />
      <path d="M10 14h30a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H24l-9 8v-8h-5a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill="url(#g-geo)" />
      <rect x="12" y="22" width="20" height="3.5" rx="1.75" fill="#0B1E33" opacity=".7" />
      <rect x="12" y="29" width="13" height="3.5" rx="1.75" fill="#0B1E33" opacity=".7" />
      <path d="M48 24c1.3 7 4.2 9.9 11.2 11.2-7 1.3-9.9 4.2-11.2 11.2-1.3-7-4.2-9.9-11.2-11.2 7-1.3 9.9-4.2 11.2-11.2z" fill={LB} />
      <path d="M54 6c.7 3.6 2.2 5.1 5.8 5.8-3.6.7-5.1 2.2-5.8 5.8-.7-3.6-2.2-5.1-5.8-5.8 3.6-.7 5.1-2.2 5.8-5.8z" fill="#DFF1FF" />
    </svg>
  ),
  "/services/web-development": (
    <svg viewBox="0 0 64 64"><G id="g-web" />
      <rect x="4" y="10" width="50" height="34" rx="4" fill="url(#g-web)" />
      <rect x="4" y="10" width="50" height="7" rx="3" fill={LB} />
      <circle cx="10" cy="13.5" r="1.6" fill="#FEFEFE" /><circle cx="15" cy="13.5" r="1.6" fill="#FEFEFE" opacity=".7" />
      <path d="M22 24l-6 6 6 6M36 24l6 6-6 6M31 22l-4 16" fill="none" stroke="#0B1E33" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 50h14l2 6H20z" fill={LB} opacity=".8" />
      <rect x="44" y="30" width="16" height="26" rx="3" fill="#0B1E33" stroke="#DFF1FF" strokeWidth="2.5" />
      <rect x="48" y="36" width="8" height="2.5" rx="1.25" fill={LB} /><rect x="48" y="41" width="5" height="2.5" rx="1.25" fill="#DFF1FF" />
    </svg>
  ),
  "/services/google-ads-management": (
    <svg viewBox="0 0 64 64"><G id="g-ads" />
      <path d="M10 24h10l26-12v40L20 40H10z" fill="url(#g-ads)" />
      <rect x="5" y="23" width="8" height="18" rx="4" fill={LB} />
      <path d="M19 40h9l3 16h-9z" fill={LB} opacity=".8" />
      <circle cx="31" cy="32" r="5" fill="#0B1E33" opacity=".75" />
      <path d="M52 22l6-4M54 32h7M52 42l6 4" fill="none" stroke="#DFF1FF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  "/services/seo-audits": (
    <svg viewBox="0 0 64 64"><G id="g-aud" />
      <rect x="10" y="9" width="36" height="48" rx="4" fill="url(#g-aud)" />
      <rect x="19" y="4" width="18" height="10" rx="3" fill={LB} />
      <path d="M17 27l4 4 7-8" fill="none" stroke="#0B1E33" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="31" y="25" width="10" height="3" rx="1.5" fill="#0B1E33" opacity=".55" />
      <path d="M17 41l4 4 7-8" fill="none" stroke="#0B1E33" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="31" y="39" width="10" height="3" rx="1.5" fill="#0B1E33" opacity=".55" />
      <circle cx="48" cy="46" r="9" fill="#0B1E33" stroke={LB} strokeWidth="3.5" />
      <rect x="54" y="52" width="5" height="11" rx="2.5" transform="rotate(-45 56.5 57.5)" fill={LB} />
    </svg>
  ),
};

// Placeholder photography until final service images are supplied
const SVC_IMAGES: Record<string, string> = {
  "/services/seo": "/images/toronto-cn-tower.webp",
  "/services/geo": "/images/geo-ai-search-phone.webp",
  "/services/web-development": "/images/web-development-tablets.webp",
  "/services/google-ads-management": "/images/google-ads-search-results.webp",
  "/services/seo-audits": "/images/web-development-hero.webp",
};

const services = [
  { href: "/services/seo", icon: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3M8 13l2-2 2 2 3-3", title: "Search Engine Optimization", desc: "Technical SEO, content strategy, and ongoing website improvements designed to increase relevant organic visibility and attract better-fit enquiries." },
  { href: "/services/web-development", icon: "M3 4h18v12H3zM8 20h8M12 16v4M9 8l-2 2 2 2M15 8l2 2-2 2", title: "Website Development", desc: "Professional, search-friendly websites built around your business, your services, and the people you want to reach." },
  { href: "/services/geo", icon: "M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z", title: "AI Search Optimization", desc: "Helping search engines and AI-powered platforms better understand your business through clear content, structured information, and a stronger online presence." },
  { href: "/services/google-ads-management", icon: "M3 11l14-6v14L3 13zM7 12v6a2 2 0 0 0 4 0v-5M21 9v6", title: "Google Ads Management", desc: "Targeted paid search campaigns to complement your organic strategy and help reach prospective clients actively searching for your services." },
  { href: "/services/seo-audits", icon: "M9 3h6v3H9zM6 5H5v16h14V5h-1M9 12l2 2 4-4", title: "SEO Audits & Consulting", desc: "Detailed website reviews to identify technical issues, content gaps, and opportunities to improve your search performance." },
];

export function Services() {
  return (
    <section className={`${s.navy} ${s.sec}`} id="services" data-nav="dark" aria-labelledby="services-h">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 id="services-h" className={s.h2}>SEO, Website Development &amp; Digital Marketing</h2>
          </div>
          <div className={s.headSide}>
            <p className={s.p}>We handle everything that helps your business grow online. This includes making your website better, boosting your search rankings, and bringing in more qualified enquiries.</p>
            <p className={s.p}>We combine our services into a long-term plan that&rsquo;s tailored to your business and the clients you want to reach.</p>
          </div>
        </div>
        {/* Image cards: SEO as the wide lead card, four services below */}
        <ol className={s.svcCards}>
          {services.map((x, i) => (
            <li key={x.href} className={i === 0 ? s.svcWide : undefined}>
              <Link href={x.href} className={s.svcCard}>
                <Image src={SVC_IMAGES[x.href]} alt="" fill sizes={i === 0 ? "(max-width: 1360px) 100vw, 1280px" : "(max-width: 900px) 100vw, 320px"} className={s.svcBg} aria-hidden="true" />
                <span className={s.svcFrame}><Image src={SVC_IMAGES[x.href]} alt="" fill sizes={i === 0 ? "(max-width: 1360px) 100vw, 1280px" : "(max-width: 900px) 100vw, 320px"} className={s.svcImg} /></span>
                <span className={s.svcShade} aria-hidden="true" />
                <span className={s.svcTop}>
                  <span className={s.svcIco} aria-hidden="true">{SVC_GLYPHS[x.href]}</span>
                  <span className={s.svcBtn} aria-hidden="true"><Corner /></span>
                </span>
                <span className={s.svcText}>
                  <span className={s.svcTitle}>{x.title}</span>
                  <span className={s.svcDesc}>{x.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className={s.endRow}>
          <Btn href="/services" tone="light">Explore All Services</Btn>
        </div>
      </div>
    </section>
  );
}

/* 4. Case studies — Bilberrry alternating image / text rows */
export type Case = { href: string; client: string; services: string; image: string; metric: { from?: number; to: number; prefix?: string; suffix?: string }; metricLabel: string; metricNote?: string; summary: string };

export function Cases({ cases, eyebrow = "Scale SEO Client Work", title = "Selected Client Results", lead, button = "View All Results" }: { cases: Case[]; eyebrow?: string; title?: string; lead?: React.ReactNode; button?: string }) {
  return (
    <section className={`${s.white} ${s.sec}`} id="results" aria-labelledby="cases-h">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id="cases-h" className={s.h2}>{title}</h2>
          </div>
          <p className={s.p}>
            {lead ?? <>Our work is measured by the qualified visibility and growth it creates for the practices we support. Here is how we&rsquo;ve helped accounting firms in Canada and internationally strengthen their websites and Google rankings.</>}
          </p>
        </div>
        <div className={s.cases}>
          {cases.map((c, i) => (
            <article key={c.href} className={`${s.case} ${i % 2 ? s.caseFlip : ""}`}>
              <Link href={c.href} className={s.caseMedia} aria-label={`Read the ${c.client} case study`}>
                <Image src={c.image} alt={c.client} fill sizes="(max-width: 900px) 100vw, 640px" className={s.cover} />
              </Link>
              <div className={s.caseText}>
                <p className={s.small}>{c.client}</p>
                <p className={s.stat}>
                  <span className={s.statValue}><CountUp from={c.metric.from ?? 0} to={c.metric.to} prefix={c.metric.prefix} suffix={c.metric.suffix} /></span>
                  <span className={s.small}>{c.metricLabel}</span>
                </p>
                {c.metricNote && <p className={s.metricNote}>{c.metricNote}</p>}
                <p className={s.p}>{c.summary}</p>
                <ul className={s.tags}>
                  {c.services.split(" / ").map((t) => <li key={t}>/ {t}</li>)}
                </ul>
                <Link href={c.href} className={s.textLink}>Read case study <Corner /></Link>
              </div>
            </article>
          ))}
        </div>
        <div className={s.endRow}>
          <Btn href="/results" tone="navy">{button}</Btn>
        </div>
      </div>
    </section>
  );
}

/* 5. How we help — Mamba: heading left, three white cards on grey */
const help = [
  { title: "Attract More Valuable Clients", body: "Not every accounting enquiry has the same value. We help firms target services such as corporate tax, business advisory, bookkeeping, and fractional CFO support to reach clients looking for ongoing professional services." },
  { title: "Improve Your Visibility on Google", body: "We optimize your website for the services and locations your prospective clients are searching for. This includes improving existing pages, creating useful content, fixing technical issues, and building stronger connections between related services." },
  { title: "Turn More Visitors Into Enquiries", body: "Getting found is only part of the process. We improve how your website presents your services, answers potential clients’ questions, and guides visitors toward contacting your firm." },
];

const HELP_ICONS = [
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
  "M3 17l6-6 4 4 8-8M15 7h6v6",
  "M4 4l7 17 2.5-7.5L21 11zM13.5 13.5L19 19",
];

export function Help() {
  return (
    <section className={`${s.grey} ${s.sec}`} aria-labelledby="help-h">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <Eyebrow>How We Help</Eyebrow>
            <h2 id="help-h" className={s.h2}>How We Help Accounting Firms Grow Through Search</h2>
          </div>
          <div className={s.headSide}>
            <p className={s.p}>
              Accounting firms compete for different clients, services, and locations. We build search strategies around the opportunities that matter most to each practice.
            </p>
            <Btn href="/services/seo" tone="navy">Explore Our SEO Services</Btn>
          </div>
        </div>
        <ol className={s.pillars}>
          {help.map((h, i) => (
            <li key={h.title} className={s.pillar}>
              <div className={s.pillarHead}>
                <span className={`${s.pillarIcon} ${s["pillarTone" + i]}`} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={HELP_ICONS[i]} /></svg>
                </span>
                <h3 className={s.pillarTitle}>{h.title}</h3>
              </div>
              <p className={s.p}>{h.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 6. Founder — portrait left, story right, signed note */
export function Founder() {
  return (
    <section className={`${s.white} ${s.sec}`} id="about" aria-labelledby="founder-h">
      <div className={`${s.wrap} ${s.founder}`}>
        <figure className={s.portrait}>
          <Image src="/images/corbin-portrait.webp" alt="Corbin Jensen, founder of Scale SEO" fill sizes="(max-width: 900px) 90vw, 480px" className={s.cover} />
        </figure>
        <div>
          <h2 id="founder-h" className={s.h2}>Meet the Founder</h2>
          <div className={s.stack}>
            <p className={s.p}>Corbin Jensen is the founder of Scale SEO, located in Calgary, Alberta.</p>
            <p className={s.p}>He specializes in technical SEO, custom website development, content strategy, and Google Ads, with a focus on helping accounting firms, tax practices, and bookkeepers grow online.</p>
            <p className={s.p}>His hands-on experience with Canadian accounting practices has given him a strong understanding of how firms structure their services, build trust in competitive markets, and convert search visibility into client inquiries.</p>
          </div>
          <blockquote className={s.quote}>
            <p>&ldquo;Every business has its own ambitions, challenges, and definition of success. I founded Scale SEO to bring a more considered approach to search, one that starts with understanding the client, values thoughtful execution, and places long-term relationships ahead of short-term gains.&rdquo;</p>
          </blockquote>
          <div className={s.signRow}>
            <div className={s.sign}>
              <Signature className={s.signature} />
              <span className={s.small}>&mdash; <strong>Corbin Jensen</strong>, Founder of Scale SEO</span>
            </div>
            <div className={s.founderLinks}>
              <Btn href="/corbin-jensen" tone="navy">Read Corbin&rsquo;s Bio</Btn>
              <Link href="/hardest-working-seo-expert-calgary" className={s.founderMore}>Why I Aim to Be Calgary&rsquo;s Hardest-Working SEO Expert &rarr;</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 7. Who we work with — navy, four outlined boxes */
const industries = [
  { title: "CPA & Chartered Accounting Firms", body: "SEO and Google Ads for accounting practices looking to attract more corporate tax, business accounting, and ongoing advisory clients." },
  { title: "Corporate Tax & Tax Advisory Firms", body: "Search strategies focused on reaching businesses that need corporate tax filing, tax planning, restructuring, and specialized tax advice." },
  { title: "Bookkeeping & Cloud Accounting Practices", body: "Improve visibility for monthly bookkeeping, payroll, cloud accounting, and outsourced financial management services." },
  { title: "Fractional CFO & Advisory Firms", body: "Reach business owners searching for financial planning, cash flow management, outsourced CFO support, and strategic business advice." },
];

const IND_ROWS: { title: string; desc: string; icon: React.ReactNode }[] = [
  {
    title: "Accounting & Financial Services",
    desc: "CPA firms, tax practices, bookkeepers, and business advisors.",
    icon: (
      <svg viewBox="0 0 64 64"><G id="g-ind-acc" />
        <rect x="10" y="4" width="34" height="50" rx="5" fill="url(#g-ind-acc)" />
        <rect x="15" y="10" width="24" height="10" rx="2" fill="#0B1E33" />
        <rect x="29" y="13" width="7" height="4" rx="1" fill={LB} />
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={15 + c * 8.5} y={25 + r * 8.5} width="6" height="6" rx="1.5" fill="#0B1E33" opacity={r === 2 && c === 2 ? 1 : 0.7} />
        )))}
        <circle cx="48" cy="46" r="12" fill={LB} />
        <path d="M48 39v14M51.5 42.2c-.8-1.2-2-1.7-3.6-1.7-2.1 0-3.6 1.1-3.6 2.7 0 3.9 7.5 2 7.5 5.8 0 1.7-1.6 2.8-3.8 2.8-1.7 0-3-.6-3.9-1.9" fill="none" stroke="#FEFEFE" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Consulting & B2B Services",
    desc: "Established firms with high-value, relationship-driven service offerings.",
    icon: (
      <svg viewBox="0 0 64 64"><G id="g-ind-con" />
        <path d="M24 16v-4a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4" fill="none" stroke={LB} strokeWidth="3.5" />
        <rect x="6" y="16" width="54" height="36" rx="5" fill="url(#g-ind-con)" />
        <path d="M6 30h54" stroke="#0B1E33" strokeWidth="2.5" opacity=".55" />
        <rect x="28" y="26" width="10" height="9" rx="2" fill={LB} />
        <path d="M14 46l8-6 6 4 10-9" fill="none" stroke="#0B1E33" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity=".75" />
      </svg>
    ),
  },
  {
    title: "Construction & Specialist Contractors",
    desc: "Contractors targeting larger projects and commercial work.",
    icon: (
      <svg viewBox="0 0 64 64"><G id="g-ind-bld" />
        <path d="M10 40a22 22 0 0 1 44 0z" fill="url(#g-ind-bld)" />
        <rect x="27" y="14" width="10" height="26" rx="3" fill={LB} />
        <path d="M18 24v16M46 24v16" stroke="#0B1E33" strokeWidth="2.4" opacity=".45" strokeLinecap="round" />
        <rect x="4" y="40" width="56" height="8" rx="4" fill={LB} />
        <rect x="10" y="52" width="44" height="6" rx="3" fill="#DFF1FF" opacity=".55" />
      </svg>
    ),
  },
  {
    title: "Professional Service Businesses",
    desc: "Other established practices that rely on reputation and trust.",
    icon: (
      <svg viewBox="0 0 64 64"><G id="g-ind-pro" />
        <path d="M32 4l22 8v16c0 14-9.5 24-22 30C19.5 52 10 42 10 28V12z" fill="url(#g-ind-pro)" />
        <path d="M32 11l15 5.5V28c0 9.6-6.3 16.6-15 21z" fill={LB} opacity=".35" />
        <path d="M22 31l7 7 13-14" fill="none" stroke="#0B1E33" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Industries() {
  return (
    <section className={`${s.navy} ${s.sec}`} id="industries" data-nav="dark" aria-labelledby="ind-h">
      <div className={s.wrap}>
        <div className={s.indGrid}>
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2 id="ind-h" className={s.h2}>Industries We Work With</h2>
          </div>
          <div className={s.indBody}>
            <h3 className={s.indLead}>We bring specialist experience and a focused approach to every project.</h3>
            <p className={s.p}>We serve established businesses that value expertise, reputation, and lasting client relationships.</p>
            <p className={s.p}>Accounting is our core specialty. We have direct experience helping CPA firms, tax practices, bookkeepers, and business advisors enhance their search visibility.</p>
            <p className={s.p}>We also support consulting firms, specialist contractors, and other professional service businesses when our approach matches their needs.</p>
          </div>
        </div>
        <ul className={s.indList}>
          {IND_ROWS.map((r) => (
            <li key={r.title} className={s.indRow}>
              <span className={s.indIco} aria-hidden="true">{r.icon}</span>
              <div>
                <h3 className={s.indTitle}>{r.title}</h3>
                <p className={s.indDesc}>{r.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={s.endRow}>
          <Btn href="/industries/accounting-firms" tone="light">Explore SEO for Accounting Firms</Btn>
        </div>
      </div>
    </section>
  );
}

/* 8. Process — first-year timeline: phase cards with a filling progress bar */
const steps = [
  { name: "Foundation & Commercial Setup", time: "Months 1–2", body: "We audit your site, resolve technical issues, and implement accurate lead tracking. We also restructure core service pages for corporate tax, bookkeeping, and advisory to align with business owners’ search behavior." },
  { name: "Early Traction & Indexing", time: "Months 3–6", body: "Your updated service pages and supporting content are indexed and begin ranking for local and niche queries. Early search impressions generate initial inbound consultations as we optimize underperforming pages." },
  { name: "Pipeline Growth & ROI", time: "Months 6–12", body: "Rankings stabilize for high-intent commercial terms. Improved search visibility and conversion rates lead to a consistent flow of qualified inquiries and signed retainers." },
  { name: "Market Authority & Scale", time: "12 Months & Beyond", body: "Your firm secures top positions on Google and AI search platforms for your highest-margin services. Acquisition costs decrease as your organic presence builds a lasting competitive advantage." },
];

export function Process() {
  return (
    <section className={`${s.white} ${s.sec}`} id="process" aria-labelledby="proc-h">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <Eyebrow>Our Approach</Eyebrow>
            <h2 id="proc-h" className={s.h2}>What the First Year Looks Like</h2>
          </div>
          <p className={s.p}>
            Accounting firms begin at different stages. Some have established websites, while others require foundational work. Below is a typical SEO engagement timeline.
          </p>
        </div>
        <ol className={s.yr}>
          {steps.map((x, i) => (
            <li key={x.name} className={`${s.yrStep} ${i === steps.length - 1 ? s.yrLast : ""}`} style={{ ["--fill" as string]: `${(i + 1) * 25}%`, ["--a" as string]: `${0.3 + i * 0.23}` }}>
              <div className={s.yrRail} aria-hidden="true"><span className={s.yrDot}>0{i + 1}</span></div>
              <div className={s.yrCard}>
                <span className={s.yrTime}>{x.time}</span>
                <h3 className={s.h3}>{x.name}</h3>
                <p className={s.p}>{x.body}</p>
                <div className={s.yrBar} aria-hidden="true"><span /></div>
              </div>
            </li>
          ))}
        </ol>
        <p className={s.yrNote}>These timelines represent typical B2B accounting engagements. Actual progress will vary based on your domain authority, local competition, and service scope.</p>
      </div>
    </section>
  );
}

/* 9a. Compare — Mamba "The Others vs. Mamba": two panels, icon tiles */
const STARTS = [
  { icon: "M2 12s3.6-7 10-7c2 0 3.7.7 5.1 1.6M22 12s-3.6 7-10 7c-2 0-3.7-.7-5.1-1.6M3 3l18 18M9.9 9.9a3 3 0 0 0 4.2 4.2", title: "Visibility Without Enquiries", body: "The website attracts visitors, but few are looking for the services the business wants to grow." },
  { icon: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3M8.5 8.5l5 5M13.5 8.5l-5 5", title: "Services That Are Hard to Find", body: "High-value services lack dedicated content, search visibility or clear positioning on the website." },
  { icon: "M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5", title: "Unclear Marketing Priorities", body: "Marketing activity continues without a clear connection to the business\u2019s growth goals." },
];
const WITH_US = [
  { icon: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", title: "The Right Clients in Focus", body: "We target the search terms, services and markets that matter most to your business." },
  { icon: "M3 4h18v16H3zM3 9h18M9 9v11", title: "A Website That Reflects Your Expertise", body: "We improve your website\u2019s structure, content and search visibility so potential clients can find and understand what you offer." },
  { icon: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11", title: "A Clear, Measurable Strategy", body: "We use search performance and enquiry data to prioritize improvements that support your business goals." },
];

export function Compare() {
  const col = (items: typeof STARTS) => (
    <ul className={s.cmpItems}>
      {items.map((x) => (
        <li key={x.title}>
          <span className={s.cmpIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={x.icon} /></svg>
          </span>
          <p><strong>{x.title}</strong> &ndash; {x.body}</p>
        </li>
      ))}
    </ul>
  );
  return (
    <section className={`${s.navy} ${s.sec}`} data-nav="dark" aria-labelledby="cmp-h">
      <div className={s.wrap}>
        <div className={s.cmpHead}>
          <h2 id="cmp-h" className={s.cmpH2}>Your Practice&rsquo;s New Competitive Edge</h2>
          <Btn href="/contact">Talk With an Expert</Btn>
        </div>
        <p className={s.cmpLead}>Many accounting firms have put time and money into their websites but haven&rsquo;t seen as many inquiries as they hoped. Improving results usually starts by figuring out what&rsquo;s missing and choosing where to focus.</p>
        <div className={s.cmpPanels}>
          <div className={`${s.cmpPanel} ${s.cmpThem}`}>
            <h3 className={s.cmpTitle}>Where Businesses Often Start</h3>
            {col(STARTS)}
          </div>
          <div className={`${s.cmpPanel} ${s.cmpUs}`}>
            <h3 className={s.cmpTitle}>With<br /><span className={s.nowrap}>Scale SEO</span></h3>
            {col(WITH_US)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 9. Why choose — Mamba: heading top, image left, label + 2x2 ruled points right */
export function Why() {
  return (
    <section className={`${s.navy} ${s.sec}`} data-nav="dark" aria-labelledby="why-h">
      <div className={s.wrap}>
        <div className={s.whyHead}>
          <h2 id="why-h" className={s.h2}>Why Accounting Firms Choose Scale SEO</h2>
        </div>
        <div className={s.whyGrid}>
          <div className={s.whyImg}>
            <Image src="/images/calgary-skyline-bw.webp" alt="Black and white panorama of the downtown Calgary skyline" fill sizes="(max-width: 900px) 100vw, 620px" />
          </div>
          <div>
            <p className={s.whyLabel}>What sets us apart.</p>
            <div className={s.whyPoints}>
              {whyPoints.map((p) => (
                <div key={p.title} className={s.whyPoint}>
                  <span className={s.whyIcon}><Icon d={p.icon} /></span>
                  <h3 className={s.h3}>{p.title}</h3>
                  <p className={s.p}>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 10. Testimonials — card grid */
export function Reviews() {
  const items = testimonials.filter((t) => !t.placeholder || process.env.NODE_ENV !== "production");
  if (!items.length) return null;
  return (
    <section className={`${s.white} ${s.sec}`} aria-labelledby="rev-h">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <Eyebrow>Testimonials</Eyebrow>
            <h2 id="rev-h" className={s.h2}>What Clients Say</h2>
          </div>
          <p className={s.p}>Clients rate 5 stars on Google, reflecting their trust and satisfaction with the work.</p>
        </div>
        <div className={`${s.reviews} ${items.length > 2 ? s.cols3 : s.cols2}`}>
          {items.map((t) => (
            <figure key={t.name} className={s.review}>
              <span className={s.stars} aria-label="5 out of 5 stars">★★★★★</span>
              <blockquote className={s.reviewQuote}>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className={s.small}><strong>{t.name}</strong><br />{t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 11. FAQ — heading left, accordion right */
const FAQ_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
function faqRich(t: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of t.matchAll(FAQ_LINK)) {
    if (m.index! > last) out.push(t.slice(last, m.index));
    out.push(<Link key={m.index} href={m[2]} className={s.inlineLink}>{m[1]}</Link>);
    last = m.index! + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
}

export function Faq({ faqs, schema = true }: { faqs: { q: string; a: string[] }[]; schema?: boolean }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.map((x) => x.replace(FAQ_LINK, "$1")).join(" ") } })) };
  return (
    <section className={`${s.grey} ${s.sec}`} id="faq" aria-labelledby="faq-h">
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <div className={`${s.wrap} ${s.faq}`}>
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-h" className={s.h2}>Frequently Asked Questions</h2>
          <Btn href={CAL} external tone="navy">Speak to an Expert</Btn>
        </div>
        <div className={s.acc}>
          {faqs.map((f, i) => (
            <details key={f.q} className={s.accItem} name="home-faq" open={i === 0}>
              <summary className={s.accSum}>
                <h3 className={s.accQ}>{f.q}</h3>
                <span className={s.plus} aria-hidden="true" />
              </summary>
              <div className={s.stack}>{f.a.map((p) => <p key={p} className={s.p}>{faqRich(p)}</p>)}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 12. Blog */
export function Blog() {
  const latest = posts.slice(0, 3);
  if (!latest.length) return null;
  return (
    <section className={`${s.white} ${s.sec}`} id="blog" aria-labelledby="blog-h">
      <div className={s.wrap}>
        <div className={s.head}>
          <div>
            <Eyebrow>Recent Articles</Eyebrow>
            <h2 id="blog-h" className={s.h2}>SEO Insights for Accounting Firms</h2>
          </div>
          <div className={s.headSide}>
            <p className={s.p}>Practical resources covering SEO, Google Ads, website development, and client acquisition for accounting practices.</p>
            <Btn href="/blog" tone="navy">View All Resources</Btn>
          </div>
        </div>
        <div className={`${s.blog} ${s.cols3}`}>
          {latest.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      </div>
    </section>
  );
}

/* 13. Closing CTA — contained navy panel */
export function Cta() {
  return (
    <section className={`${s.white} ${s.ctaSec}`} id="contact">
      <div className={s.wrap}>
        <div className={s.ctaBox} data-nav="dark">
          <HeroMark className={s.ctaMark} />
          <Eyebrow>Contact</Eyebrow>
          <h2 className={s.h2}>Let&rsquo;s talk about your business.</h2>
          <p className={s.p}>Whether you&rsquo;re an accounting firm or another type of business, we&rsquo;d love to learn about your objectives and where you want to go from here.</p>
          <p className={s.p}>Just let us know what you&rsquo;re aiming for and we&rsquo;ll go through whether Scale SEO is the right option for you.</p>
          <Btn href={CAL} external>Book a Strategy Call</Btn>
        </div>
      </div>
    </section>
  );
}

const HANDS_ON = [
  "You\u2019ll have direct access to your SEO strategist",
  "We keep improving your website and content over time",
  "Our services are flexible, so you can work with us month to month",
  "We\u2019ll check in with regular strategy calls and provide clear reports",
  "We focus on bringing you qualified enquiries and helping your business grow over the long term",
];
export function HandsOn() {
  return (
    <section className={`${s.grey} ${s.sec}`} aria-labelledby="hands-h">
      <div className={s.wrap}>
        <div className={s.handsGrid}>
          <div className={s.handsIntro}>
            <Eyebrow>How We Work</Eyebrow>
            <h2 id="hands-h" className={s.h2}>A Hands-On Approach to SEO</h2>
            <p className={s.statement}>We only take on a few clients at a time, which lets us stay closely involved in every campaign.</p>
            <p className={s.p}>Rather than passing recommendations between account managers, writers, and developers, we take responsibility for both strategy and implementation.</p>
          </div>
          <div className={s.handsCard}>
            <ul className={s.handsList}>
              {HANDS_ON.map((t) => (
                <li key={t}>
                  <span className={s.handsTick} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className={s.handsNote}>We do what your business actually needs, not just what&rsquo;s included in a standard package.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
