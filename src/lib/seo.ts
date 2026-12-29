import type { Metadata } from "next";

// SEO entries managed in Admin → SEO Manager → Add SEO Meta ("HiGlow Website"
// group), one per page path. Re-fetched at most once a minute.
const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1").replace(/\/$/, "");
const API_ORIGIN = API_BASE_URL.replace(/\/api\/v1$/, "");
const SEO_REVALIDATE_SECONDS = 60;
const SITE_NAME = "HiGlow — beauty & salon by CityCalls";

export interface HiGlowSeoMeta {
  pagePath: string;
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  openGraphTags?: string;
  schemaMarkup?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

// null when the page has no active SEO entry or the API is unreachable —
// pages then keep their own built-in metadata.
export async function fetchSeo(path: string): Promise<HiGlowSeoMeta | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/public/websites/higlow/seo/meta?path=${encodeURIComponent(path)}`, {
      next: { revalidate: SEO_REVALIDATE_SECONDS },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as { data: HiGlowSeoMeta | null };
    return payload.data ?? null;
  } catch {
    return null;
  }
}

// Pulls property/name → content out of the admin's pasted OG / Twitter tags,
// written either as <meta> tags or as one "key: value" per line.
export function parseMetaTags(html?: string): Record<string, string> {
  const tags: Record<string, string> = {};
  if (!html) return tags;
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const key = /\b(?:property|name)\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]?.toLowerCase();
    const content = /\bcontent\s*=\s*["']([^"']*)["']/i.exec(tag)?.[1];
    if (key && content !== undefined) tags[key] = content;
  }
  for (const line of html.replace(/<meta\b[^>]*>/gi, "\n").split(/\r?\n/)) {
    const match = /^\s*((?:og|twitter|article|fb):[^\s=]+?)\s*(?:=|:\s)\s*(.+?)\s*$/i.exec(line);
    if (match) tags[match[1].toLowerCase()] ??= match[2].replace(/^(["'])(.*)\1$/, "$2");
  }
  return tags;
}

// Share images as-is (no format conversion — WhatsApp skips WebP previews).
const shareImageUrl = (image: string) =>
  /^https?:\/\//i.test(image) || image.startsWith("/assets/") ? image : `${API_ORIGIN}${image.startsWith("/") ? "" : "/"}${image}`;

const asText = (value: Metadata["title"]) =>
  typeof value === "string" ? value : value && typeof value === "object" && "absolute" in value ? value.absolute : undefined;

// The page's own metadata, overridden field by field by whatever the admin
// filled in for this path. An admin title is used as written (no " | HiGlow" added).
export async function buildSeoMetadata(path: string, fallback: Metadata = {}): Promise<Metadata> {
  const seo = await fetchSeo(path);
  if (!seo) return fallback;

  const tags = parseMetaTags(seo.openGraphTags);
  const title = seo.metaTitle || asText(fallback.title);
  const description = seo.metaDescription || fallback.description || undefined;
  const image = seo.ogImage ? shareImageUrl(seo.ogImage) : tags["og:image"];
  const keywords = seo.metaKeywords?.split(",").map((k) => k.trim()).filter(Boolean);
  const fallbackImages = fallback.openGraph?.images;

  return {
    ...fallback,
    ...(seo.metaTitle ? { title: { absolute: seo.metaTitle } } : {}),
    ...(description && { description }),
    ...(keywords?.length && { keywords }),
    ...(seo.canonicalUrl && { alternates: { ...fallback.alternates, canonical: seo.canonicalUrl } }),
    openGraph: {
      ...fallback.openGraph,
      siteName: tags["og:site_name"] || SITE_NAME,
      type: tags["og:type"] === "article" ? "article" : "website",
      title: tags["og:title"] || title,
      description: tags["og:description"] || description,
      ...((tags["og:url"] || seo.canonicalUrl) && { url: tags["og:url"] || seo.canonicalUrl }),
      ...(image ? { images: [{ url: image }] } : fallbackImages ? { images: fallbackImages } : {}),
    },
    twitter: {
      ...fallback.twitter,
      card: tags["twitter:card"] === "summary" ? "summary" : "summary_large_image",
      title: tags["twitter:title"] || tags["og:title"] || title,
      description: tags["twitter:description"] || tags["og:description"] || description,
      ...((tags["twitter:image"] || image) && { images: [tags["twitter:image"] || image] }),
    },
  };
}

// The admin's Schema Markup (JSON-LD) for this path, without any <script> tag
// around it; null when there is none or it isn't valid JSON.
export async function seoSchema(path: string): Promise<string | null> {
  const seo = await fetchSeo(path);
  const raw = seo?.schemaMarkup?.replace(/<\/?script[^>]*>/gi, "").trim();
  if (!raw) return null;
  try {
    return JSON.stringify(JSON.parse(raw));
  } catch {
    return null;
  }
}
