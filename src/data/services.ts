import type { SiteContent } from "@/lib/content";

// The HiGlow service menu as the website uses it, built from Admin → HiGlow →
// Services & Prices. Bookings are always priced by the backend from the same
// saved menu; the prices here are what customers see.

export type ServiceCategoryKey = string;

export interface ServiceItem {
  slug: string;
  name: string;
  // Rupees, and about how long it takes in minutes.
  price: number;
  duration: number;
  description: string;
  category: ServiceCategoryKey;
  popular?: boolean;
  // Done at the customer's home only.
  atHome?: boolean;
}

export interface ServiceCategory {
  key: ServiceCategoryKey;
  title: string;
  tagline: string;
  description: string;
  image: string;
  benefits: string[];
  // What every service in this category comes with (service pages).
  includes: string[];
  items: ServiceItem[];
}

export type CatalogContent = SiteContent["catalog"];

export interface Catalog {
  categories: ServiceCategory[];
  all: ServiceItem[];
  bySlug: (slug: string) => ServiceItem | undefined;
  category: (key: ServiceCategoryKey) => ServiceCategory | undefined;
}

// Active categories with their active services.
export function buildCatalog(content: CatalogContent): Catalog {
  const categories: ServiceCategory[] = content.categories
    .filter((c) => c.active)
    .map((c) => ({
      key: c.slug,
      title: c.title,
      tagline: c.tagline,
      description: c.description,
      image: c.image,
      benefits: c.benefits,
      includes: c.includes,
      items: c.services
        .filter((s) => s.active)
        .map((s) => ({
          slug: s.slug,
          name: s.name,
          price: s.price,
          duration: s.duration,
          description: s.description,
          category: c.slug,
          ...(s.popular && { popular: true }),
          ...(s.atHome && { atHome: true }),
        })),
    }))
    .filter((c) => c.items.length > 0);
  const all = categories.flatMap((c) => c.items);
  const bySlug = new Map(all.map((s) => [s.slug, s]));
  return {
    categories,
    all,
    bySlug: (slug) => bySlug.get(slug),
    category: (key) => categories.find((c) => c.key === key),
  };
}

export const servicePath = (slug: string) => `/services/${slug}`;

export const formatPrice = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} hr ${m} min` : `${h} hr${h > 1 ? "s" : ""}`;
}

// Real "from" prices for local page copy, straight from the menu.
export function priceFacts(catalog: Catalog) {
  const price = (slug: string, fallback: number) => formatPrice(catalog.bySlug(slug)?.price ?? fallback);
  return {
    from: formatPrice(catalog.all.length ? Math.min(...catalog.all.map((s) => s.price)) : 39),
    cleanup: price("cleanup", 599),
    facial: price("facial", 999),
    waxing: price("underarm-waxing", 149),
    haircut: price("haircut-styling", 499),
    bridal: price("bridal-makeup", 14999),
  };
}
export type PriceFacts = ReturnType<typeof priceFacts>;
