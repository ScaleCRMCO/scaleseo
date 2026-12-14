import type { Metadata } from "next";
import { withShare } from "../../lib/share";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import HeroMark from "../sections/home/HeroMark";
import v from "../sections/v3/v3.module.css";
import { Btn } from "../sections/v3/ui";
import styles from "./page.module.css";

const TITLE = "Frequently Asked Questions | Scale SEO";
const DESC = "Answers to common questions about working with Scale SEO, including pricing, timelines, contracts, reporting, and SEO for accounting firms.";

export const metadata: Metadata = withShare({
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/faq" },
});

// An answer is a list of paragraphs and bullet lists; [text](/path) becomes a link
type Block = string | { ul: string[] };
type Q = { q: string; a: Block[] };

const groups: { title: string; items: Q[] }[] = [
  {
    title: "Working With Scale SEO",
    items: [
      { q: "1. Why does Scale SEO specialize in accounting firms?", a: [
        "Accounting firms have different growth priorities from most businesses.",
        "A firm may want more corporate tax clients, ongoing bookkeeping relationships, or established businesses seeking financial advice. Those services require different search strategies.",
        "Through our work with accounting firms in Canada and Australia, we’ve developed practical experience in how accounting services are searched for, explained, and compared online.",
        "That experience helps us build strategies around the work a firm actually wants more of, rather than simply chasing higher website traffic.",
        "You can learn more about our [SEO work with accounting firms](/industries/accounting-firms).",
      ] },
      { q: "2. Do you work with businesses outside the accounting industry?", a: [
        "Yes.",
        "Accounting is our primary specialty, but we also work with selected professional service businesses, consultants, and established contractors.",
        "We look for businesses where search visibility can lead to valuable, long-term client relationships.",
        "Before accepting a project, we consider the business, its goals, and whether our experience is a good fit.",
      ] },
      { q: "3. Who will actually manage our campaign?", a: [
        "You’ll work directly with Corbin Jensen, the founder of Scale SEO.",
        "Corbin is responsible for campaign strategy and remains involved in the technical work, content development, website improvements, and performance reviews.",
        "We don’t use a traditional agency model where a salesperson introduces you to an account manager who then passes the work to someone else.",
        "Keeping our client roster selective allows us to remain closely involved in each engagement.",
        "[Meet Corbin Jensen](/corbin-jensen).",
      ] },
      { q: "4. Do you work with competing accounting firms?", a: [
        "We take potential conflicts seriously.",
        "Before accepting a new accounting client, we review the firm’s location, target services, and the types of clients it wants to attract.",
        "Our policy is to avoid working with directly competing accounting firms targeting the same services and customers within the same market.",
        "This doesn’t prevent us from working with accounting firms in different cities or with firms serving different client groups.",
        "We discuss any possible conflicts before beginning an engagement.",
      ] },
      { q: "5. Can we work with Scale SEO if we’re outside Calgary?", a: [
        "Absolutely.",
        "Scale SEO is based in Calgary, Alberta, but we work with businesses across Canada and Australia.",
        "Our work is managed remotely, with direct communication, regular strategy discussions, and access to the information you need throughout the engagement.",
        "For accounting firms, we also consider the local tax system, business environment, and terminology relevant to the market they serve.",
        "You don’t need to be based in Calgary to work with us.",
      ] },
    ],
  },
  {
    title: "Pricing & Agreements",
    items: [
      { q: "6. How much does monthly SEO cost?", a: [
        "Our comprehensive monthly SEO management starts at $3,000 CAD per month, excluding applicable taxes.",
        "Every engagement is scoped around your website, competition, target services, and the work required to reach your goals.",
        "Some businesses need a complete SEO campaign. Others may benefit from a smaller, more focused engagement, which can be quoted separately.",
        "We explain the proposed work and investment before you commit.",
        "Australian engagements are quoted separately in AUD.",
        "You can find more information on our [pricing page](/pricing).",
      ] },
      { q: "7. What’s included in a monthly SEO engagement?", a: [
        "Our SEO management brings together the work needed to improve your search presence.",
        "Depending on your website and priorities, this can include:",
        { ul: [
          "SEO strategy, keyword research, and competitor analysis",
          "Technical SEO and website improvements",
          "Service-page development and content strategy",
          "Local and national search optimization",
          "Digital PR and relevant authority building",
          "AI search optimization",
          "Performance monitoring and reporting",
          "Regular strategy discussions",
        ] },
        "We don’t sell rigid packages based on a set number of keywords or blog articles each month.",
        "Instead, we prioritize the work that makes sense for your business.",
        "[Explore our SEO services](/services/seo).",
      ] },
      { q: "8. Do we need to sign a long-term contract?", a: [
        "No.",
        "Our ongoing SEO engagements operate on month-to-month agreements.",
        "SEO takes time, and we encourage businesses to approach it as a long-term investment. But we don’t believe that requires locking clients into lengthy contracts.",
        "We establish the scope, priorities, and monthly investment before starting.",
        "Our aim is to build relationships through the quality of our work, not contractual pressure.",
      ] },
      { q: "9. Will we own our website, content, and accounts?", a: [
        "Yes.",
        "Your website, content, business data, and digital accounts remain yours.",
        "We believe businesses should retain control of the assets they invest in, including their website, Google Analytics, Google Search Console, and Google Business Profile.",
        "If our engagement ends, we don’t hold your website or accounts hostage.",
        "Any specific third-party software or licensing arrangements are discussed before they’re introduced.",
      ] },
      { q: "10. Are website development and Google Ads included in SEO management?", a: [
        "Ongoing website improvements can form part of your monthly SEO engagement.",
        "For example, we may update service pages, improve navigation, resolve technical issues, or make changes to existing content.",
        "A complete website redevelopment is a larger project and is generally quoted separately.",
        "Google Ads management is also scoped separately where required. Advertising spend and other approved external costs aren’t automatically included in an SEO retainer.",
        "We’ll explain what’s included before work begins.",
      ] },
    ],
  },
  {
    title: "SEO Strategy & Results",
    items: [
      { q: "11. How long does SEO take to produce results?", a: [
        "Most businesses should allow several months before expecting meaningful SEO progress.",
        "Some improvements can become visible within the first three months. For many campaigns, six months is a more realistic point to assess whether the work is gaining momentum.",
        "More competitive markets or websites that need substantial redevelopment may take longer.",
        "The timeline depends on your starting position, the competition, and the work required.",
        "We’ll explain what we expect to achieve in the early stages and review progress as the campaign develops.",
        "We don’t promise first-page rankings by a certain date.",
      ] },
      { q: "12. What happens during the first 90 days?", a: [
        "We start by understanding your business and reviewing its existing search presence.",
        "That includes your website, important services, competitors, technical condition, and the searches potential clients use to find businesses like yours.",
        "From there, we establish priorities and begin implementing improvements.",
        "Depending on your needs, the first 90 days may involve technical fixes, service-page updates, internal linking, content development, and improvements to tracking.",
        "Some businesses already have a strong website and can move into growth work sooner. Others need more groundwork.",
        "We focus on the changes that will give your campaign a stronger foundation.",
      ] },
      { q: "13. How do you measure whether SEO is working?", a: [
        "Rankings and website traffic matter, but they don’t tell the full story.",
        "We review several measures, including:",
        { ul: [
          "Google Search impressions and organic clicks",
          "Search visibility for relevant services",
          "Organic traffic to important website pages",
          "Enquiries and other tracked conversions",
          "Changes in the quality of leads",
          "Progress against your firm’s business priorities",
        ] },
        "For an accounting firm, ten enquiries from established businesses looking for corporate tax or advisory support may be more valuable than hundreds of visits from people searching for free tax advice.",
        "We look at search performance alongside the type of business you’re trying to attract.",
      ] },
      { q: "14. Can you guarantee first-page Google rankings?", a: [
        "No, and we’d be cautious of any agency that does.",
        "Google’s search results are influenced by many factors, including competition, website relevance, content quality, and changes to its ranking systems.",
        "We can control the quality of our research, recommendations, technical work, content, and implementation.",
        "We can’t control Google’s decisions.",
        "Our responsibility is to make informed improvements, measure the outcomes, and explain our work clearly.",
      ] },
      { q: "15. What happens if our rankings or enquiries aren’t improving?", a: [
        "We investigate why.",
        "That may involve reviewing changes in search demand, competitor activity, technical performance, content, rankings, or the way visitors interact with your website.",
        "Not every adjustment leads to immediate growth, and some approaches need to change as new information becomes available.",
        "We’ll explain what the data shows, what we’ve learned, and what we recommend doing next.",
        "We believe clients deserve honest reporting, including when progress is slower than expected.",
      ] },
      { q: "16. Can SEO help us attract larger accounting clients rather than more personal tax returns?", a: [
        "Yes. That’s an important part of our approach to accounting SEO.",
        "Not every accounting firm wants more individual tax clients.",
        "Some want to attract incorporated businesses, develop recurring bookkeeping relationships, or expand corporate tax and fractional CFO services.",
        "We build campaigns around those priorities.",
        "That may involve improving dedicated service pages, developing relevant content, and targeting searches that reflect the needs of those clients.",
        "The objective is to bring your firm more relevant opportunities, not simply more visitors.",
        "Our [Jensen CPA case study](/results/jensen-cpa) provides an example of this approach.",
      ] },
    ],
  },
  {
    title: "Your Website & Content",
    items: [
      { q: "17. Do we need a new website before starting SEO?", a: [
        "Not necessarily.",
        "Many existing websites can be improved without starting again.",
        "If your website has a solid technical foundation, we may recommend updating important pages, improving navigation, adding useful content, or addressing specific problems.",
        "If the website is outdated, difficult to maintain, or preventing the business from presenting its services properly, a redevelopment may make more sense.",
        "We’ll review your current website before recommending either approach.",
        "You can learn more about our [website development services](/services/web-development).",
      ] },
      { q: "18. Do you write content for accounting firms?", a: [
        "Yes, with an important distinction.",
        "We help develop service pages, educational articles, website copy, and supporting resources designed around genuine search opportunities.",
        "However, accounting and tax advice must be accurate.",
        "We work from reliable sources and the firm’s own expertise. Technical information, professional opinions, and tax-related claims should be reviewed by a qualified member of your accounting team before publication.",
        "Our role is to help make your firm’s knowledge clear, useful, and accessible to prospective clients.",
      ] },
      { q: "19. Do you help businesses appear in AI search results?", a: [
        "Yes.",
        "AI search optimization is part of our broader approach to improving online visibility.",
        "This can include clearer website content, structured data, consistent business information, stronger authority signals, and making important information easier for search engines and AI-powered systems to understand.",
        "However, no agency can guarantee that ChatGPT, Google AI Overviews, or another platform will recommend a particular business.",
        "We focus on improving the quality, clarity, and credibility of your online presence rather than promising placements we can’t control.",
      ] },
      { q: "20. Can you work with our existing marketing team or website developer?", a: [
        "Yes.",
        "We can work alongside your internal staff, marketing partners, or existing developer.",
        "Where appropriate access is available, we prefer to implement SEO improvements directly. This helps reduce delays between identifying a problem and putting the solution into place.",
        "For larger development tasks or changes involving other systems, we’re happy to coordinate with the people already responsible for your website.",
        "The objective is to make the work easier, not create unnecessary complications.",
      ] },
    ],
  },
];

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
function rich(t: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of t.matchAll(LINK)) {
    if (m.index! > last) out.push(t.slice(last, m.index));
    out.push(<Link key={m.index} href={m[2]} className={v.inlineLink}>{m[1]}</Link>);
    last = m.index! + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
}
const plain = (b: Block) => (typeof b === "string" ? b.replace(LINK, "$1") : b.ul.join("; ") + ".");
const slug = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": "https://scaleseo.co/faq#webpage",
      url: "https://scaleseo.co/faq",
      name: TITLE,
      description: DESC,
      isPartOf: { "@id": "https://scaleseo.co/#website" },
      publisher: { "@id": "https://scaleseo.co/#organization" },
      breadcrumb: { "@id": "https://scaleseo.co/faq#breadcrumb" },
      inLanguage: "en-CA",
      mainEntity: groups.flatMap((g) => g.items).map((f) => ({
        "@type": "Question",
        name: f.q.replace(/^\d+\.\s*/, ""),
        acceptedAnswer: { "@type": "Answer", text: f.a.map(plain).join(" ") },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://scaleseo.co/faq#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://scaleseo.co/" },
        { "@type": "ListItem", position: 2, name: "FAQ", item: "https://scaleseo.co/faq" },
      ],
    },
  ],
};

export default function FaqPage() {
  return (
    <main className={`v2 ${v.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={`${v.white} ${styles.hero}`}>
        <div className={v.wrap}>
          <div className={styles.crumbs}>
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ" }]} schema={false} />
          </div>
          <div className={styles.labelled}>
            <span className={styles.sideLabel}>FAQ</span>
            <div>
              <h1 className={styles.h1}>Good Questions Deserve Straight Answers.</h1>
              <div className={styles.cols2}>
                <p className={v.p}>Hiring an SEO agency is a meaningful investment. You should know who you&rsquo;re working with, what you&rsquo;re paying for, and what to expect along the way.</p>
                <p className={v.p}>We&rsquo;ve answered some of the questions we hear most often from accounting firms and professional service businesses considering Scale SEO.</p>
              </div>
              <ul className={styles.jump}>
                {groups.map((g) => <li key={g.title}><a href={`#${slug(g.title)}`}>/ {g.title}</a></li>)}
              </ul>
            </div>
          </div>
        </div>
      </header>

      {groups.map((g, gi) => (
        <section key={g.title} id={slug(g.title)} className={`${gi % 2 ? v.white : v.grey} ${v.sec} ${styles.group}`}>
          <div className={`${v.wrap} ${v.faq}`}>
            <div>
              <span className={styles.groupNum}>/ 0{gi + 1}</span>
              <h2 className={v.h2}>{g.title}</h2>
            </div>
            <div className={v.acc}>
              {g.items.map((f, i) => (
                <details key={f.q} className={v.accItem} name={`faq-${gi}`} open={i === 0}>
                  <summary className={v.accSum}>
                    <h3 className={v.accQ}>{f.q}</h3>
                    <span className={v.plus} aria-hidden="true" />
                  </summary>
                  <div className={v.stack}>
                    {f.a.map((b, j) =>
                      typeof b === "string"
                        ? <p key={j} className={v.p}>{rich(b)}</p>
                        : <ul key={j} className={styles.list}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className={`${v.white} ${v.ctaSec}`} style={{ paddingTop: 40 }}>
        <div className={v.wrap}>
          <div className={v.ctaBox} data-nav="dark">
            <HeroMark className={v.ctaMark} />
            <h2 className={v.h2}>Still Have Questions?</h2>
            <div className={v.p}>
              <p>Every accounting firm has different priorities, and not every answer fits neatly into an FAQ.</p>
              <p>Whether you&rsquo;re looking to improve your current search performance, attract a different type of client, or understand what a realistic SEO campaign would involve, we&rsquo;re happy to discuss your situation.</p>
              <p>We&rsquo;ll review where your business stands, what you&rsquo;re looking to achieve, and whether Scale SEO is the right fit.</p>
            </div>
            <Btn href="/contact">Book a Consultation</Btn>
            <p className={styles.ctaNote}>No complicated sales process. Just a conversation about your business and the work worth doing.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
