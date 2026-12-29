import Image from "next/image";
import Link from "next/link";
import { covers } from "./covers";
import styles from "./PostCard.module.css";

const monthYear = (iso: string) =>
  new Date(iso).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Edmonton" });

// Article card, same style as the homepage blog cards: inset cover,
// category + date, title and "Read more". Navy border on the white blog page.
export default function PostCard({
  post,
  headingLevel = "h3",
}: {
  post: { slug: string; title: string; category: string; date: string; description?: string; readTime?: string };
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const cover = covers[post.slug];
  return (
    <Link href={`/blog/${post.slug}`} className={styles.card}>
      <div className={`${styles.image} ${cover?.fill ? styles.fill : ""}`} style={cover?.bg ? { background: cover.bg } : undefined}>
        {cover && (
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 900px) 100vw, 420px" style={cover.position ? { objectPosition: cover.position } : undefined} />
        )}
      </div>
      <span className={styles.meta}><strong>{post.category}</strong><span>{monthYear(post.date)}</span></span>
      <Heading className={styles.title}>{post.title}</Heading>
      <span className={styles.more}>Read more</span>
    </Link>
  );
}
