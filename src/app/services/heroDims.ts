// Intrinsic sizes of the service page hero images, so next/image can reserve
// space and build a srcset. A hero not listed here falls back to a plain <img>.
export const heroDims: Record<string, { width: number; height: number }> = {
  "/images/geo-ai-search-phone.webp": { width: 747, height: 1052 },
  "/images/google-ads-search-results.webp": { width: 1890, height: 1023 },
  "/images/gsc-performance-mockup-3d.webp": { width: 1448, height: 1086 },
  "/images/web-development-hero.webp": { width: 1300, height: 1592 },
  "/images/web-development-tablets.webp": { width: 891, height: 978 },
};
