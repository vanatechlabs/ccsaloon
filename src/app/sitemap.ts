import type { MetadataRoute } from "next";
import { listBlogs } from "@/lib/blogs";
import { NCR_PATH, allAreas, areaPath, cityPath } from "@/data/locations";
import { loadLocalPage } from "@/lib/localPages";

export const revalidate = 3600;

// Every page, with services and location pages from the saved content.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ catalog, site, locations }, blogs] = await Promise.all([loadLocalPage(), listBlogs()]);
  const url = site.url;
  return [
    { url: `${url}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${url}/services`, changeFrequency: "weekly", priority: 0.9 },
    ...catalog.all.map((s) => ({ url: `${url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: s.popular ? 0.85 : 0.75 })),
    { url: `${url}${NCR_PATH}`, changeFrequency: "weekly", priority: 0.9 },
    ...locations.cities.map((c) => ({ url: `${url}${cityPath(c)}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...allAreas(locations.cities).map(({ city, area }) => ({ url: `${url}${areaPath(city, area)}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${url}/gallery`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${url}/blogs`, changeFrequency: "weekly", priority: 0.6 },
    ...blogs.map((b) => ({ url: `${url}/blogs/${b.slug}`, lastModified: b.publishedAt, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${url}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
