export const SITE = {
  name: "HiGlow",
  shortName: "HiGlow",
  tagline: "beauty & salon …by CityCalls",
  url: "https://www.higlow.in",
  description:
    "HiGlow — beauty & salon by CityCalls. Hair, skin, nails, makeup, bridal and salon-at-home services in Ghaziabad, Noida & Delhi NCR. Book online in a minute and pay securely.",
  phones: ["+91 74288 08884"] as const,
  phonesRaw: ["+917428808884"] as const,
  hours: "Mon – Sun · 10:00 AM – 9:00 PM",
  email: "hello@citycalls.in",
  address: "Raj Nagar, Ghaziabad, Uttar Pradesh 201002",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    whatsapp: "https://wa.me/917428808884",
  },
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
] as const;
