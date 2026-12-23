import Image from "next/image";
import Link from "next/link";
import styles from "./[slug]/page.module.css";

const LINKEDIN_URL = "https://www.linkedin.com/in/corbin-jensen-seo/";

// Author card at the foot of blog posts and the accounting SEO guide.
export default function AuthorCard({ role, lead }: { role: string; lead?: string }) {
  return (
    <section className={styles.authorBox} aria-label="About the author">
      <span className={styles.authorImg}>
        <Image src="/images/corbin-portrait.webp" alt="Corbin Jensen, founder of Scale SEO" fill sizes="96px" />
      </span>
      <div className={styles.authorText}>
        <span className={styles.authorLabel}>About the author</span>
        <Link href="/corbin-jensen" className={styles.authorName}>Corbin Jensen</Link>
        <span className={styles.authorRole}>{role}</span>
        {lead && <p className={styles.authorLead}>{lead}</p>}
      </div>
      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Corbin Jensen on LinkedIn" className={styles.authorLinkedin}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3v-11zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6v5.4h-4v-4.8c0-1.2 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5v4.9h-4v-11z" /></svg>
      </a>
    </section>
  );
}
