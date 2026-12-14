import type { Metadata } from "next";
import { withShare } from "../../lib/share";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import v from "../sections/v3/v3.module.css";
import { Btn } from "../sections/v3/ui";
import b from "../blog/[slug]/page.module.css";
import g from "./page.module.css";
import { loadGuide, plainText, type Block } from "./parse";

const URL = "https://scaleseo.co/accounting-seo-guide";
const TITLE = "SEO for Accounting Firms: The Complete 2027 Guide";
const META_TITLE = "SEO for Accounting Firms: The Complete 2027 Guide | Scale SEO";
const DESC = "A practical 2027 guide to SEO for accounting firms: choosing the right clients and keywords, service pages, local SEO, content, technical SEO, AI search, and measuring results.";
const CRUMB = "SEO for Accounting Firms: The 2027 Guide";
const PUBLISHED = "2026-12-01T09:00:00-07:00";
const UPDATED = PUBLISHED;

export const metadata: Metadata = withShare({
  title: { absolute: META_TITLE },
  description: DESC,
  alternates: { canonical: "/accounting-seo-guide" },
  openGraph: { title: TITLE, description: DESC, url: URL, type: "article", images: [{ url: "/images/share/jensen-cpa-google-search-console-performance-2026.jpg", width: 1200, height: 630 }] },
});

/* Inline: **bold**, [text](href), `code` */
function inline(text: string) {
  const parts: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|`(.+?)`/g;
  let last = 0; let k = 0; let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={k++}>{inline(m[1])}</strong>);
    else if (m[2]) parts.push(/^https?:/.test(m[3])
      ? <a key={k++} href={m[3]} target="_blank" rel="noopener noreferrer" className={b.inlineLink}>{m[2]}</a>
      : <Link key={k++} href={m[3]} className={b.inlineLink}>{m[2]}</Link>);
    else if (m[4]) parts.push(<code key={k++} className={g.code}>{m[4]}</code>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "America/Edmonton" });

/* Figure 1 — example accounting website architecture */
function Diagram() {
  const services = ["Corporate Tax", "Monthly Bookkeeping", "Payroll", "Fractional CFO", "Business Advisory", "Personal Tax"];
  const others = ["Industries Served", "About and Team", "Articles and Resources", "Contact"];
  return (
    <figure className={g.fig}>
      <div className={g.tree} role="img" aria-label="Diagram of an accounting firm website: the homepage links to an accounting services hub, which links to six dedicated service pages, alongside industries, about, articles and contact pages.">
        <div className={g.nodeHome}>Homepage</div>
        <div className={g.stem} />
        <div className={g.branches}>
          <div className={g.hubCol}>
            <div className={g.nodeHub}>Accounting Services</div>
            <div className={g.stemSm} />
            <div className={g.leaves}>{services.map((s) => <span key={s} className={g.leaf}>{s}</span>)}</div>
          </div>
          {others.map((o) => <div key={o} className={g.nodeSide}>{o}</div>)}
        </div>
      </div>
      <figcaption className={g.cap}>Example structure for a firm offering several accounting services.</figcaption>
    </figure>
  );
}

function Gsc() {
  return (
    <figure className={g.fig}>
      <Image src="/images/jensen-cpa-google-search-console-performance-2026.webp" alt="Google Search Console performance report for jensencpa.ca, with impressions rising steadily from June to November 2026" width={2000} height={938} sizes="(max-width: 900px) 100vw, 760px" className={g.shot} />
      <figcaption className={g.cap}>Jensen CPA in Google Search Console, June–November 2026.</figcaption>
    </figure>
  );
}

const isStat = (x: Block) => x.t === "p" && /^\*\*\+\d+%[^*]*\*\*$/.test(x.text);
const ctaMatch = (x: Block) => (x.t === "p" ? x.text.match(/^\*\*\[(.+?)\]\((.+?)\)\*\*$/) : null);

function Body({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const x = blocks[i];
    if (x.t === "h2" && x.text === "Key Takeaways" && blocks[i + 1]?.t === "ul") {
      const ul = blocks[i + 1] as { t: "ul"; items: string[] };
      out.push(
        <section key={i} className={b.takeaways} aria-label="Key takeaways">
          <h2 className={`${b.takeLabel} ${g.takeH}`}>Key Takeaways</h2>
          <ul>{ul.items.map((t) => <li key={t}>{inline(t)}</li>)}</ul>
        </section>
      );
      i++; continue;
    }
    if (isStat(x)) {
      const stats: string[] = [];
      while (i < blocks.length && isStat(blocks[i])) { stats.push((blocks[i] as { text: string }).text.slice(2, -2)); i++; }
      i--;
      out.push(
        <div key={i} className={g.stats}>
          {stats.map((s) => { const [n, ...rest] = s.split(" "); return <p key={s}><span className={g.statN}>{n}</span><span className={g.statL}>{rest.join(" ")}</span></p>; })}
        </div>
      );
      continue;
    }
    const cta = ctaMatch(x);
    if (cta) { out.push(<div key={i} className={g.cta}><Btn href={cta[2]} tone="navy">{cta[1]}</Btn></div>); continue; }
    switch (x.t) {
      case "h2": out.push(<h2 key={i} id={x.id} className={b.sectionHeading}>{inline(x.text)}</h2>); break;
      case "h3": out.push(<h3 key={i} className={b.subheading}>{inline(x.text)}</h3>); break;
      case "ul": out.push(<ul key={i} className={b.list}>{x.items.map((t, j) => <li key={j} className={b.listItem}>{inline(t)}</li>)}</ul>); break;
      case "ol": out.push(<ol key={i} className={g.ol}>{x.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ol>); break;
      case "check": out.push(<ul key={i} className={g.check}>{x.items.map((t, j) => <li key={j}>{inline(t)}</li>)}</ul>); break;
      case "table": out.push(
        <div key={i} className={b.tableWrap}><table className={b.table}>
          <thead><tr>{x.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{x.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{inline(c)}</td>)}</tr>)}</tbody>
        </table></div>); break;
      case "fig": out.push(x.name === "diagram" ? <Diagram key={i} /> : <Gsc key={i} />); break;
      case "refs": out.push(
        <ol key={i} className={`${b.references} ${g.refs}`}>
          {x.items.map((r) => <li key={r.href} className={b.reference}><a href={r.href} target={r.href.startsWith("https://scaleseo.co") ? undefined : "_blank"} rel="noopener noreferrer">{r.title} <span aria-hidden="true">↗</span></a></li>)}
        </ol>); break;
      default: {
        const whole = /^\*\*[^*]+\*\*$/.test(x.text);
        if (whole && x.text.length < 44) out.push(<p key={i} className={g.label}>{x.text.slice(2, -2)}</p>);
        else if (whole) out.push(<p key={i} className={g.callout}>{x.text.slice(2, -2)}</p>);
        else out.push(<p key={i} className={b.paragraph}>{inline(x.text)}</p>);
      }
    }
  }
  return <>{out}</>;
}

export default function AccountingSeoGuide() {
  const blocks = loadGuide();
  const toc = blocks.filter((x): x is Extract<Block, { t: "h2" }> => x.t === "h2" && x.text !== "Key Takeaways");
  const words = plainText(blocks).split(/\s+/).length;
  const mins = Math.round(words / 230);

  // Schema supplied for the guide; URLs point at the live /accounting-seo-guide
  // address, with dates, image and word count added for Article eligibility.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${URL}#article`,
        headline: TITLE,
        description: "A practical 2027 SEO guide for accounting firms, CPAs and bookkeepers. Learn about local SEO, service pages, content, Google rankings and AI search.",
        url: URL,
        image: { "@type": "ImageObject", url: "https://scaleseo.co/images/jensen-cpa-google-search-console-performance-2026.webp", width: 2000, height: 938 },
        datePublished: PUBLISHED,
        dateModified: UPDATED,
        wordCount: words,
        mainEntityOfPage: { "@id": `${URL}#webpage` },
        author: { "@id": "https://scaleseo.co/corbin-jensen#person" },
        publisher: { "@id": "https://scaleseo.co/#organization" },
        isPartOf: { "@id": "https://scaleseo.co/#website" },
        inLanguage: "en-CA",
        articleSection: "Accounting Firm SEO",
        keywords: ["SEO for Accounting Firms", "CPA SEO", "SEO for Bookkeepers", "Accounting Firm Marketing", "Local SEO for Accountants"],
        about: [
          { "@type": "Thing", name: "Search Engine Optimization" },
          { "@type": "Thing", name: "Accounting Firms" },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: META_TITLE,
        description: "An in-depth guide to SEO for accounting firms, CPA practices and bookkeepers in 2027.",
        inLanguage: "en-CA",
        isPartOf: { "@id": "https://scaleseo.co/#website" },
        publisher: { "@id": "https://scaleseo.co/#organization" },
        mainEntity: { "@id": `${URL}#article` },
        breadcrumb: { "@id": `${URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://scaleseo.co/" },
          { "@type": "ListItem", position: 2, name: CRUMB, item: URL },
        ],
      },
    ],
  };

  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={b.hero}>
        <div className={b.wrap}>
          <div className={b.crumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: CRUMB }]} schema={false} />
          </div>
          <div className={b.head}>
            <div className={b.tags}>
              <span className={b.tag}>Guide</span>
              <span className={b.tagGrey}>{mins} min read</span>
            </div>
            <h1 className={b.title}>{TITLE}</h1>
            <p className={b.lead}>{DESC}</p>
            <div className={b.meta}>
              <Link href="/corbin-jensen" className={b.byline}>
                <span className={b.avatar}><Image src="/images/corbin-portrait.webp" alt="Corbin Jensen" fill sizes="48px" /></span>
                <span>
                  <span className={b.metaLabel}>By</span>
                  <span className={b.metaValue}>Corbin Jensen</span>
                  <span className={b.metaSub}>Founder of Scale SEO</span>
                </span>
              </Link>
              <div>
                <span className={b.metaLabel}>Updated</span>
                <span className={b.metaValue}>{fmt(UPDATED)}</span>
              </div>
              <div>
                <span className={b.metaLabel}>Read time</span>
                <span className={b.metaValue}>{mins} min</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className={`${b.wrap} ${b.layout} ${g.layout}`}>
        <aside className={`${b.side} ${g.side}`}>
          <nav aria-label="On this page" className={b.toc}>
            <span className={b.sideLabel}>On this page</span>
            <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
          </nav>
        </aside>

        <article className={b.body}>
          <details className={g.mobileToc}>
            <summary>On this page</summary>
            <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
          </details>
          <Body blocks={blocks} />

          <section className={b.authorBox} aria-label="About the author">
            <span className={b.authorImg}><Image src="/images/corbin-portrait.webp" alt="Corbin Jensen, founder of Scale SEO" fill sizes="96px" /></span>
            <div>
              <span className={b.metaLabel}>About the author</span>
              <Link href="/corbin-jensen" className={b.authorName}>Corbin Jensen</Link>
              <span className={b.metaSub}>Founder of Scale SEO</span>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
