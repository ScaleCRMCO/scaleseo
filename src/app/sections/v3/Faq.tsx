import Link from "next/link";
import s from "./v3.module.css";
import { Btn, Eyebrow } from "./ui";

const CAL = "https://cal.com/corbinjensen-scaleseo/30min";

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

export function Faq({ faqs, schema = true, title = "Frequently Asked Questions" }: { faqs: { q: string; a: string[] }[]; schema?: boolean; title?: string }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.map((x) => x.replace(FAQ_LINK, "$1")).join(" ") } })) };
  return (
    <section className={`${s.grey} ${s.sec}`} id="faq" aria-labelledby="faq-h">
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <div className={`${s.wrap} ${s.faq}`}>
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-h" className={s.h2}>{title}</h2>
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
