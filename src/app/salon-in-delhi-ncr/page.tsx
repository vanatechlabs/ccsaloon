import type { Metadata } from "next";
import { NCR_PATH, cityPath, localFaqs } from "@/data/locations";
import { LocalLanding } from "@/components/locations/LocalLanding/LocalLanding";
import { NCR_IMAGE, localDescription, localJsonLd, localMetadata } from "@/lib/localSeo";
import { loadLocalPage } from "@/lib/localPages";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { facts, site, locations } = await loadLocalPage();
  return localMetadata({
    title: "Best Beauty Salon in Delhi NCR – Salon at Home & Bridal Makeup | HiGlow",
    description: localDescription(`Delhi NCR — ${locations.cities.map((c) => c.name).join(", ")}`, facts, site),
    path: NCR_PATH,
    image: NCR_IMAGE,
  });
}

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Salon in Delhi NCR", href: NCR_PATH },
];

// Delhi NCR hub: every city and area HiGlow serves.
export default async function DelhiNcrPage() {
  const { content, catalog, facts, site, locations } = await loadLocalPage();
  const { cities } = locations;
  const salonCity = cities.find((c) => c.salon) ?? cities[0];
  const faqs = [
    {
      q: "Which areas of Delhi NCR does HiGlow cover?",
      a: `Our salon is in Raj Nagar, Ghaziabad, and our beauticians do salon at home across ${cities.map((c) => c.name).join(", ")} — including ${cities.flatMap((c) => c.areas.slice(0, 2).map((a) => a.name)).join(", ")} and nearby areas.`,
    },
    ...(salonCity ? localFaqs(salonCity, facts).slice(2).map((f) => ({ q: f.q.replace(salonCity.name, "Delhi NCR"), a: f.a.replaceAll(salonCity.name, "Delhi NCR") })) : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localJsonLd({ place: "Delhi NCR", path: NCR_PATH, areaServed: cities.map((c) => c.name), breadcrumbs, faqs, site, catalog, facts })),
        }}
      />
      <LocalLanding
        h1="Beauty Salon & Salon at Home in Delhi NCR"
        eyebrow={cities.map((c) => c.name).join(" · ")}
        lead={`HiGlow — beauty & salon by CityCalls. Visit our Raj Nagar salon in Ghaziabad or get salon at home anywhere in Delhi NCR, with 90+ services from ${facts.from}.`}
        paragraphs={[
          "From Raj Nagar and Indirapuram to Noida's sectors, East Delhi and Greater Noida West, HiGlow brings trained beauticians, premium products and transparent prices to your neighbourhood.",
          `Haircut & styling is ${facts.haircut}, a clean-up ${facts.cleanup}, waxing from ${facts.waxing} and bridal makeup ${facts.bridal} — the same price at the salon and at home. Book online in a minute and pay online or after the service.`,
        ]}
        highlights={["Salon in Raj Nagar, Ghaziabad", "Salon at home across NCR", "90+ services", "Bridal specialists"]}
        breadcrumbs={breadcrumbs}
        image={NCR_IMAGE}
        place="Delhi NCR"
        salon
        form={{}}
        areas={{
          title: "Cities we serve",
          links: cities.map((c) => ({ name: `Salon in ${c.name}`, href: cityPath(c), note: `${c.areas.map((a) => a.name).slice(0, 4).join(" · ")}${c.areas.length > 4 ? " and more" : ""}` })),
        }}
        others={{
          title: "Popular areas",
          links: cities.flatMap((c) => c.areas.slice(0, 4).map((a) => ({ name: `${a.name}, ${c.name}`, href: `${cityPath(c)}/${a.slug}` }))),
        }}
        faqs={faqs}
        site={site}
        quickBook={content.quickBook}
      />
    </>
  );
}
