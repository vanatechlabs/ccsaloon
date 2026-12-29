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

// Every section: Admin → Website Section → HiGlow → About Page.
export default async function AboutPage() {
  const c = await getContent();
  return (
    <>
      <SeoSchema path={"/about"} />
      <AboutHeroSection content={c.aboutHero} />
      {c.aboutStory.visible && <OurStorySection content={c.aboutStory} />}
      {c.aboutMission.visible && c.aboutMission.cards.length > 0 && <MissionVisionSection content={c.aboutMission} />}
      {c.aboutValues.visible && c.aboutValues.values.length > 0 && <ValuesSection content={c.aboutValues} />}
      {c.aboutJourney.visible && c.aboutJourney.timeline.length > 0 && <TimelineSection content={c.aboutJourney} />}
      {c.aboutTeam.visible && c.aboutTeam.team.length > 0 && <TeamSection content={c.aboutTeam} />}
      {/* <AboutCTASection /> — hidden on the live site */}
    </>
  );
}
