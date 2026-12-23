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
        <svg viewBox="119 33 603 603" width="44" height="44" aria-hidden="true"><rect x="160" y="80" width="520" height="510" fill="#FEFEFE" /><path fill="#0a66c2" d="M 632.4375 546.792969 L 543.25 546.792969 L 543.25 407.074219 C 543.25 373.769531 542.652344 330.867188 496.867188 330.867188 C 451.082031 330.867188 443.304688 367.183594 443.304688 404.660156 L 443.304688 546.792969 L 354.117188 546.792969 L 354.117188 259.460938 L 439.753906 259.460938 L 439.753906 298.726562 L 440.949219 298.726562 C 458.40625 268.859375 490.878906 251.027344 525.421875 252.308594 C 615.832031 252.308594 632.492188 311.789062 632.492188 389.15625 L 632.492188 546.792969 Z M 253.433594 220.195312 C 224.847656 220.195312 201.65625 197.027344 201.65625 168.4375 C 201.65625 139.84375 224.820312 116.648438 253.402344 116.648438 C 281.988281 116.648438 305.179688 139.816406 305.179688 168.40625 C 305.179688 197 282.015625 220.195312 253.433594 220.195312 M 298.054688 546.792969 L 208.753906 546.792969 L 208.753906 259.460938 L 298.054688 259.460938 Z M 676.917969 33.773438 L 163.933594 33.773438 C 139.691406 33.515625 119.792969 52.9375 119.507812 77.183594 L 119.507812 592.417969 C 119.792969 616.695312 139.664062 636.113281 163.933594 635.859375 L 676.917969 635.859375 C 701.214844 636.171875 721.171875 616.722656 721.511719 592.417969 L 721.511719 77.15625 C 721.171875 52.851562 701.214844 33.429688 676.917969 33.742188" /></svg>
      </a>
    </section>
  );
}
