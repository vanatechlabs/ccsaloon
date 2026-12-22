import type { Metadata } from "next";
import { CITIES, NCR_PATH, PRICE_FACTS, cityPath, localFaqs } from "@/data/locations";
import { LocalLanding } from "@/components/locations/LocalLanding/LocalLanding";
import { NCR_IMAGE, localDescription, localJsonLd, localMetadata } from "@/lib/localSeo";

export const metadata: Metadata = localMetadata({
  title: "Best Beauty Salon in Delhi NCR – Salon at Home & Bridal Makeup | HiGlow",
  description: localDescription("Delhi NCR — Ghaziabad, Noida, Delhi & Greater Noida"),
  path: NCR_PATH,
  image: NCR_IMAGE,
});

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Salon in Delhi NCR", href: NCR_PATH },
];

// Delhi NCR hub: every city and area HiGlow serves.
export default function DelhiNcrPage() {
  const ghaziabad = CITIES[0];
  const faqs = [
    {
      q: "Which areas of Delhi NCR does HiGlow cover?",
      a: `Our salon is in Raj Nagar, Ghaziabad, and our beauticians do salon at home across ${CITIES.map((c) => c.name).join(", ")} — including ${CITIES.flatMap((c) => c.areas.slice(0, 2).map((a) => a.name)).join(", ")} and nearby areas.`,
    },
    ...localFaqs(ghaziabad).slice(2).map((f) => ({ q: f.q.replace("Ghaziabad", "Delhi NCR"), a: f.a.replaceAll("Ghaziabad", "Delhi NCR") })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localJsonLd({ place: "Delhi NCR", path: NCR_PATH, areaServed: CITIES.map((c) => c.name), breadcrumbs, faqs })),
        }}
      />
      <LocalLanding
        h1="Beauty Salon & Salon at Home in Delhi NCR"
        eyebrow="Ghaziabad · Noida · Delhi · Greater Noida"
        lead={`HiGlow — beauty & salon by CityCalls. Visit our Raj Nagar salon in Ghaziabad or get salon at home anywhere in Delhi NCR, with 90+ services from ${PRICE_FACTS.from}.`}
        paragraphs={[
          "From Raj Nagar and Indirapuram to Noida's sectors, East Delhi and Greater Noida West, HiGlow brings trained beauticians, premium products and transparent prices to your neighbourhood.",
          `Haircut & styling is ${PRICE_FACTS.haircut}, a clean-up ${PRICE_FACTS.cleanup}, waxing from ${PRICE_FACTS.waxing} and bridal makeup ${PRICE_FACTS.bridal} — the same price at the salon and at home. Book online in a minute and pay online or after the service.`,
        ]}
        highlights={["Salon in Raj Nagar, Ghaziabad", "Salon at home across NCR", "90+ services", "Bridal specialists"]}
        breadcrumbs={breadcrumbs}
        image={NCR_IMAGE}
        place="Delhi NCR"
        salon
        form={{}}
        areas={{
          title: "Cities we serve",
          links: CITIES.map((c) => ({ name: `Salon in ${c.name}`, href: cityPath(c), note: `${c.areas.map((a) => a.name).slice(0, 4).join(" · ")} and more` })),
        }}
        others={{
          title: "Popular areas",
          links: CITIES.flatMap((c) => c.areas.slice(0, 4).map((a) => ({ name: `${a.name}, ${c.name}`, href: `${cityPath(c)}/${a.slug}` }))),
        }}
        faqs={faqs}
      />
    </>
  );
}
