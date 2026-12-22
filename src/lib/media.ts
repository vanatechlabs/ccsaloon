// Images from the admin: the site's own files (/assets/...), full links
// (Cloudinary), or files stored on the CityCalls API (/uploads/...).
const API_ORIGIN = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1").replace(/\/api\/v1\/?$/, "");

export function mediaUrl(src: string | undefined | null): string {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return src;
  if (src.startsWith("/uploads/")) return `${API_ORIGIN}${src}`;
  return src;
}
