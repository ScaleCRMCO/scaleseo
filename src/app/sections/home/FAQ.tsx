import styles from "./FAQ.module.css";

// Each answer is a list of paragraphs; the FAQPage schema joins them.
export const faqs: { q: string; a: string[] }[] = [
  {
    q: "What does Scale SEO specialize in?",
    a: [
      "Scale SEO is an independent digital marketing agency based in Calgary, Alberta, specializing in search engine optimization.",
      "We offer [SEO services](/services/seo), website development, AI search optimization, and Google Ads management. We have experience helping accounting firms, professional service providers, and established businesses attract new clients.",
    ],
  },
  {
    q: "Who will manage my SEO campaign?",
    a: [
      "[Corbin Jensen](/corbin-jensen), our founder and Principal SEO Strategist, manages every campaign personally.",
      "Corbin takes care of your strategy, website improvements, content development, and performance reviews. We work with a limited number of clients so we can stay closely involved.",
    ],
  },
  {
    q: "Do you only work with accounting firms?",
    a: [
      "No. While we specialize in [SEO for accounting firms, we also have experience with](/industries/accounting-firms) consulting, construction, plumbing, tree care, and other service-based businesses.",
      "We help companies attract customers through organic search, whether they serve a local area or work across the country.",
    ],
  },
  {
    q: "Do you provide local SEO services in Calgary?",
    a: [
      "Yes. We help Calgary businesses get noticed on Google Search and Google Maps by optimizing Google Business Profiles, researching local keywords, building service pages, and improving technical SEO.",
      "For businesses serving customers beyond their local market, we also provide [national SEO services](/services/national-seo).",
    ],
  },
  {
    q: "Can Scale SEO help my business appear in ChatGPT and Google AI Overviews?",
    a: [
      "Yes. We offer [AI search optimization](/services/geo), also called Generative Engine Optimization (GEO).",
      "We update your website content, technical SEO, and business details so AI-powered search platforms can find and reference your business.",
      "When possible, we track AI citations, brand mentions, and referral traffic. We can’t guarantee specific recommendations or placements.",
    ],
  },
  {
    q: "Can you build our website and manage our SEO?",
    a: [
      "Yes. We provide [website design and development](/services/web-development) alongside ongoing SEO management.",
      "We build new websites, redesign existing ones and improve service pages, navigation and technical performance. Our experience includes Webflow, WordPress and custom development using Next.js.",
    ],
  },
  {
    q: "How much does it cost to work with Scale SEO?",
    a: [
      "Our monthly SEO campaigns start at $4,000 CAD plus taxes. You pay month-to-month, with no long-term contract. Website development, standalone SEO audits, and Google Ads management are priced separately.",
      "[View Our Pricing](/pricing)",
    ],
  },
  {
    q: "How long does SEO take to produce results?",
    a: [
      "We start making improvements in the first month. How fast you see results in rankings, traffic, and inquiries depends on your website, your competition, and your target market. We check in with you every two weeks to review progress and adjust our priorities as we get new performance data.",
      "[Read Our Guide to SEO Timelines](/blog/how-long-does-seo-take)",
    ],
  },
  {
    q: "Do you work with businesses outside Canada?",
    a: [
      "Yes. Scale SEO works with businesses throughout Canada and internationally.",
      "We have managed SEO campaigns for Canadian and Australian businesses, and we welcome inquiries from companies in the United States and other countries.",
    ],
  },
  {
    q: "Can I see examples of your SEO work?",
    a: [
      "Yes. Our case studies show website improvements, search performance data, AI search visibility, and real business results from client projects.",
      "You can see our work with accounting firms, contractors, and other established businesses.",
      "[Explore Our Client Results](/results)",
    ],
  },
];

export default function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.join(" "),
      },
    })),
  };

  return (
    <section className={styles.section} id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={styles.inner}>
        {/* LEFT — big heading, sketch underneath */}
        <div className={styles.aside}>
          <h2 className={`${styles.heading} reveal-up`}>
            Frequently Asked Questions
          </h2>
        </div>

        {/* RIGHT — accordion; answers stay in the HTML for search engines */}
        <div className={styles.list}>
          {faqs.map((item, i) => (
            <details
              key={item.q}
              className={`${styles.item} reveal-up`}
              name="home-faq"
              open={i === 0}
            >
              <summary className={styles.summary}>
                <h3 className={styles.question}>{item.q}</h3>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <div className={styles.answer}>
                {item.a.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
