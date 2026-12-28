"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Btn, Corner } from "../../sections/v3/ui";
import CountUp from "../../components/CountUp";
import v from "../../sections/v3/v3.module.css";
import t from "../template.module.css";
import s from "./results.module.css";

export type GeoResult = {
  name: string;
  body: string;
  note?: string;
  /** `count` animates the number when it scrolls into view. */
  stats: { value: string; label: string; count?: { from?: number; to: number; prefix?: string; suffix?: string } }[];
  href: string;
  img: string;
  alt: string;
  /** Optional service tags shown under the summary ("/ SEO"). */
  tags?: string[];
  /** Link label; defaults to "View Case Study". */
  cta?: string;
  /** Show the whole image on a dark panel instead of cropping (wide website screenshots). */
  contain?: boolean;
};

/* Case study carousel (Mamba-style): one large card at a time, text left and
   image right, neighbours peeking in. Slides are rendered three times so the
   track can loop in both directions; after each move it snaps back to the
   middle copy without animating. */
export default function GeoResults({ label, title, lead, items, button = "Explore All Client Results", id, stacked = false }: { label: string; title: string; lead: string; items: GeoResult[]; button?: string; id?: string; /** Homepage layout: image on top, text below, ruled stats with labels above blue numbers, full-width button. */ stacked?: boolean }) {
  const n = items.length;
  const slides = [...items, ...items, ...items];
  const [idx, setIdx] = useState(n);
  const [animate, setAnimate] = useState(true);
  const busy = useRef(false);
  const touchX = useRef<number | null>(null);

  const go = (d: number) => {
    if (busy.current) return;
    busy.current = true;
    setAnimate(true);
    setIdx((i) => i + d);
  };

  const onEnd = () => {
    busy.current = false;
    if (idx < n || idx >= 2 * n) {
      setAnimate(false);
      setIdx(((idx % n) + n) % n + n);
    }
  };

  useEffect(() => {
    if (!animate) {
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
      return () => cancelAnimationFrame(r);
    }
  }, [animate]);

  const active = ((idx % n) + n) % n;

  return (
    <section id={id} className={`${v.white} ${v.sec} ${s.sec} ${stacked ? s.stacked : ""}`} aria-roledescription="carousel" aria-label={title}>
      <div className={v.wrap}>
        <div className={s.head}>
          <div>
            <span className={t.secLabel}>{label}</span>
            <h2 className={v.h2}>{title}</h2>
          </div>
          <div className={s.headSide}>
            <p className={v.p}>{lead}</p>
            <Btn href="/results" tone="navy">{button}</Btn>
          </div>
        </div>
      </div>

      <div
        className={s.viewport}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        <div
          className={s.track}
          style={{ ["--i" as string]: idx, transition: animate ? undefined : "none" }}
          onTransitionEnd={(e) => { if (e.target === e.currentTarget) onEnd(); }}
        >
          {slides.map((c, i) => {
            const on = i === idx;
            return (
              <article
                key={i}
                className={`${s.card} ${on ? s.on : ""}`}
                aria-hidden={!on}
                aria-roledescription="slide"
                aria-label={`${(i % n) + 1} of ${n}`}
                style={{ transition: animate ? undefined : "none" }}
              >
                <div className={s.text}>
                  <p className={s.client}>{c.name}</p>
                  <p className={s.quote}>{c.body}</p>
                  {c.note && <p className={s.note}>{c.note}</p>}
                  {c.tags && <ul className={s.tags}>{c.tags.map((g) => <li key={g}>/ {g}</li>)}</ul>}
                  <div className={s.stats}>
                    {c.stats.map((m) => (
                      <p key={m.label} className={s.stat}>
                        <span className={s.value}>{m.count ? <CountUp from={m.count.from ?? 0} to={m.count.to} prefix={m.count.prefix} suffix={m.count.suffix} active={on} /> : m.value}</span>
                        <span className={s.label}>{m.label}</span>
                      </p>
                    ))}
                  </div>
                  <Link href={c.href} className={s.link} tabIndex={on ? 0 : -1}>{c.cta ?? "View Case Study"} <Corner /></Link>
                </div>
                <div className={`${s.media} ${c.contain ? s.mediaContain : ""}`}>
                  {c.contain && <Image src={c.img} alt="" fill sizes="300px" className={s.mediaBlur} aria-hidden="true" />}
                  <Image src={c.img} alt={on ? c.alt : ""} fill sizes="(max-width: 900px) 100vw, 480px" className={c.contain ? s.mediaShot : undefined} />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className={v.wrap}>
        <div className={s.nav}>
          <button type="button" className={s.arrow} onClick={() => go(-1)} aria-label="Previous case study">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" className={s.arrow} onClick={() => go(1)} aria-label="Next case study">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          <span className={s.count} aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
