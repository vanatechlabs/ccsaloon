import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { CITIES, City, Faq, NCR_PATH, PRICE_FACTS } from "@/data/locations";
import { SERVICE_CATEGORIES } from "@/data/services";

export const CITY_IMAGE: Record<string, string> = {
  ghaziabad: "/assets/about-interior.jpg",
  noida: "/assets/hero-hair.jpg",
  delhi: "/assets/hero-bridal.jpg",
  "greater-noida": "/assets/gallery-5.jpg",
};
export const NCR_IMAGE = "/assets/banner/saloonban3.jpg";

export function localMetadata({ title, description, path, image }: { title: string; description: string; path: string; image: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const localDescription = (place: string) =>
  `HiGlow beauty salon in ${place}: haircut, facial, waxing, threading, mani-pedi, bridal makeup & salon at home from ${PRICE_FACTS.from}. Book online, pay online or after service. Call ${SITE.phones[0]}.`;

// BeautySalon + BreadcrumbList + FAQPage structured data for a local page.
export function localJsonLd({ place, path, areaServed, breadcrumbs, faqs }: {
  place: string;
  path: string;
  areaServed: string[];
  breadcrumbs: { name: string; href: string }[];
  faqs: Faq[];
}) {
  const url = `${SITE.url}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      "@id": `${url}#salon`,
      name: `${SITE.name} — Beauty Salon in ${place}`,
      description: localDescription(place),
      url,
      telephone: SITE.phonesRaw[0],
      email: SITE.email,
      image: `${SITE.url}/assets/hero-bridal.jpg`,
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
        itemListElement: SERVICE_CATEGORIES.map((c) => ({
          "@type": "OfferCatalog",
          name: c.title,
          itemListElement: c.items.slice(0, 6).map((s) => ({
            "@type": "Offer",
            price: s.price,
            priceCurrency: "INR",
            itemOffered: { "@type": "Service", name: s.name, url: `${SITE.url}/services/${s.slug}` },
          })),
        })),
      },
      parentOrganization: { "@type": "Organization", name: "CityCalls", url: "https://citycalls.in" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: `${SITE.url}${b.href}` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

export const otherCityLinks = (current?: City) => [
  { name: "Salon in Delhi NCR", href: NCR_PATH },
  ...CITIES.filter((c) => c.slug !== current?.slug).map((c) => ({ name: `Salon in ${c.name}`, href: `/salon-in-${c.slug}` })),
];
