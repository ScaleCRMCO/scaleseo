import type { Metadata } from "next";

const BASE = "https://scaleseo.co";
export const DEFAULT_SHARE_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Scale SEO — SEO for accounting firms and professional services" };

type Extra = {
  image?: string | { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

// Fills a page's Open Graph and Twitter tags from its own title, description
// and canonical, so social previews always match the page. Anything the page
// already sets in openGraph / twitter wins.
export function withShare(m: Metadata, extra: Extra = {}): Metadata {
  const t = m.title;
  const title = typeof t === "string" ? t : t && typeof t === "object" && "absolute" in t ? t.absolute : undefined;
  const description = m.description ?? undefined;
  const canonical = m.alternates?.canonical;
  const path = typeof canonical === "string" ? canonical : canonical instanceof URL ? canonical.pathname : undefined;
  const url = path ? (path === "/" ? BASE : `${BASE}${path}`) : undefined;
  const og = (m.openGraph ?? {}) as Record<string, unknown>;
  const images = og.images ?? [extra.image ?? DEFAULT_SHARE_IMAGE];
  const type = extra.type ?? "website";

  return {
    ...m,
    openGraph: {
      siteName: "Scale SEO",
      locale: "en_CA",
      type,
      ...(type === "article" && extra.publishedTime ? { publishedTime: extra.publishedTime } : {}),
      ...(type === "article" && extra.modifiedTime ? { modifiedTime: extra.modifiedTime } : {}),
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(url ? { url } : {}),
      ...og,
      images,
    } as Metadata["openGraph"],
    twitter: {
      card: "summary_large_image",
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images,
      ...(m.twitter ?? {}),
    } as Metadata["twitter"],
  };
}
