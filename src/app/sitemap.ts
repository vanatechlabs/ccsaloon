import type { MetadataRoute } from "next";
import { ALL_SERVICES } from "@/data/services";
import { BLOGS } from "@/data/blogs";
import { ALL_AREAS, CITIES, NCR_PATH, areaPath, cityPath } from "@/data/locations";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/services`, changeFrequency: "weekly", priority: 0.9 },
    ...ALL_SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: s.popular ? 0.85 : 0.75 })),
    { url: `${SITE.url}${NCR_PATH}`, changeFrequency: "weekly", priority: 0.9 },
    ...CITIES.map((c) => ({ url: `${SITE.url}${cityPath(c)}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...ALL_AREAS.map(({ city, area }) => ({ url: `${SITE.url}${areaPath(city, area)}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/gallery`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/blogs`, changeFrequency: "weekly", priority: 0.6 },
    ...BLOGS.map((b) => ({ url: `${SITE.url}/blogs/${b.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: `${SITE.url}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
