import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetail } from "@/components/blogs/BlogDetail/BlogDetail";
import { getBlog, listBlogs, type BlogPost } from "@/lib/blogs";
import { mediaUrl } from "@/lib/media";
import { parseMetaTags } from "@/lib/seo";
import { SITE_URL } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

// /blogs/<slug> — Admin → Website Section → Blogs → HiGlow. Pages refresh from
// the saved articles every minute; a new article gets its page on first visit.
export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await listBlogs()).map((b) => ({ slug: b.slug }));
}

const absolute = (src: string) => (/^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`);
const titleOf = (blog: BlogPost) => blog.metaTitle || `${blog.title} | HiGlow`;
// Handled by the fields above; the admin's extra tags add anything else.
const HANDLED_TAGS = new Set(["og:type", "og:title", "og:description", "og:image", "og:url", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: "Article not found", robots: { index: false } };
  const title = titleOf(blog);
  const description = blog.metaDescription || blog.excerpt;
  const image = mediaUrl(blog.ogImage || blog.image);
  const keywords = blog.metaKeywords ? blog.metaKeywords.split(",").map((k) => k.trim()).filter(Boolean) : undefined;
  const extra = Object.fromEntries(Object.entries(parseMetaTags(blog.openGraphTags)).filter(([key]) => !HANDLED_TAGS.has(key)));
  return {
    title: { absolute: title },
    description,
    keywords,
    authors: [{ name: blog.author }],
    alternates: { canonical: blog.canonicalTag || `/blogs/${blog.slug}` },
    openGraph: {
      type: "article",
      title: blog.ogTitle || title,
      description,
      url: `/blogs/${blog.slug}`,
      images: image ? [{ url: image, alt: blog.imageAlt || blog.title }] : undefined,
      publishedTime: blog.publishedAt,
      modifiedTime: blog.updatedAt,
      authors: [blog.author],
      section: blog.category,
      tags: keywords,
    },
    twitter: { card: "summary_large_image", title: blog.ogTitle || title, description, images: image ? [image] : undefined },
    ...(Object.keys(extra).length ? { other: extra } : {}),
  };
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();

  const all = await listBlogs();
  const others = all.filter((b) => b.slug !== blog.slug);
  // Same category first, then the newest.
  const related = [...others.filter((b) => b.category === blog.category), ...others.filter((b) => b.category !== blog.category)].slice(0, 3);

  const url = `${SITE_URL}/blogs/${blog.slug}`;
  const image = mediaUrl(blog.image);
  const articleLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: blog.h1Title || blog.title,
        description: blog.metaDescription || blog.excerpt,
        image: image ? [absolute(image)] : undefined,
        datePublished: blog.publishedAt,
        dateModified: blog.updatedAt || blog.publishedAt,
        author: { "@type": blog.author.includes("Team") ? "Organization" : "Person", name: blog.author.split("·")[0].trim() },
        publisher: {
          "@type": "Organization",
          name: "HiGlow — beauty & salon by CityCalls",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/android-chrome-512x512.png` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        articleSection: blog.category,
        keywords: blog.metaKeywords || undefined,
        wordCount: blog.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
          { "@type": "ListItem", position: 3, name: blog.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd).replace(/</g, "\\u003c") }} />
      {/* The admin's own JSON-LD (e.g. the article's FAQ), validated as JSON when saved. */}
      {blog.schemaMarkup && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: blog.schemaMarkup.replace(/</g, "\\u003c") }} />}
      <BlogDetail blog={blog} related={related} />
    </>
  );
}
