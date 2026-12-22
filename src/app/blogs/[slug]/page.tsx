import type { Metadata } from "next";
import { BLOGS } from "@/data/blogs";
import { BlogDetail } from "@/components/blogs/BlogDetail/BlogDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = BLOGS.find((b) => b.slug === slug);
  return { title: blog ? blog.title : "Blog not found" };
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const blog = BLOGS.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-[#1d1510]">
        <p className="text-[#c58d64] text-xl font-['Cormorant_Garamond',serif]">Blog not found.</p>
      </div>
    );
  }

  return <BlogDetail blog={blog} />;
}
