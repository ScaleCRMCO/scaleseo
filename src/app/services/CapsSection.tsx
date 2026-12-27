import v from "../sections/v3/v3.module.css";
import c from "./caps.module.css";

/* Navy band with a huge faint logo mark behind: eyebrow + H2 across the top,
   intro on the left (sticky on desktop), list of items with blue mark icons on
   the right. Used on the web development and SEO audits pages. */

const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 366 366" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="183" cy="183" r="164" strokeWidth="36" />
    <path d="M101 139 H224.5 V262" strokeWidth="38" />
  </svg>
);

export default function CapsSection({ id, eyebrow, title, lead, items }: { id: string; eyebrow: string; title: string; lead: string[]; items: { title: string; body: React.ReactNode }[] }) {
  return (
    <section className={`${v.navy} ${c.caps}`} data-nav="dark" aria-labelledby={id}>
      <div className={c.capsMark} aria-hidden="true"><Mark /></div>
      <div className={`${v.wrap} ${c.capsInner}`}>
        <span className={c.capsEyebrow}>{eyebrow}</span>
        <h2 id={id} className={`${v.h2} ${c.capsH2}`}>{title}</h2>
        <div className={c.capsGrid}>
          <div className={c.capsLead}>{lead.map((p) => <p key={p}>{p}</p>)}</div>
          <ul className={c.capsList}>
            {items.map((x) => (
              <li key={x.title}>
                <Mark className={c.capIcon} />
                <h3 className={c.capTitle}>{x.title}</h3>
                <p className={c.capBody}>{x.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
