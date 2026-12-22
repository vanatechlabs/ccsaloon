import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_SERVICES, categoryByKey, formatDuration, serviceBySlug } from "@/data/services";
import { SITE } from "@/data/site";
import { ServiceDetail } from "@/components/services/ServiceDetail/ServiceDetail";

type Props = { params: Promise<{ slug: string }> };

// One page per service on the HiGlow menu, built at deploy time.
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return { title: "Service not found" };
  const category = categoryByKey(service.category);
  const where = service.atHome ? "at home in Ghaziabad, Noida & Delhi" : "in Raj Nagar, Ghaziabad or at home";
  const description = `${service.name} by HiGlow ${where} — ₹${service.price.toLocaleString("en-IN")}, about ${formatDuration(service.duration)}. ${service.description} Book online and pay securely.`;
  return {
    title: `${service.name} — ₹${service.price.toLocaleString("en-IN")}`,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | ${SITE.name} — beauty & salon by CityCalls`,
      description,
      url: `/services/${service.slug}`,
      images: [{ url: category.image, alt: service.name }],
    },
    twitter: { card: "summary_large_image", title: `${service.name} | ${SITE.name}`, description, images: [category.image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  const category = categoryByKey(service.category);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.description,
      serviceType: category.title,
      provider: { "@type": "BeautySalon", name: SITE.name, url: SITE.url, telephone: SITE.phonesRaw[0] },
      areaServed: ["Ghaziabad", "Noida", "Greater Noida", "Delhi"],
      offers: { "@type": "Offer", price: service.price, priceCurrency: "INR", url: `${SITE.url}/services/${service.slug}`, availability: "https://schema.org/InStock" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
        { "@type": "ListItem", position: 3, name: service.name, item: `${SITE.url}/services/${service.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetail service={service} category={category} />
    </>
  );
}
