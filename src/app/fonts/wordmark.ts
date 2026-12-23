import localFont from "next/font/local";

// Syne (SIL Open Font License), self-hosted variable font subset to Basic Latin.
// Used only for the Scale SEO wordmark: the nav logo and the large wordmark in
// the homepage blog section.
export const wordmarkFont = localFont({ src: "./Syne-Variable.woff2", weight: "400 800", display: "swap", variable: "--font-wordmark" });
