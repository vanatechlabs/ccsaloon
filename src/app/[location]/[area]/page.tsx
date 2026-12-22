import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NCR_PATH, SALON_AREA, allAreas, areaBySlug, areaPath, cityByPageSlug, cityPath, localFaqs } from "@/data/locations";
import { LocalLanding } from "@/components/locations/LocalLanding/LocalLanding";
import { cityImage, localDescription, localJsonLd, localMetadata, otherCityLinks } from "@/lib/localSeo";
import { loadLocalPage } from "@/lib/localPages";

type Props = { params: Promise<{ location: string; area: string }> };

// /salon-in-<city>/<area> — Admin → HiGlow → Sub Location Pages, e.g.
// /salon-in-ghaziabad/indirapuram. New areas get their page on first visit.
export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { locations } = await loadLocalPage();
  return allAreas(locations.cities).map(({ city, area }) => ({ location: `salon-in-${city.slug}`, area: area.slug }));
}

async function lookup(location: string, slug: string) {
  const page = await loadLocalPage();
  const city = cityByPageSlug(page.locations.cities, location);
  const area = city && areaBySlug(city, slug);
  return city && area ? { ...page, city, area } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location, area: slug } = await params;
  const found = await lookup(location, slug);
  if (!found) return { title: "Not found" };
  const { city, area, facts, site } = found;
  return localMetadata({
    title: area.seoTitle || `Beauty Parlour & Salon at Home in ${area.name}, ${city.name} | HiGlow`,
    description: area.seoDescription || localDescription(`${area.name}, ${city.name}`, facts, site),
    path: areaPath(city, area),
    image: cityImage(city),
  });
}

export default async function AreaPage({ params }: Props) {
  const { location, area: slug } = await params;
  const found = await lookup(location, slug);
  if (!found) notFound();
  const { city, area, content, catalog, facts, site, locations } = found;

  const path = areaPath(city, area);
  const place = `${area.name}, ${city.name}`;
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Delhi NCR", href: NCR_PATH },
    { name: `Salon in ${city.name}`, href: cityPath(city) },
    { name: area.name, href: path },
  ];
  const faqs = localFaqs(city, facts, area);
  const nearby = city.areas.filter((a) => a.slug !== area.slug);
  const landmarks = area.landmarks.length ? ` — including ${area.landmarks.join(", ")}` : "";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localJsonLd({ place, path, areaServed: [place, city.name], breadcrumbs, faqs, site, catalog, facts })),
        }}
      />
      <LocalLanding
        h1={`Beauty Parlour & Salon at Home in ${area.name}`}
        eyebrow={`${area.name} · ${city.name}`}
        lead={area.blurb}
        paragraphs={[
          `HiGlow — beauty & salon by CityCalls — serves homes across ${area.name}${landmarks}. Book a haircut (${facts.haircut}), clean-up (${facts.cleanup}), waxing (from ${facts.waxing}), threading, manicure & pedicure, hair spa, keratin or bridal makeup (${facts.bridal}) in a minute.`,
          city.salon
            ? `Prefer the salon? Our studio in ${SALON_AREA} is close by. Or choose salon at home in ${area.name} — a verified beautician arrives in your slot with sanitised kits, and you pay online or after the service.`
            : `A verified HiGlow beautician comes to your home in ${area.name} within your chosen slot, with sanitised kits and branded products. Pay online by UPI or card, or after the service.`,
        ]}
        highlights={[`Salon at home in ${area.name}`, "Slots 10 AM – 9 PM", `Services from ${facts.from}`, "Pay online or after service"]}
        breadcrumbs={breadcrumbs}
        image={cityImage(city)}
        place={area.name}
        salon={area.nearSalon}
        form={{ defaultCity: city.homeCity, addressHint: `House no., society / street, ${area.name}` }}
        areas={{
          title: `Nearby areas in ${city.name}`,
          links: nearby.map((a) => ({ name: a.name, href: areaPath(city, a), note: a.blurb })),
        }}
        others={{ title: "HiGlow across Delhi NCR", links: [{ name: `Salon in ${city.name}`, href: cityPath(city) }, ...otherCityLinks(locations.cities, city)] }}
        faqs={faqs}
        site={site}
        quickBook={content.quickBook}
      />
    </>
  );
}
