import type { Metadata } from "next";
import { buildSeoMetadata } from "@/lib/seo";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { getContent } from "@/lib/content";
import { GalleryHeroSection } from "@/components/gallery/GalleryHeroSection/GalleryHeroSection";
import { GalleryGridSection } from "@/components/gallery/GalleryGridSection/GalleryGridSection";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContent();
  return buildSeoMetadata("/gallery", {
    title: seo.galleryTitle,
    description: seo.galleryDescription,
    openGraph: { title: `${seo.galleryTitle} — HiGlow`, description: seo.galleryDescription, url: "/gallery" },
    alternates: { canonical: "/gallery" },
  });
}

// Photos: Admin → HiGlow → Gallery.
export default async function GalleryPage() {
  const { gallery, galleryHero } = await getContent();
  return (
    <>
      <SeoSchema path={"/gallery"} />
      <GalleryHeroSection content={galleryHero} />
      <GalleryGridSection content={gallery} />
    </>
  );
}
