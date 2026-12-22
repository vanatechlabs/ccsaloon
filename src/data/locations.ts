import type { HomeCity } from "@/lib/higlowApi";
import { ALL_SERVICES, formatPrice, serviceBySlug } from "@/data/services";

// Location (city) and sub-location (area) landing pages for local SEO:
//   /salon-in-delhi-ncr              → all of Delhi NCR
//   /salon-in-<city>                 → e.g. /salon-in-ghaziabad
//   /salon-in-<city>/<area>          → e.g. /salon-in-ghaziabad/indirapuram

export interface Area {
  slug: string;
  name: string;
  // Well-known places in the area, for the page copy.
  landmarks?: string[];
  // One line that's only about this area.
  blurb: string;
  // Close to our Raj Nagar salon: the booking form starts on a salon visit.
  nearSalon?: boolean;
}

export interface City {
  slug: string;
  name: string;
  // The city as the booking form's home-visit list has it.
  homeCity: HomeCity;
  // Our salon is in this city (Raj Nagar, Ghaziabad); elsewhere it's salon at home.
  salon: boolean;
  intro: [string, string];
  highlights: string[];
  areas: Area[];
}

export const SALON_AREA = "Raj Nagar, Ghaziabad";

export const CITIES: City[] = [
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    homeCity: "Ghaziabad",
    salon: true,
    intro: [
      "Looking for a beauty salon in Ghaziabad you can trust? HiGlow — beauty & salon by CityCalls — runs its studio in Raj Nagar and sends trained beauticians to homes across Ghaziabad, from Indirapuram and Vaishali to Raj Nagar Extension and Crossings Republik.",
      "Book a haircut, facial, waxing, threading, manicure or a full bridal look online in a minute. Pick a slot between 10 AM and 9 PM, visit our salon or get salon at home, and pay online with UPI or card — or simply pay after the service.",
    ],
    highlights: ["Salon in Raj Nagar + salon at home", "Same-day slots across Ghaziabad", "Bridal & party makeup experts", "Sanitised, single-use kits"],
    areas: [
      { slug: "raj-nagar", nearSalon: true, name: "Raj Nagar", landmarks: ["RDC (Raj Nagar District Centre)"], blurb: "Our HiGlow salon is right here in Raj Nagar — walk in for a quick threading or settle in for a hair spa, or have our beautician come home." },
      { slug: "raj-nagar-extension", nearSalon: true, name: "Raj Nagar Extension", landmarks: ["Meerut Road"], blurb: "Raj Nagar Extension's high-rise societies are a short ride from our Raj Nagar salon, and our at-home beauticians visit every day." },
      { slug: "indirapuram", name: "Indirapuram", landmarks: ["Niti Khand", "Shakti Khand", "Ahinsa Khand", "Shipra Mall"], blurb: "From Niti Khand to Ahinsa Khand, Indirapuram is one of our busiest areas for salon-at-home facials, waxing and party makeup." },
      { slug: "vaishali", name: "Vaishali", landmarks: ["Vaishali Metro Station"], blurb: "Busy Vaishali mornings? Book a beautician at home before work, or an evening slot after the Metro ride back." },
      { slug: "vasundhara", name: "Vasundhara", blurb: "Vasundhara families book HiGlow for everything from kids' haircuts to pre-bridal packages — at home, on your schedule." },
      { slug: "kaushambi", name: "Kaushambi", landmarks: ["Kaushambi Metro Station"], blurb: "Right by the Delhi border, Kaushambi gets quick, on-time visits from our Ghaziabad and East Delhi beauticians." },
      { slug: "crossings-republik", name: "Crossings Republik", blurb: "Crossings Republik's townships get the full HiGlow menu at home — hair spa, gel manicure, body polishing and more." },
      { slug: "kavi-nagar", nearSalon: true, name: "Kavi Nagar", blurb: "Minutes from our Raj Nagar salon, Kavi Nagar is perfect for a salon visit — or let us bring the salon to you." },
      { slug: "govindpuram", nearSalon: true, name: "Govindpuram", blurb: "Govindpuram residents book waxing, threading, facials and bridal makeup online and pay after the service." },
      { slug: "shastri-nagar", nearSalon: true, name: "Shastri Nagar", blurb: "Shastri Nagar is next door to our Raj Nagar studio — pop in for a quick clean-up or a keratin treatment." },
      { slug: "nehru-nagar", nearSalon: true, name: "Nehru Nagar", blurb: "Nehru Nagar gets same-day salon-at-home slots for facials, mani-pedi and threading." },
      { slug: "sahibabad", name: "Sahibabad", landmarks: ["Shalimar Garden", "Rajendra Nagar"], blurb: "From Shalimar Garden to Rajendra Nagar, Sahibabad homes get trained HiGlow beauticians with sanitised kits." },
      { slug: "siddharth-vihar", name: "Siddharth Vihar", blurb: "Siddharth Vihar's new societies book our salon-at-home packages and the monthly beauty membership." },
    ],
  },
  {
    slug: "noida",
    name: "Noida",
    homeCity: "Noida",
    salon: false,
    intro: [
      "HiGlow brings a full beauty salon to your home in Noida. Our trained, verified beauticians carry sanitised kits and premium products to sectors across the city — from Sector 18 and Sector 62 to the societies along the Noida Expressway.",
      "Choose from 90+ services — hair spa, keratin, facials, Rica waxing, gel nails, party and bridal makeup — pick a slot from 10 AM to 9 PM, and pay online or after the service. Prefer a salon visit? Our Raj Nagar, Ghaziabad studio is a short drive away.",
    ],
    highlights: ["Salon at home in every sector", "Verified, trained beauticians", "Evening slots till 9 PM", "Pay online or after service"],
    areas: [
      { slug: "sector-18", name: "Sector 18", landmarks: ["Atta Market"], blurb: "Skip the Sector 18 market rush — book a facial, waxing or party makeup at home before your evening out." },
      { slug: "sector-15", name: "Sector 15", blurb: "Sector 15 homes get quick, hygienic salon-at-home services with flexible evening slots." },
      { slug: "sector-50", name: "Sector 50", blurb: "Sector 50 families book HiGlow for regular hair spa, threading and mani-pedi sessions at home." },
      { slug: "sector-62", name: "Sector 62", blurb: "Working near Sector 62's offices? Book an early or late slot at home — we're open till 9 PM." },
      { slug: "sector-76", name: "Sector 76", blurb: "Sector 76's high-rise societies get our full menu at home, from clean-ups to bridal packages." },
      { slug: "sector-120", name: "Sector 120", blurb: "Sector 120 residents book the monthly beauty membership and get priority slots at home." },
      { slug: "sector-137", name: "Sector 137", landmarks: ["Noida Expressway"], blurb: "Along the Noida Expressway, Sector 137 gets trained HiGlow beauticians with all products and disposables." },
    ],
  },
  {
    slug: "delhi",
    name: "Delhi",
    homeCity: "Delhi",
    salon: false,
    intro: [
      "HiGlow's salon-at-home beauticians cover East Delhi — Mayur Vihar, Laxmi Nagar, Preet Vihar, Patparganj and the colonies around them — bringing a premium beauty salon to your doorstep.",
      "Book haircuts, hair colour, keratin, facials, waxing, nail art and HD or airbrush bridal makeup online. Choose your slot, pay securely online or after the service, and relax — we'll call to confirm.",
    ],
    highlights: ["Salon at home across East Delhi", "HD & airbrush bridal makeup", "Premium, branded products", "On-time, hygienic visits"],
    areas: [
      { slug: "mayur-vihar", name: "Mayur Vihar", landmarks: ["Phase 1", "Phase 2", "Phase 3"], blurb: "Mayur Vihar Phase 1, 2 and 3 get regular HiGlow visits for facials, waxing and pre-bridal care." },
      { slug: "laxmi-nagar", name: "Laxmi Nagar", blurb: "Busy Laxmi Nagar, no salon queue — book a beautician at home in a minute." },
      { slug: "preet-vihar", name: "Preet Vihar", blurb: "Preet Vihar homes book our premium salon at home for party makeup and hairstyling before events." },
      { slug: "patparganj", name: "Patparganj", blurb: "Patparganj's society apartments get hygienic, on-time beauty services with sanitised kits." },
      { slug: "anand-vihar", name: "Anand Vihar", blurb: "Right on the Ghaziabad border, Anand Vihar is minutes from our team — ideal for same-day slots." },
      { slug: "krishna-nagar", name: "Krishna Nagar", blurb: "Krishna Nagar brides trust HiGlow for engagement, reception and bridal makeup at home." },
      { slug: "dilshad-garden", name: "Dilshad Garden", blurb: "Dilshad Garden families book threading, waxing and mani-pedi together with our combos." },
      { slug: "vivek-vihar", name: "Vivek Vihar", blurb: "Vivek Vihar gets our luxury beauty-at-home experience with premium facials and body care." },
    ],
  },
  {
    slug: "greater-noida",
    name: "Greater Noida",
    homeCity: "Greater Noida",
    salon: false,
    intro: [
      "Salon at home in Greater Noida, done right. HiGlow beauticians visit Greater Noida West, Gaur City, Pari Chowk and the Alpha sectors with sanitised kits and premium products.",
      "From threading and Rica waxing to hair spa, nail extensions and pre-bridal packages — book online, choose a slot between 10 AM and 9 PM, and pay online or after the service.",
    ],
    highlights: ["Greater Noida West & Gaur City", "Pre-bridal & bridal packages", "Sanitised kits, single-use disposables", "Transparent prices"],
    areas: [
      { slug: "greater-noida-west", name: "Greater Noida West", landmarks: ["Noida Extension"], blurb: "Noida Extension's growing societies get the complete HiGlow menu at home, seven days a week." },
      { slug: "gaur-city", name: "Gaur City", blurb: "Gaur City residents book quick clean-ups, hair spa and nail art at home without leaving the society." },
      { slug: "pari-chowk", name: "Pari Chowk", blurb: "Around Pari Chowk, our beauticians visit homes for facials, waxing and bridal makeup." },
      { slug: "alpha", name: "Alpha 1 & 2", blurb: "Alpha 1 and Alpha 2 homes get on-time salon-at-home visits with sanitised, single-use kits." },
    ],
  },
];

export const NCR_PATH = "/salon-in-delhi-ncr";
export const cityPath = (city: City) => `/salon-in-${city.slug}`;
export const areaPath = (city: City, area: Area) => `${cityPath(city)}/${area.slug}`;

export const cityByPageSlug = (pageSlug: string) => CITIES.find((c) => `salon-in-${c.slug}` === pageSlug);
export const areaBySlug = (city: City, slug: string) => city.areas.find((a) => a.slug === slug);

export const ALL_AREAS = CITIES.flatMap((city) => city.areas.map((area) => ({ city, area })));

// Real "from" prices for the copy, straight from the menu.
const price = (slug: string) => formatPrice(serviceBySlug(slug)!.price);
export const PRICE_FACTS = {
  from: formatPrice(Math.min(...ALL_SERVICES.map((s) => s.price))),
  cleanup: price("cleanup"),
  facial: price("facial"),
  waxing: price("underarm-waxing"),
  haircut: price("haircut-styling"),
  bridal: price("bridal-makeup"),
  atHome: price("womens-salon-at-home"),
};

export interface Faq {
  q: string;
  a: string;
}

// Local FAQs for a city or an area page (also sent as FAQPage structured data).
export function localFaqs(city: City, area?: Area): Faq[] {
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
      a: `Yes. Choose “At my home” while booking and a verified HiGlow beautician comes to your address in ${place} with sanitised kits and single-use disposables. We cover ${area ? `${area.name} and nearby areas of ${city.name}` : `${areas} and nearby areas`}.`,
    },
    {
      q: `How much does a facial or waxing cost in ${short}?`,
      a: `A clean-up starts at ${PRICE_FACTS.cleanup} and a classic facial at ${PRICE_FACTS.facial}; waxing starts at ${PRICE_FACTS.waxing}. Haircut & styling is ${PRICE_FACTS.haircut}. Prices are the same at the salon and at home — no hidden charges.`,
    },
    {
      q: `Can I book bridal makeup in ${short}?`,
      a: `Yes — bridal makeup is ${PRICE_FACTS.bridal}, and we also do engagement, reception, HD and airbrush makeup, plus pre-bridal and bridal beauty packages in ${place}.`,
    },
    {
      q: "How do I book and pay?",
      a: "Pick a service, a date and a time slot (10 AM – 9 PM) on this page. Pay online with UPI, cards or net banking through Razorpay, or choose to pay after the service. We call to confirm and send the details on WhatsApp.",
    },
  ];
}
