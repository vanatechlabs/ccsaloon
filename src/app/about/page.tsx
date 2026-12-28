import type { Metadata } from "next";
import { buildSeoMetadata } from "@/lib/seo";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { getContent } from "@/lib/content";
import { AboutHeroSection } from "@/components/about/AboutHeroSection/AboutHeroSection";
import { OurStorySection } from "@/components/about/OurStorySection/OurStorySection";
import { MissionVisionSection } from "@/components/about/MissionVisionSection/MissionVisionSection";
import { ValuesSection } from "@/components/about/ValuesSection/ValuesSection";
import { TimelineSection } from "@/components/about/TimelineSection/TimelineSection";
import { TeamSection } from "@/components/about/TeamSection/TeamSection";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  return buildSeoMetadata("/about", {
    title: seo.aboutTitle,
    description: seo.aboutDescription,
    openGraph: { title: `${seo.aboutTitle} — HiGlow`, description: seo.aboutDescription, url: "/about", images: ["/assets/about-interior.jpg"] },
    alternates: { canonical: "/about" },
  });
}

// Values, journey and team: Admin → HiGlow → About Page.
export default async function AboutPage() {
  const { aboutPage } = await getContent();
  return (
    <>
      <SeoSchema path={"/about"} />
      <AboutHeroSection />
      <OurStorySection />
      <MissionVisionSection />
      {aboutPage.values.length > 0 && <ValuesSection values={aboutPage.values} />}
      {aboutPage.timeline.length > 0 && <TimelineSection timeline={aboutPage.timeline} />}
      {aboutPage.team.length > 0 && <TeamSection team={aboutPage.team} />}
      {/* <AboutCTASection /> — hidden on the live site */}
    </>
  );
}
