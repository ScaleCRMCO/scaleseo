import Link from "next/link";
import Image from "next/image";
import s from "./v3.module.css";
import { Btn, Corner, Eyebrow } from "./ui";
import CountUp from "../../components/CountUp";

export type Case = { href: string; client: string; services: string; image: string; metric: { from?: number; to: number; prefix?: string; suffix?: string }; metricLabel: string; metricNote?: string; summary: string; cta?: string };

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
                <Link href={c.href} className={s.textLink}>{c.cta ?? "Read case study"} <Corner /></Link>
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
