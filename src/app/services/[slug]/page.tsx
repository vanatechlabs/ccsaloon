import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildCatalog, formatDuration } from "@/data/services";
import { buildSite } from "@/data/site";
import { getContent } from "@/lib/content";
import { mediaUrl } from "@/lib/media";
import { ServiceDetail } from "@/components/services/ServiceDetail/ServiceDetail";

type Props = { params: Promise<{ slug: string }> };

// One page per service on the HiGlow menu (Admin → HiGlow → Services & Prices).
// Built at deploy time; a service added later gets its page on first visit,
// and every page refreshes from the saved menu at most every minute.
export const revalidate = 60;
export const dynamicParams = true;

async function load(slug: string) {
  const content = await getContent();
  const catalog = buildCatalog(content.catalog);
  const service = catalog.bySlug(slug);
  const category = service && catalog.category(service.category);
  return { service, category, site: buildSite(content.settings) };
}

export async function generateStaticParams() {
  const content = await getContent();
  return buildCatalog(content.catalog).all.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { service, category, site } = await load(slug);
  if (!service || !category) return { title: "Service not found" };
  const where = service.atHome ? "at home in Ghaziabad, Noida & Delhi" : "in Raj Nagar, Ghaziabad or at home";
  const description = `${service.name} by HiGlow ${where} — ₹${service.price.toLocaleString("en-IN")}, about ${formatDuration(service.duration)}. ${service.description} Book online and pay securely.`;
  const image = mediaUrl(category.image);
  return {
    title: `${service.name} — ₹${service.price.toLocaleString("en-IN")}`,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | ${site.name} — beauty & salon by CityCalls`,
      description,
      url: `/services/${service.slug}`,
      images: [{ url: image, alt: service.name }],
    },
    twitter: { card: "summary_large_image", title: `${service.name} | ${site.name}`, description, images: [image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const { service, category, site } = await load(slug);
  if (!service || !category) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.description,
      serviceType: category.title,
      provider: { "@type": "BeautySalon", name: site.name, url: site.url, telephone: site.phonesRaw[0] },
      areaServed: ["Ghaziabad", "Noida", "Greater Noida", "Delhi"],
      offers: { "@type": "Offer", price: service.price, priceCurrency: "INR", url: `${site.url}/services/${service.slug}`, availability: "https://schema.org/InStock" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: service.name, item: `${site.url}/services/${service.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetail service={service} category={category} phone={site.phones[0]} />
    </>
  );
}
