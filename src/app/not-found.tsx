import type { Metadata } from "next";
import Link from "next/link";
import v from "./sections/v3/v3.module.css";
import { Btn, Eyebrow } from "./sections/v3/ui";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page Not Found | Scale SEO",
};

const popular = [
  { href: "/services/seo", label: "SEO Services", desc: "Monthly SEO for accounting firms and professional services." },
  { href: "/services/web-development", label: "Website Development", desc: "Custom, search-ready websites." },
  { href: "/industries", label: "Industries", desc: "The businesses we work with." },
  { href: "/results", label: "Case Studies", desc: "Results from our client work." },
  { href: "/pricing", label: "Pricing", desc: "How our engagements are priced." },
  { href: "/blog", label: "Blog & Insights", desc: "Guides on SEO for accounting firms." },
];

export default function NotFound() {
  return (
    <main className={v.page}>
      <section className={`${v.navy} ${v.sec} ${styles.hero}`} data-nav="dark">
        <div className={v.wrap}>
          <Eyebrow>Error 404</Eyebrow>
          <h1 className={v.h1}>This Page Couldn&rsquo;t Be Found</h1>
          <p className={`${v.lead} ${styles.lead}`}>
            The page you&rsquo;re looking for may have moved or no longer exists. Try one of the links below, or head back to the homepage.
          </p>
          <div className={styles.actions}>
            <Btn href="/">Back to Homepage</Btn>
            <Btn href="/contact" tone="line">Contact Us</Btn>
          </div>
        </div>
      </section>
      <section className={`${v.white} ${styles.links}`}>
        <div className={v.wrap}>
          <h2 className={styles.linksTitle}>Popular Pages</h2>
          <ul className={styles.grid}>
            {popular.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={styles.card}>
                  <span className={styles.cardTitle}>{p.label} &rarr;</span>
                  <span className={styles.cardDesc}>{p.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
