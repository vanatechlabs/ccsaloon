import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, PenLine, Tag } from "lucide-react";
import { blogDate, type BlogPost, type BlogSummary } from "@/lib/blogs";
import { mediaUrl } from "@/lib/media";

// One article (Admin → Website Section → Blogs → HiGlow): breadcrumbs, title,
// author / date / reading time, the feature image, the article itself and
// related articles to keep reading.
export function BlogDetail({ blog, related }: { blog: BlogPost; related: BlogSummary[] }) {
  const heading = blog.h1Title || blog.title;
  const image = mediaUrl(blog.image);

  return (
    <article className="bg-[#1d1510] text-[#f5e9e0] min-h-screen font-['Jost',sans-serif] -mt-[68px] md:-mt-[100px] pt-[68px] md:pt-[100px]">
      {/* ── Header ── */}
      <header className="relative pt-8 pb-12 lg:pt-10 lg:pb-16 border-b border-[rgba(197,141,100,0.15)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-transparent to-[#c58d64]" />

        <div className="mx-auto max-w-4xl px-6 text-center">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[rgba(197,141,100,0.7)]">
            <Link href="/" className="transition-colors hover:text-[#f5e9e0]">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/blogs" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f5e9e0]">
              <ArrowLeft className="h-3 w-3" /> Journal
            </Link>
            <span aria-hidden>/</span>
            <span className="text-[#c58d64]">{blog.category}</span>
          </nav>

          <h1 className="font-['Cormorant_Garamond',serif] text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.1] text-[#f5e9e0] mb-6">
            {heading}
          </h1>

          <div className="mb-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[rgba(197,141,100,0.65)]">
            <span className="flex items-center gap-1.5"><PenLine className="h-3 w-3" /> {blog.author}</span>
            {blog.publishedAt && (
              <>
                <span className="h-1 w-1 rounded-full bg-[rgba(197,141,100,0.3)]" />
                <time dateTime={blog.publishedAt} className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {blogDate(blog.publishedAt)}</time>
              </>
            )}
            <span className="h-1 w-1 rounded-full bg-[rgba(197,141,100,0.3)]" />
            <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {blog.readingMinutes} min read</span>
            <span className="h-1 w-1 rounded-full bg-[rgba(197,141,100,0.3)]" />
            <span className="flex items-center gap-1.5"><Tag className="h-3 w-3" /> {blog.category}</span>
          </div>

          <div className="mx-auto flex max-w-[120px] items-center justify-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c58d64]" />
            <div className="h-1.5 w-1.5 rotate-45 bg-[#c58d64]" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c58d64]" />
          </div>
        </div>
      </header>

      {/* ── Feature image ── */}
      {image && (
        <div className="mx-auto max-w-5xl px-6 -mt-8 relative z-10">
          <div className="rounded-2xl overflow-hidden border border-[rgba(197,141,100,0.2)] shadow-2xl aspect-[16/9] lg:aspect-[2/1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={blog.imageAlt || blog.title} className="w-full h-full object-cover" />
          </div>
        </div>
      )}

      {/* ── Article ── */}
      <div className="mx-auto max-w-3xl px-6 py-14 lg:py-20">
        <p className="mb-10 text-center font-['Cormorant_Garamond',serif] text-xl italic leading-relaxed text-[#c58d64] lg:text-2xl">
          {blog.excerpt}
        </p>

        {/* Cleaned on save by the API (no scripts or embeds). */}
        <div className="hg-article" dangerouslySetInnerHTML={{ __html: blog.content }} />

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-[rgba(197,141,100,0.15)] pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[rgba(197,141,100,0.6)]">Tags:</span>
            <span className="rounded-full border border-[rgba(197,141,100,0.25)] bg-[rgba(197,141,100,0.05)] px-4 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-[#c58d64]">
              {blog.category}
            </span>
            <span className="rounded-full border border-[rgba(197,141,100,0.25)] bg-[rgba(197,141,100,0.05)] px-4 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-[#c58d64]">
              HiGlow
            </span>
          </div>
          <Link
            href="/services"
            className="rounded-full border border-[#c58d64] bg-[#c58d64] px-8 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1d1510] transition-all hover:bg-transparent hover:text-[#c58d64]"
          >
            Book An Appointment
          </Link>
        </div>
      </div>

      {/* ── Keep reading ── */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-[rgba(197,141,100,0.12)] bg-[#211812] py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 id="related-heading" className="mb-8 text-center font-['Cormorant_Garamond',serif] text-3xl font-light text-[#f5e9e0]">
              Keep <em className="italic text-[#c58d64]">reading</em>
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((post) => (
                <Link
                  key={post._id}
                  href={`/blogs/${post.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[rgba(197,141,100,0.15)] bg-[#1d1510] transition-colors hover:border-[rgba(197,141,100,0.45)]"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mediaUrl(post.image)} alt={post.imageAlt || post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.25em] text-[rgba(197,141,100,0.7)]">{post.category} · {post.readingMinutes} min</p>
                    <h3 className="font-['Cormorant_Garamond',serif] text-xl font-light leading-snug text-[#f5e9e0] transition-colors group-hover:text-[#c58d64]">{post.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#c58d64]">
                      Read <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
