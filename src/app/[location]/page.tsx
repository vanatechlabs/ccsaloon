import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES, NCR_PATH, SALON_AREA, areaPath, cityByPageSlug, cityPath, localFaqs } from "@/data/locations";
import { LocalLanding } from "@/components/locations/LocalLanding/LocalLanding";
import { CITY_IMAGE, localDescription, localJsonLd, localMetadata, otherCityLinks } from "@/lib/localSeo";

type Props = { params: Promise<{ location: string }> };

// /salon-in-ghaziabad, /salon-in-noida, /salon-in-delhi, /salon-in-greater-noida
export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ location: `salon-in-${c.slug}` }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location } = await params;
  const city = cityByPageSlug(location);
  if (!city) return { title: "Not found" };
  return localMetadata({
    title: `Best Beauty Salon in ${city.name} – ${city.salon ? "Parlour & Salon at Home" : "Salon at Home & Bridal Makeup"} | HiGlow`,
    description: localDescription(city.name),
    path: cityPath(city),
    image: CITY_IMAGE[city.slug],
  });
}

export default async function CityPage({ params }: Props) {
  const { location } = await params;
  const city = cityByPageSlug(location);
  if (!city) notFound();

  const path = cityPath(city);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Delhi NCR", href: NCR_PATH },
    { name: `Salon in ${city.name}`, href: path },
  ];
  const faqs = localFaqs(city);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localJsonLd({ place: city.name, path, areaServed: [city.name, ...city.areas.map((a) => `${a.name}, ${city.name}`)], breadcrumbs, faqs })),
        }}
      />
      <LocalLanding
        h1={city.salon ? `Best Beauty Salon & Parlour in ${city.name}` : `Salon at Home & Beauty Parlour in ${city.name}`}
        eyebrow={city.salon ? `Salon in ${SALON_AREA}` : `Salon at home · ${city.name}`}
        lead={city.intro[0]}
        paragraphs={[city.intro[1], `We cover ${city.areas.map((a) => a.name).join(", ")} and nearby areas of ${city.name}.`]}
        highlights={city.highlights}
        breadcrumbs={breadcrumbs}
        image={CITY_IMAGE[city.slug]}
        place={city.name}
        salon={city.salon}
        form={{ defaultCity: city.homeCity, addressHint: `House no., society / street, ${city.areas[0].name}` }}
        areas={{
          title: `Areas we serve in ${city.name}`,
          links: city.areas.map((a) => ({ name: a.name, href: areaPath(city, a), note: a.blurb })),
        }}
        others={{ title: "HiGlow across Delhi NCR", links: otherCityLinks(city) }}
        faqs={faqs}
      />
    </>
  );
}
