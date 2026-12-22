import type { SiteContent } from "@/lib/content";
import type { PriceFacts } from "@/data/services";

// Location (city) and sub-location (area) landing pages for local SEO, built
// from Admin → HiGlow → Location Pages / Sub Location Pages:
//   /salon-in-delhi-ncr              → all of Delhi NCR
//   /salon-in-<city>                 → e.g. /salon-in-ghaziabad
//   /salon-in-<city>/<area>          → e.g. /salon-in-ghaziabad/indirapuram

export interface Area {
  slug: string;
  name: string;
  // Well-known places in the area, for the page copy.
  landmarks: string[];
  // One line that's only about this area.
  blurb: string;
  // Close to our Raj Nagar salon: the booking form starts on a salon visit.
  nearSalon: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface City {
  slug: string;
  name: string;
  // The city as the booking form's home-visit list has it.
  homeCity: string;
  // Our salon is in this city (Raj Nagar, Ghaziabad); elsewhere it's salon at home.
  salon: boolean;
  intro: [string, string];
  highlights: string[];
  image: string;
  seoTitle: string;
  seoDescription: string;
  areas: Area[];
}

export const SALON_AREA = "Raj Nagar, Ghaziabad";

export interface Locations {
  heading: { eyebrow: string; heading: string; highlight: string; description: string };
  cities: City[];
}

// Active cities with their active areas.
export function buildLocations(locations: SiteContent["locations"], subLocations: SiteContent["subLocations"]): Locations {
  const cities = locations.cities
    .filter((c) => c.active)
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      homeCity: c.name,
      salon: c.salon,
      intro: [c.intro1, c.intro2] as [string, string],
      highlights: c.highlights,
      image: c.image,
      seoTitle: c.seoTitle,
      seoDescription: c.seoDescription,
      areas: subLocations.areas
        .filter((a) => a.active && a.city === c.slug)
        .map((a) => ({
          slug: a.slug,
          name: a.name,
          landmarks: a.landmarks,
          blurb: a.blurb,
          nearSalon: a.nearSalon,
          seoTitle: a.seoTitle,
          seoDescription: a.seoDescription,
        })),
    }));
  return {
    heading: { eyebrow: locations.eyebrow, heading: locations.heading, highlight: locations.highlight, description: locations.description },
    cities,
  };
}

export const NCR_PATH = "/salon-in-delhi-ncr";
export const cityPath = (city: Pick<City, "slug">) => `/salon-in-${city.slug}`;
export const areaPath = (city: Pick<City, "slug">, area: Pick<Area, "slug">) => `${cityPath(city)}/${area.slug}`;

export const cityByPageSlug = (cities: City[], pageSlug: string) => cities.find((c) => `salon-in-${c.slug}` === pageSlug);
export const areaBySlug = (city: City, slug: string) => city.areas.find((a) => a.slug === slug);
export const allAreas = (cities: City[]) => cities.flatMap((city) => city.areas.map((area) => ({ city, area })));

export interface Faq {
  q: string;
  a: string;
}

// Local FAQs for a city or an area page (also sent as FAQPage structured data).
export function localFaqs(city: City, facts: PriceFacts, area?: Area): Faq[] {
  const place = area ? `${area.name}, ${city.name}` : city.name;
  const short = area?.name ?? city.name;
  const areas = city.areas.slice(0, 5).map((a) => a.name).join(", ");
  return [
    {
      q: `Which is the best beauty salon in ${short}?`,
      a: `HiGlow — beauty & salon by CityCalls — offers 90+ hair, skin, nail, makeup and bridal services in ${place} with transparent prices, trained beauticians and online booking. ${city.salon ? `Visit our salon in ${SALON_AREA} or book salon at home.` : "Our beauticians come to your home with everything needed."}`,
    },
    {
      q: `Do you provide salon at home in ${short}?`,
      a: `Yes. Choose “At my home” while booking and a verified HiGlow beautician comes to your address in ${place} with sanitised kits and single-use disposables. We cover ${area ? `${area.name} and nearby areas of ${city.name}` : `${areas || city.name} and nearby areas`}.`,
    },
    {
      q: `How much does a facial or waxing cost in ${short}?`,
      a: `A clean-up starts at ${facts.cleanup} and a classic facial at ${facts.facial}; waxing starts at ${facts.waxing}. Haircut & styling is ${facts.haircut}. Prices are the same at the salon and at home — no hidden charges.`,
    },
    {
      q: `Can I book bridal makeup in ${short}?`,
      a: `Yes — bridal makeup is ${facts.bridal}, and we also do engagement, reception, HD and airbrush makeup, plus pre-bridal and bridal beauty packages in ${place}.`,
    },
    {
      q: "How do I book and pay?",
      a: "Pick a service, a date and a time slot (10 AM – 9 PM) on this page. Pay online with UPI, cards or net banking through Razorpay, or choose to pay after the service. We call to confirm and send the details on WhatsApp.",
    },
  ];
}
