import type { Metadata } from "next";
import { buildSeoMetadata } from "@/lib/seo";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { getContent } from "@/lib/content";
import { buildLocations } from "@/data/locations";
import { HeroSection } from "@/components/home/HeroSection/HeroSection";
import { QuickBookSection } from "@/components/home/QuickBookSection/QuickBookSection";
import { FeaturedServicesSection } from "@/components/home/FeaturedServicesSection/FeaturedServicesSection";
import { OffersSection } from "@/components/home/OffersSection/OffersSection";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection/AboutPreviewSection";
import { Marquee } from "@/components/effects/Marquee/Marquee";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection/WhyChooseUsSection";
import { PricingSection } from "@/components/home/PricingSection/PricingSection";
import { PackagesSection } from "@/components/home/PackagesSection/PackagesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection/HowItWorksSection";
import { AreasSection } from "@/components/home/AreasSection/AreasSection";
import { ServicesFaqSection } from "@/components/services/ServicesFaqSection/ServicesFaqSection";
import { ParallaxCTASection } from "@/components/home/ParallaxCTASection/ParallaxCTASection";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection/GalleryPreviewSection";
import { StatsSection } from "@/components/home/StatsSection/StatsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection/TestimonialsSection";

// Saved content is fetched again at most every minute.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  return buildSeoMetadata("/", {
    title: { absolute: seo.homeTitle },
    description: seo.homeDescription,
    openGraph: { title: seo.homeTitle, description: seo.homeDescription, url: "/" },
    alternates: { canonical: "/" },
  });
}

// Every section comes from Admin → Website Section → HiGlow; a section with
// "Show this section" unticked is left out.
export default async function HomePage() {
  const c = await getContent();
  const locations = buildLocations(c.locations, c.subLocations);
  return (
    <>
      <SeoSchema path={"/"} />
      <HeroSection content={c.hero} />
      {c.quickBook.visible && <QuickBookSection content={c.quickBook} />}
      {c.features.visible && <FeaturedServicesSection content={c.features} />}
      {c.offers.visible && <OffersSection content={c.offers} />}
      {c.about.visible && <AboutPreviewSection content={c.about} />}
      {c.marquee.visible && <Marquee phrases={c.marquee.phrases} />}
      {c.whyChooseUs.visible && <WhyChooseUsSection content={c.whyChooseUs} />}
      <PricingSection
        eyebrow={c.priceList.eyebrow}
        heading={{ text: c.priceList.heading, highlight: c.priceList.highlight }}
        subtitle={c.priceList.subtitle}
      />
      {c.packages.visible && <PackagesSection content={c.packages} />}
      {c.howItWorks.visible && <HowItWorksSection content={c.howItWorks} />}
      {locations.cities.length > 0 && <AreasSection locations={locations} />}
      {c.cta.visible && <ParallaxCTASection content={c.cta} />}
      {/* <VideoShowcaseSection /> — hidden on the live site */}
      <GalleryPreviewSection content={c.gallery} />
      {c.stats.visible && <StatsSection content={c.stats} />}
      {c.testimonials.visible && <TestimonialsSection content={c.testimonials} />}
      {c.faq.visible && <ServicesFaqSection content={c.faq} />}
      {/* <InstagramSection /> and <BookingCTASection /> — hidden on the live site */}
    </>
  );
}
