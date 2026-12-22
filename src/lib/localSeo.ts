import type { Metadata } from "next";
import type { Site } from "@/data/site";
import { City, Faq, NCR_PATH, cityPath } from "@/data/locations";
import type { Catalog, PriceFacts } from "@/data/services";
import { mediaUrl } from "@/lib/media";

export const NCR_IMAGE = "/assets/banner/saloonban3.jpg";
export const cityImage = (city: City) => mediaUrl(city.image) || NCR_IMAGE;

export function localMetadata({ title, description, path, image }: { title: string; description: string; path: string; image: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const localDescription = (place: string, facts: PriceFacts, site: Site) =>
  `HiGlow beauty salon in ${place}: haircut, facial, waxing, threading, mani-pedi, bridal makeup & salon at home from ${facts.from}. Book online, pay online or after service. Call ${site.phones[0]}.`;

// BeautySalon + BreadcrumbList + FAQPage structured data for a local page.
export function localJsonLd({ place, path, areaServed, breadcrumbs, faqs, site, catalog, facts }: {
  place: string;
  path: string;
  areaServed: string[];
  breadcrumbs: { name: string; href: string }[];
  faqs: Faq[];
  site: Site;
  catalog: Catalog;
  facts: PriceFacts;
}) {
  const url = `${site.url}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      "@id": `${url}#salon`,
      name: `${site.name} — Beauty Salon in ${place}`,
      description: localDescription(place, facts, site),
      url,
      telephone: site.phonesRaw[0],
      email: site.email,
      image: `${site.url}/assets/hero-bridal.jpg`,
      priceRange: "₹₹",
      openingHours: "Mo-Su 10:00-21:00",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Raj Nagar",
        addressLocality: "Ghaziabad",
        addressRegion: "Uttar Pradesh",
        postalCode: "201002",
        addressCountry: "IN",
      },
      areaServed: areaServed.map((name) => ({ "@type": "Place", name })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Salon services in ${place}`,
        itemListElement: catalog.categories.map((c) => ({
          "@type": "OfferCatalog",
          name: c.title,
          itemListElement: c.items.slice(0, 6).map((s) => ({
            "@type": "Offer",
            price: s.price,
            priceCurrency: "INR",
            itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
          })),
        })),
      },
      parentOrganization: { "@type": "Organization", name: "CityCalls", url: "https://citycalls.in" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: `${site.url}${b.href}` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

export const otherCityLinks = (cities: City[], current?: City) => [
  { name: "Salon in Delhi NCR", href: NCR_PATH },
  ...cities.filter((c) => c.slug !== current?.slug).map((c) => ({ name: `Salon in ${c.name}`, href: cityPath(c) })),
];
