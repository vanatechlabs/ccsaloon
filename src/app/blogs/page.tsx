import type { Metadata } from "next";
import { BlogsList } from "@/components/blogs/BlogsList/BlogsList";
import { buildSeoMetadata } from "@/lib/seo";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { getContent } from "@/lib/content";
import { listBlogs } from "@/lib/blogs";
import { SITE_URL } from "@/data/site";

export const revalidate = 60;

export function generateMetadata(): Promise<Metadata> {
  return buildSeoMetadata("/blogs", {
    title: { absolute: "Beauty Blog: Hair, Skin, Bridal & Makeup Tips | HiGlow" },
    description: "Beauty tips, hair care guides, bridal makeup trends and salon-at-home advice for Ghaziabad, Noida & Delhi NCR — from the HiGlow team.",
    alternates: { canonical: "/blogs" },
    openGraph: { title: "The HiGlow Journal — Beauty Tips & Trends", url: "/blogs" },
  });
}

// Articles: Admin → Website Section → Blogs → HiGlow; heading: HiGlow → Blogs Page Banner.
export default async function BlogsPage() {
  const [blogs, { blogsHero }] = await Promise.all([listBlogs(), getContent()]);
  const listLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "The HiGlow Journal",
    url: `${SITE_URL}/blogs`,
    blogPost: blogs.slice(0, 20).map((b) => ({
      "@type": "BlogPosting",
      headline: b.title,
      url: `${SITE_URL}/blogs/${b.slug}`,
      datePublished: b.publishedAt,
      author: { "@type": "Person", name: b.author.split("·")[0].trim() },
    })),
  };
  return (
    <>
      <SeoSchema path="/blogs" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd).replace(/</g, "\\u003c") }} />
      <BlogsList blogs={blogs} hero={blogsHero} />
    </>
  );
}
