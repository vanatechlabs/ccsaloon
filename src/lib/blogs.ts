import { BLOGS } from "@/data/blogs";

// Articles from Admin → Website Section → Blogs → HiGlow (the CityCalls API).
// Refreshed every minute; if the API can't be reached the site shows its own
// bundled articles, so /blogs never breaks.
const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1").replace(/\/$/, "");
const REVALIDATE_SECONDS = 60;

export interface BlogSummary {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  publishedAt?: string;
  readingMinutes: number;
}

export interface BlogPost extends BlogSummary {
  h1Title: string;
  // Rich text HTML (cleaned by the API).
  content: string;
  metaKeywords: string;
  metaTitle: string;
  metaDescription: string;
  canonicalTag: string;
  ogTitle: string;
  ogImage: string;
  openGraphTags: string;
  schemaMarkup: string;
  updatedAt?: string;
}

const paragraphs = (text: string) => text.split(/\n{2,}/).map((p) => `<p>${p.trim()}</p>`).join("");
const minutesOf = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200));

// The bundled articles in the API's shape (fallback only).
function bundled(): BlogPost[] {
  return BLOGS.map((b, i) => ({
    _id: b.id,
    slug: b.slug,
    title: b.title,
    h1Title: "",
    excerpt: b.excerpt,
    content: paragraphs(b.content),
    author: "HiGlow Team",
    category: b.category,
    image: b.image,
    imageAlt: b.title,
    featured: i === 0,
    publishedAt: new Date(b.date).toISOString(),
    readingMinutes: minutesOf(b.content),
    metaKeywords: "",
    metaTitle: "",
    metaDescription: "",
    canonicalTag: "",
    ogTitle: "",
    ogImage: "",
    openGraphTags: "",
    schemaMarkup: "",
  }));
}

async function api<T>(path: string): Promise<{ ok: true; data: T } | { ok: false; notFound: boolean }> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["higlow-blogs"] },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { ok: false, notFound: res.status === 404 };
    const body = (await res.json()) as { data: T };
    return { ok: true, data: body.data };
  } catch {
    return { ok: false, notFound: false };
  }
}

export async function listBlogs(): Promise<BlogSummary[]> {
  const res = await api<BlogSummary[]>("/public/websites/higlow/blogs");
  return res.ok ? res.data : bundled();
}

// null: no published article with this slug.
export async function getBlog(slug: string): Promise<BlogPost | null> {
  const res = await api<BlogPost>(`/public/websites/higlow/blogs/${encodeURIComponent(slug)}`);
  if (res.ok) return res.data;
  if (res.notFound) return null;
  return bundled().find((b) => b.slug === slug) ?? null;
}

// "22 Dec 2026"
export function blogDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}
