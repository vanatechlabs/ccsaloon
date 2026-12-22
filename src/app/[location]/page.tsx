import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NCR_PATH, SALON_AREA, areaPath, cityByPageSlug, cityPath, localFaqs } from "@/data/locations";
import { LocalLanding } from "@/components/locations/LocalLanding/LocalLanding";
import { cityImage, localDescription, localJsonLd, localMetadata, otherCityLinks } from "@/lib/localSeo";
import { loadLocalPage } from "@/lib/localPages";

type Props = { params: Promise<{ location: string }> };

// /salon-in-<city> — Admin → HiGlow → Location Pages. A city added later gets
// its page on first visit; pages refresh from the saved content every minute.
export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { locations } = await loadLocalPage();
  return locations.cities.map((c) => ({ location: `salon-in-${c.slug}` }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location } = await params;
  const { locations, facts, site } = await loadLocalPage();
  const city = cityByPageSlug(locations.cities, location);
  if (!city) return { title: "Not found" };
  return localMetadata({
    title: city.seoTitle || `Best Beauty Salon in ${city.name} – ${city.salon ? "Parlour & Salon at Home" : "Salon at Home & Bridal Makeup"} | HiGlow`,
    description: city.seoDescription || localDescription(city.name, facts, site),
    path: cityPath(city),
    image: cityImage(city),
  });
}

export default async function CityPage({ params }: Props) {
  const { location } = await params;
  const { content, catalog, facts, site, locations } = await loadLocalPage();
  const city = cityByPageSlug(locations.cities, location);
  if (!city) notFound();

  const path = cityPath(city);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Delhi NCR", href: NCR_PATH },
    { name: `Salon in ${city.name}`, href: path },
  ];
  const faqs = localFaqs(city, facts);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localJsonLd({ place: city.name, path, areaServed: [city.name, ...city.areas.map((a) => `${a.name}, ${city.name}`)], breadcrumbs, faqs, site, catalog, facts })),
        }}
      />
      <LocalLanding
        h1={city.salon ? `Best Beauty Salon & Parlour in ${city.name}` : `Salon at Home & Beauty Parlour in ${city.name}`}
        eyebrow={city.salon ? `Salon in ${SALON_AREA}` : `Salon at home · ${city.name}`}
        lead={city.intro[0]}
        paragraphs={[city.intro[1], city.areas.length ? `We cover ${city.areas.map((a) => a.name).join(", ")} and nearby areas of ${city.name}.` : ""].filter(Boolean)}
        highlights={city.highlights}
        breadcrumbs={breadcrumbs}
        image={cityImage(city)}
        place={city.name}
        salon={city.salon}
        form={{ defaultCity: city.homeCity, addressHint: `House no., society / street, ${city.areas[0]?.name ?? city.name}` }}
        areas={{
          title: `Areas we serve in ${city.name}`,
          links: city.areas.map((a) => ({ name: a.name, href: areaPath(city, a), note: a.blurb })),
        }}
        others={{ title: "HiGlow across Delhi NCR", links: otherCityLinks(locations.cities, city) }}
        faqs={faqs}
        site={site}
        quickBook={content.quickBook}
      />
    </>
  );
}
