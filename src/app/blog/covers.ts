// Cover image per post (card thumbnail, article hero and schema image).
// fill: true stretches the image across the full cover width (photos);
// otherwise it sits centred on navy (3D illustrations).
// bg: colour behind a centred image when it isn't the site navy, so the
// edges blend into the graphic's own background.
// hero: a different (wide) image for the article page; cards and sharing keep src.
// natural: the article hero shows the whole image at its own proportions
// (wide banners) instead of the fixed hero height.
// position: object-position for every crop of a filled photo (e.g. "left top") when
// a filled photo has something near its edge that must stay visible.
export const covers: Record<string, { src: string; width: number; height: number; alt: string; fill?: boolean; bg?: string; position?: string; natural?: boolean; hero?: { src: string; width: number; height: number; alt: string } }> = {
  "geo-vs-seo-vs-aeo": {
    src: "/images/blog-geo-vs-seo-vs-aeo.webp",
    width: 1200,
    height: 900,
    bg: "#031B36",
    alt: "GEO vs SEO vs AEO in white text above the ChatGPT, Google and Gemini logos, on a navy background with the Scale SEO logo",
  },
  "answer-engine-optimization": {
    src: "/images/blog-aeo-cover-v2.webp",
    width: 1200,
    height: 900,
    fill: true,
    alt: "Hand holding a phone showing an AI assistant prompt with ChatGPT, Gemini, Claude and Perplexity icons, in front of the Scale SEO logo",
    hero: { src: "/images/blog-aeo-hero-ai-overview.webp", width: 1600, height: 600, alt: "Google AI Overview answering the search “who is the best accountant in Canada?” with recommended accounting firms and cited sources from Chambers, Trustpilot and Clutch" },
  },
  "why-google-maps-rankings-change-by-location": {
    src: "/images/blog-google-maps-rankings-banner.webp",
    width: 1600,
    height: 600,
    bg: "#031B36",
    natural: true,
    alt: "Local Falcon ranking grid showing Scale SEO ranking in the top three across parts of southwest Calgary and outside the top 20 in northeastern neighbourhoods.",
  },
  "seo-for-professional-services": {
    src: "/images/blog-seo-for-professional-services-cover.webp",
    width: 1600,
    height: 1083,
    fill: true,
    alt: "Smiling professional working at a laptop and taking notes, representing SEO for professional service firms",
  },
  "what-does-an-seo-agency-do-for-accountants": {
    src: "/images/blog-what-does-an-seo-agency-do-for-accountants.webp",
    width: 2000,
    height: 1083,
    fill: true,
    alt: "Aerial view of downtown Vancouver office towers at sunset, representing SEO agency work for accounting firms",
  },
  "accounting-firm-website-structure": {
    src: "/images/blog-accounting-firm-website-structure.webp",
    width: 2000,
    height: 1083,
    fill: true,
    alt: "Black and white view of downtown Toronto with the CN Tower and an elevated expressway, representing accounting firm website structure",
  },
  "accounting-firm-marketing": {
    src: "/images/vancouver-aerial-bw.webp",
    width: 1200,
    height: 900,
    fill: true,
    alt: "Black and white aerial view of downtown Vancouver, representing accounting firm marketing",
  },
  "how-to-rank-business-across-canada": {
    src: "/images/toronto-cn-tower.webp",
    width: 2000,
    height: 1083,
    fill: true,
    alt: "Black and white street view of downtown Toronto with the CN Tower, representing ranking a business across Canada",
  },
  "why-business-not-showing-on-google-calgary": {
    src: "/images/blog-why-business-not-showing-on-google-calgary.webp",
    width: 1600,
    height: 1083,
    alt: "3D blue map location pin on a navy background, representing local search visibility in Calgary",
  },
  "how-long-does-seo-take": {
    src: "/images/blog-how-long-does-seo-take.webp",
    width: 1600,
    height: 1083,
    alt: "3D blue clock on a navy background, representing how long SEO takes",
  },
  "seo-cost-canada": {
    src: "/images/blog-seo-cost-canada.webp",
    width: 1600,
    height: 1083,
    alt: "Stack of 3D gold dollar coins on a navy background, representing SEO pricing in Canada",
  },
  "how-accounting-firms-rank-on-google-in-canada": {
    src: "/images/blog-how-accounting-firms-rank-on-google-in-canada.webp",
    width: 1600,
    height: 1083,
    alt: "Laptop showing an SEO site health dashboard, representing how accounting firms rank on Google",
  },
};

export const coverUrl = (slug: string) =>
  covers[slug] ? `https://scaleseo.co${covers[slug].src}` : undefined;
