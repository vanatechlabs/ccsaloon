import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection/ContactHeroSection";
import { ContactDetailsSection } from "@/components/contact/ContactDetailsSection/ContactDetailsSection";
import { ContactMapSection } from "@/components/contact/ContactMapSection/ContactMapSection";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  return {
    title: seo.contactTitle,
    description: seo.contactDescription,
    openGraph: { title: `${seo.contactTitle} — HiGlow`, description: seo.contactDescription, url: "/contact" },
    alternates: { canonical: "/contact" },
  };
}

// Address, phone, email, hours and socials: Admin → HiGlow → Site Settings.
export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactDetailsSection />
      <ContactMapSection />
    </>
  );
}
