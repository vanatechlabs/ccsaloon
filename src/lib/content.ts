import DEFAULTS from "@/data/content.defaults.json";

// Everything editable on the website (Admin → Website Section → HiGlow), from
// the CityCalls API. Refreshed every minute; if the API can't be reached the
// site falls back to its own copy of the default content, so it never breaks.
export type SiteContent = typeof DEFAULTS;

// A page's top banner (About / Services / Gallery / Contact), from the admin.
export interface PageHeroContent {
  eyebrow: string;
  titleWhite: string;
  titleGold: string;
  subtitle: string;
  image: string;
}

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1").replace(/\/$/, "");
export const CONTENT_REVALIDATE_SECONDS = 60;

export async function getContent(): Promise<SiteContent> {
  try {
    const res = await fetch(`${API_BASE_URL}/public/websites/higlow/content`, {
      next: { revalidate: CONTENT_REVALIDATE_SECONDS, tags: ["higlow-content"] },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { data?: Partial<Record<keyof SiteContent, unknown>> };
    const saved = body.data ?? {};
    // A section the API didn't send (or sent broken) keeps its default, and a
    // field added after the section was saved gets its default value.
    return Object.fromEntries(
      (Object.keys(DEFAULTS) as (keyof SiteContent)[]).map((key) => {
        const value = saved[key];
        return [key, value && typeof value === "object" && !Array.isArray(value) ? { ...DEFAULTS[key], ...value } : DEFAULTS[key]];
      })
    ) as SiteContent;
  } catch (error) {
    console.error("[content] using default content:", error instanceof Error ? error.message : error);
    return DEFAULTS;
  }
}
