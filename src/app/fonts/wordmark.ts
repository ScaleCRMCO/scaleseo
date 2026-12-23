import localFont from "next/font/local";

// Righteous (SIL Open Font License), self-hosted. Used only for the Scale SEO
// wordmark: the nav logo and the large wordmark in the homepage blog section.
export const wordmarkFont = localFont({ src: "./Righteous-Regular.woff2", weight: "400", display: "swap", variable: "--font-wordmark" });
