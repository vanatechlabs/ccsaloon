import { seoSchema } from "@/lib/seo";

// The Schema Markup (JSON-LD) saved for this page in Admin → SEO Manager.
export async function SeoSchema({ path }: { path: string }) {
  const json = await seoSchema(path);
  if (!json) return null;
  // (escape "<" so the JSON can never close the script tag)
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
