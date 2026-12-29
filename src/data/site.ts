import DEFAULTS from "@/data/content.defaults.json";
import type { SiteContent } from "@/lib/content";

export type Site = ReturnType<typeof buildSite>;

// The address the site is served from — canonical links, sitemap, share
// links. salon.citycalls.in until www.higlow.in points here; then build with
// NEXT_PUBLIC_SITE_URL=https://www.higlow.in.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://salon.citycalls.in").replace(/\/$/, "");

// Brand + contact details (Admin → HiGlow → Footer) in one object.
export function buildSite(settings: SiteContent["settings"]) {
  const whatsappDigits = settings.whatsapp.replace(/\D/g, "");
  return {
    name: "HiGlow",
    shortName: "HiGlow",
    tagline: settings.tagline,
    url: SITE_URL,
    description:
      "HiGlow — beauty & salon by CityCalls. Hair, skin, nails, makeup, bridal and salon-at-home services in Ghaziabad, Noida & Delhi NCR. Book online in a minute and pay securely.",
    phones: [settings.phone] as readonly string[],
    phonesRaw: [`+${whatsappDigits}`] as readonly string[],
    hours: settings.hours,
    email: settings.email,
    // Up to 4 salon addresses; the first is the one on the contact page map.
    addresses: settings.addresses as readonly string[],
    address: settings.addresses[0] ?? "",
    socials: {
      instagram: settings.instagram,
      facebook: settings.facebook,
      youtube: settings.youtube,
      whatsapp: `https://wa.me/${whatsappDigits}`,
    },
  };
}

// The default settings — for anything rendered without the saved content.
export const SITE = buildSite(DEFAULTS.settings);

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
] as const;
