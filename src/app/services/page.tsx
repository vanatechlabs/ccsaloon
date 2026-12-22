import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { ServicesHeroSection } from "@/components/services/ServicesHeroSection/ServicesHeroSection";
import { ServicesMenuSection } from "@/components/services/ServicesMenuSection/ServicesMenuSection";
import { ServicesFaqSection } from "@/components/services/ServicesFaqSection/ServicesFaqSection";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  return {
    title: seo.servicesTitle,
    description: seo.servicesDescription,
    openGraph: { title: `${seo.servicesTitle} — HiGlow`, description: seo.servicesDescription, url: "/services", images: ["/assets/hero-hair.jpg"] },
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage() {
  const { faq } = await getContent();
  return (
    <>
      <ServicesHeroSection />
      <ServicesMenuSection />
      {faq.visible && <ServicesFaqSection content={faq} />}
    </>
  );
}
