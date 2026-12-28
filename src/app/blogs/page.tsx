import type { Metadata } from "next";
import { BlogsList } from "@/components/blogs/BlogsList/BlogsList";
import { buildSeoMetadata } from "@/lib/seo";
import { SeoSchema } from "@/components/seo/SeoSchema";

export const revalidate = 60;

export function generateMetadata(): Promise<Metadata> {
  return buildSeoMetadata("/blogs", {
    title: "Blogs",
    description: "Beauty tips, hair care guides and bridal inspiration from the HiGlow team.",
    alternates: { canonical: "/blogs" },
  });
}

export default function BlogsPage() {
  return (
    <>
      <SeoSchema path="/blogs" />
      <BlogsList />
    </>
  );
}
